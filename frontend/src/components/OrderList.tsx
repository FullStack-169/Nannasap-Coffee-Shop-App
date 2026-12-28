
import { useState } from "react";

import type { Order } from "../types/order";
import { drinks } from "../data/drinks";
import { updateOrder, deleteOrder } from "../services/orderApi";

type OrderListProps = {
    orders: Order[];
    setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
};

const statusLabels: Record<Order["status"], string> = {
    Pending: "รอดำเนินการ",
    Preparing: "กำลังเตรียม",
    Completed: "เสร็จสิ้น"
};

const fallbackImage =
    "https://images.unsplash.com/photo-1534778101976-62847782c213?w=200&q=80";

function OrderList({ orders, setOrders }: OrderListProps) {
    const [filterStatus, setFilterStatus] = useState<
        "All" | "Pending" | "Preparing" | "Completed"
    >("All");

    async function handleStatusChange(
        orderId: string,
        newStatus: Order["status"]
    ) {
        try {
            const updatedOrder = await updateOrder(orderId, {
                status: newStatus
            });

            setOrders((currentOrders) =>
                currentOrders.map((order) =>
                    order.id === orderId ? updatedOrder : order
                )
            );
        } catch {
            window.alert("ไม่สามารถเปลี่ยนสถานะคำสั่งซื้อได้ กรุณาลองอีกครั้ง");
        }
    }

    async function handleDeleteOrder(orderId: string) {
        const confirmed = window.confirm(
            "คุณต้องการลบคำสั่งซื้อนี้ใช่หรือไม่?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteOrder(orderId);

            setOrders((currentOrders) =>
                currentOrders.filter(
                    (order) => order.id !== orderId
                )
            );
        } catch {
            window.alert("ไม่สามารถลบคำสั่งซื้อได้ กรุณาลองอีกครั้ง");
        }
    }

    // ค้นหาข้อมูลเครื่องดื่มจาก drinks.ts ทั้งจาก id และ name
    function getDrinkInfo(drinkKey: string) {
        const foundDrink = drinks.find(
            (drink) =>
                drink.id.toLowerCase() === drinkKey.toLowerCase() ||
                drink.name.toLowerCase() === drinkKey.toLowerCase()
        );

        return {
            name: foundDrink ? foundDrink.name : drinkKey,
            image: foundDrink ? foundDrink.image : fallbackImage
        };
    }

    const filteredOrders =
        filterStatus === "All"
            ? orders
            : orders.filter(
                (order) => order.status === filterStatus
            );

    if (orders.length === 0) {
        return (
            <section className="order-list">
                <div className="order-list-heading">
                    <h2>รายการคำสั่งซื้อ</h2>
                    <span className="order-count">0 รายการ</span>
                </div>

                <p className="order-empty">
                    ยังไม่มีคำสั่งซื้อ
                </p>
            </section>
        );
    }

    return (
        <section className="order-list">
            <div className="order-list-heading">
                <h2>รายการคำสั่งซื้อ</h2>

                <span className="order-count">
                    {orders.length} รายการ
                </span>
            </div>

            <div className="order-filter">
                <label htmlFor="filterStatus">
                    กรองตามสถานะ
                </label>

                <select
                    id="filterStatus"
                    value={filterStatus}
                    onChange={(event) =>
                        setFilterStatus(
                            event.target.value as
                                "All" | "Pending" | "Preparing" | "Completed"
                        )
                    }
                >
                    <option value="All">ทั้งหมด</option>
                    <option value="Pending">รอดำเนินการ</option>
                    <option value="Preparing">กำลังเตรียม</option>
                    <option value="Completed">เสร็จสิ้น</option>
                </select>
            </div>

            {filteredOrders.length === 0 ? (
                <p className="order-empty">
                    ไม่พบคำสั่งซื้อที่ตรงกับสถานะที่เลือก
                </p>
            ) : (
                <div className="order-grid">
                    {filteredOrders.map((order) => {
                        const drinkInfo = getDrinkInfo(order.drinkId);

                        return (
                            <article
                                className="order-card"
                                key={order.id}
                            >
                                <div className="order-card-header">
                                    <span className="order-id">
                                        {order.orderNumber}
                                    </span>

                                    <span
                                        className={`status-badge status-${order.status.toLowerCase()}`}
                                    >
                                        {statusLabels[order.status]}
                                    </span>
                                </div>

                                <div className="order-product">
                                    <img
                                        className="order-drink-image"
                                        src={drinkInfo.image}
                                        alt={drinkInfo.name}
                                        loading="lazy"
                                    />

                                    <div>
                                        <h3>{order.customerName}</h3>

                                        <p className="order-drink">
                                            {drinkInfo.name}
                                        </p>
                                    </div>
                                </div>

                                <div className="order-details">
                                    <p>
                                        <span>จำนวน</span>
                                        <strong>
                                            {order.quantity} แก้ว
                                        </strong>
                                    </p>

                                    <p>
                                        <span>หมายเหตุ</span>
                                        <strong>
                                            {order.note || "-"}
                                        </strong>
                                    </p>
                                </div>

                                <div className="order-status-control">
                                    <label htmlFor={`status-${order.id}`}>
                                        เปลี่ยนสถานะ
                                    </label>

                                    <select
                                        id={`status-${order.id}`}
                                        value={order.status}
                                        onChange={(event) =>
                                            handleStatusChange(
                                                order.id,
                                                event.target.value as Order["status"]
                                            )
                                        }
                                    >
                                        <option value="Pending">
                                            รอดำเนินการ
                                        </option>

                                        <option value="Preparing">
                                            กำลังเตรียม
                                        </option>

                                        <option value="Completed">
                                            เสร็จสิ้น
                                        </option>
                                    </select>
                                </div>

                                <button
                                    type="button"
                                    className="delete-order-button"
                                    onClick={() =>
                                        handleDeleteOrder(order.id)
                                    }
                                >
                                    ลบคำสั่งซื้อ
                                </button>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

export default OrderList;
