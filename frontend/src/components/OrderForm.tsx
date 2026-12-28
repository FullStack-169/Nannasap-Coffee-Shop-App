
import { useState } from "react";

import type { Order, OrderFormData } from "../types/order";
import { drinks } from "../data/drinks";

type OrderFormProps = {
    onAddOrder: (formData: OrderFormData) => Promise<Order>;
};

function OrderForm({ onAddOrder }: OrderFormProps) {

    const [formData, setFormData] = useState<OrderFormData>({
        customerName: "",
        drinkId: "",
        quantity: 1,
        note: ""
    });

    const [submitStatus, setSubmitStatus] = useState<
        "idle" | "success" | "error"
    >("idle");

    const [savedOrderNumber, setSavedOrderNumber] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const selectedDrink = drinks.find(
        (drink) => drink.id === formData.drinkId
    );

    const totalPrice =
        selectedDrink && formData.quantity > 0
            ? selectedDrink.price * formData.quantity
            : 0;

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (formData.customerName.trim() === "") {
            setErrorMessage("กรุณากรอกชื่อผู้สั่ง");
            setSubmitStatus("error");
            return;
        }

        if (formData.drinkId === "") {
            setErrorMessage("กรุณาเลือกเครื่องดื่ม");
            setSubmitStatus("error");
            return;
        }

        if (!Number.isInteger(formData.quantity) || formData.quantity < 1) {
            setErrorMessage("จำนวนแก้วต้องเป็นจำนวนเต็มตั้งแต่ 1 แก้วขึ้นไป");
            setSubmitStatus("error");
            return;
        }

        try {
            setSubmitStatus("idle");
            setErrorMessage("");

            const savedOrder = await onAddOrder(formData);

            setSavedOrderNumber(savedOrder.orderNumber);
            setSubmitStatus("success");

            setFormData({
                customerName: "",
                drinkId: "",
                quantity: 1,
                note: ""
            });
        } catch {
            setSubmitStatus("error");
            setErrorMessage("ไม่สามารถบันทึกคำสั่งซื้อได้ กรุณาลองอีกครั้ง");
        }
    }

    return (
        <section id="order">

            <h2>สั่งเครื่องดื่ม</h2>

            <form className="order-form" onSubmit={handleSubmit}>

                <div className="field">

                    <label htmlFor="customerName">
                        ชื่อผู้สั่ง
                    </label>

                    <input
                        id="customerName"
                        type="text"
                        placeholder="ระบุชื่อของคุณ"
                        value={formData.customerName}
                        onChange={(event) => {
                            setFormData({
                                ...formData,
                                customerName: event.target.value
                            });
                            setSubmitStatus("idle");
                        }}
                    />

                </div>

                <div className="field">

                    <label htmlFor="drinkId">
                        เลือกเครื่องดื่ม
                    </label>

                    <select
                        id="drinkId"
                        value={formData.drinkId}
                        onChange={(event) => {
                            setFormData({
                                ...formData,
                                drinkId: event.target.value
                            });
                            setSubmitStatus("idle");
                        }}
                    >

                        <option value="">เลือกเครื่องดื่ม</option>

                        {drinks.map((drink) => (
                            <option
                                key={drink.id}
                                value={drink.id}
                            >
                                {drink.name} — {drink.price} บาท
                            </option>
                        ))}

                    </select>

                </div>

                <div className="field">

                    <label htmlFor="quantity">
                        จำนวนแก้ว
                    </label>

                    <input
                        id="quantity"
                        type="number"
                        min="1"
                        step="1"
                        value={formData.quantity}
                        onChange={(event) => {
                            setFormData({
                                ...formData,
                                quantity: Number(event.target.value)
                            });
                            setSubmitStatus("idle");
                        }}
                    />

                </div>

                <div className="field">

                    <label htmlFor="note">
                        รายละเอียดเพิ่มเติม
                    </label>

                    <textarea
                        id="note"
                        placeholder="ระบุความหวาน ระดับน้ำแข็ง หรือรายละเอียดเพิ่มเติม"
                        value={formData.note}
                        onChange={(event) => {
                            setFormData({
                                ...formData,
                                note: event.target.value
                            });
                            setSubmitStatus("idle");
                        }}
                    />

                </div>

                <p className="order-total">
                    ยอดรวม: {totalPrice.toLocaleString("th-TH")} บาท
                </p>

                <button type="submit">
                    สั่งเครื่องดื่ม
                </button>

                {submitStatus === "success" && (
                    <div className="form-success">
                        <p>เพิ่มคำสั่งซื้อสำเร็จ!</p>
                    </div>
                )}

                {submitStatus === "error" && (
                    <p className="form-error">
                        {errorMessage}
                    </p>
                )}

            </form>

        </section>
    );
}

export default OrderForm;
