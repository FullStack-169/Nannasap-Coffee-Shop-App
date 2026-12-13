
import type { Order, NewOrder } from "../types/order";

// URL ของ Backend API
const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ??
    "http://localhost:3001";

// จัดการ Error ที่ได้รับจาก API

export class ApiError extends Error {

    status: number;
    body: unknown;

    constructor(
        status: number,
        body: unknown,
        message: string
    ) {
        super(message);

        this.name = "ApiError";
        this.status = status;
        this.body = body;
    }
}


// ฟังก์ชันกลางสำหรับส่ง Request และรับ JSON Response
async function requestJson<T>(
    path: string,
    options: RequestInit = {}
): Promise<T> {

    const response = await fetch(
        `${API_BASE_URL}${path}`,
        options
    );

    const text = await response.text();

    // แปลงข้อความ Response เป็น JSON
    let body: unknown = null;

    if (text) {
        try {
            body = JSON.parse(text);
        } catch {
            body = text;
        }
    }

    // ตรวจสอบว่า Request สำเร็จหรือไม่
    if (!response.ok) {

        const message =
            typeof body === "object" &&
            body !== null &&
            "title" in body
                ? String(body.title)
                : `HTTP ${response.status}`;

        throw new ApiError(
            response.status,
            body,
            message
        );
    }

    return body as T;
}

// GET: ดึงรายการคำสั่งซื้อทั้งหมด
export const getOrders = (options?: {
    signal?: AbortSignal;
}) =>
    requestJson<Order[]>("/api/orders", {
        signal: options?.signal
    });

// GET: ดึงคำสั่งซื้อจาก ID
export const getOrderById = (id: string) =>
    requestJson<Order>(
        `/api/orders/${encodeURIComponent(id)}`
    );

// POST: สร้างคำสั่งซื้อใหม่
export const createOrder = (input: NewOrder) =>
    requestJson<Order>("/api/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(input)
    });

// PATCH: แก้ไขคำสั่งซื้อ
export const updateOrder = (
    id: string,
    input: Partial<NewOrder>
) =>
    requestJson<Order>(
        `/api/orders/${encodeURIComponent(id)}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(input)
        }
    );

// DELETE: ลบคำสั่งซื้อ
export const deleteOrder = (id: string) =>
    requestJson<void>(
        `/api/orders/${encodeURIComponent(id)}`,
        {
            method: "DELETE"
        }
    );
