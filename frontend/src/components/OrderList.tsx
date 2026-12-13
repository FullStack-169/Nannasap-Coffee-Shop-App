
import { useState } from "react";

import type { Order } from "../types/order";

type OrderListProps = {
    orders: Order[];
    setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
};

function OrderList({ orders, setOrders }: OrderListProps) {

    const [filterStatus, setFilterStatus] = useState<
        "All" | "Pending" | "Preparing" | "Completed"
    >("All");

    function handleStatusChange(
        orderId: string,
        newStatus: Order["status"]
    ) {
        setOrders((currentOrders) =>
            currentOrders.map((order) =>
                order.id === orderId
                    ? { ...order, status: newStatus }
                    : order
            )
        );
    }



    function handleDeleteOrder(orderId: string) {

        const confirmed = window.confirm(
            "คุณต้องการลบคำสั่งซื้อนี้ใช่หรือไม่?"
        );

        if (!confirmed) {
            return;
        }

        setOrders((currentOrders) =>
            currentOrders.filter(
                (order) => order.id !== orderId
            )
        );
    }


    // กรองรายการคำสั่งซื้อตามสถานะที่เลือก
    const filteredOrders =
        filterStatus === "All"
            ? orders
            : orders.filter(
                (order) => order.status === filterStatus
            );

    if (orders.length === 0) {
        return <p>ยังไม่มีคำสั่งซื้อ</p>;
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

                    {filteredOrders.map((order) => (

                        <article
                            className="order-card"
                            key={order.id}
                        >

                            <div className="order-card-header">
                                <span className="order-id">
                                    {order.id}
                                </span>

                                <span
                                    className={`status-badge status-${order.status.toLowerCase()}`}
                                >
                                    {order.status}
                                </span>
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
        <option value="Pending">รอดำเนินการ</option>
        <option value="Preparing">กำลังเตรียม</option>
        <option value="Completed">เสร็จสิ้น</option>
    </select>

</div>


                            <h3>{order.customerName}</h3>

                            <p className="order-drink">
                                {order.drinkId}
                            </p>

                            <div className="order-details">
                                <p>
                                    จำนวน
                                    <strong>{order.quantity} แก้ว</strong>
                                </p>

                                <p>
                                    หมายเหตุ
                                    <strong>{order.note || "-"}</strong>
                                </p>
                            </div>

                            <button
                                type="button"
                                className="delete-order-button"
                                onClick={() => handleDeleteOrder(order.id)}
                            >
                                ลบคำสั่งซื้อ
                            </button>

                        </article>

                    ))}

                </div>

            )}

        </section>
    );

}

export default OrderList;
