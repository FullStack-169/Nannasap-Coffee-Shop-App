
import { useState } from "react";

import type { OrderFormData } from "../types/order";

type OrderFormProps = {
    onAddOrder: (formData: OrderFormData) => void;
};

function OrderForm({ onAddOrder }: OrderFormProps) {

    // เก็บข้อมูลที่ผู้ใช้กรอกในแบบฟอร์ม
    const [formData, setFormData] = useState<OrderFormData>({
        customerName: "",
        drinkId: "",
        quantity: 1,
        note: ""
    });

    // เก็บสถานะการส่งคำสั่งซื้อ
    const [submitStatus, setSubmitStatus] = useState<
        "idle" | "success" | "error"
    >("idle");

    // เก็บข้อความแจ้งเตือน
    const [errorMessage, setErrorMessage] = useState("");

    // จัดการเมื่อผู้ใช้กดปุ่มสั่งเครื่องดื่ม
    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {

        event.preventDefault();

        // ตรวจสอบข้อมูลเบื้องต้น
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

        if (formData.quantity < 1) {
            setErrorMessage("จำนวนแก้วต้องไม่น้อยกว่า 1");
            setSubmitStatus("error");
            return;
        }

        // ส่งข้อมูลคำสั่งซื้อไปยัง App.tsx
        onAddOrder(formData);

        setSubmitStatus("success");
        setErrorMessage("");

        // ล้างข้อมูลหลังจากเพิ่มคำสั่งซื้อสำเร็จ
        setFormData({
            customerName: "",
            drinkId: "",
            quantity: 1,
            note: ""
        });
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
                        value={formData.customerName}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                customerName: event.target.value
                            })
                        }
                    />

                </div>

                <div className="field">

                    <label htmlFor="drinkId">
                        เลือกเครื่องดื่ม
                    </label>

                    <select
                        id="drinkId"
                        value={formData.drinkId}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                drinkId: event.target.value
                            })
                        }
                    >

                        <option value="">
                            เลือกเครื่องดื่ม
                        </option>

                        <option value="americano">
                            Americano
                        </option>

                        <option value="latte">
                            Latte
                        </option>

                        <option value="matcha-latte">
                            Matcha Latte
                        </option>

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
                        value={formData.quantity}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                quantity: Number(event.target.value)
                            })
                        }
                    />

                </div>

                <div className="field">

                    <label htmlFor="note">
                        รายละเอียดเพิ่มเติม
                    </label>

                    <textarea
                        id="note"
                        value={formData.note}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                note: event.target.value
                            })
                        }
                    />

                </div>

                <button type="submit">
                    สั่งเครื่องดื่ม
                </button>

                {submitStatus === "success" && (
                    <p>เพิ่มคำสั่งซื้อสำเร็จ</p>
                )}

                {submitStatus === "error" && (
                    <p>{errorMessage}</p>
                )}

            </form>

        </section>
    );
}

export default OrderForm;
