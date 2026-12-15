
import type { Order } from "../types/order";

export const mockOrders: Order[] = [
    {
        id: "ORD001",
        customerName: "สมชาย",
        drinkId: "Americano",
        quantity: 2,
        note: "ไม่หวาน",
        status: "Pending",
        createdAt: "2026-12-13T09:00:00",
    },
    {
        id: "ORD002",
        customerName: "สมหญิง",
        drinkId: "Latte",
        quantity: 1,
        note: "เพิ่มช็อตกาแฟ",
        status: "Preparing",
        createdAt: "2026-12-13T09:10:00",
    },
    {
        id: "ORD003",
        customerName: "วิชัย",
        drinkId: "Matcha Latte",
        quantity: 1,
        note: "",
        status: "Pending",
        createdAt: "2026-12-13T09:15:00",
    },
];
