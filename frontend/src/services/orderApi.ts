
import type { Order, NewOrder } from "../types/order";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001";

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  count?: number;
  data: T;
}

class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function requestJson<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new ApiError(
      result.message || "Something went wrong",
      response.status
    );
  }

  return result.data as T;
}

export async function getOrders(): Promise<Order[]> {
  return requestJson<Order[]>("/api/orders");
}

export async function getOrderById(id: string): Promise<Order> {
  return requestJson<Order>(`/api/orders/${id}`);
}

export async function createOrder(input: NewOrder): Promise<Order> {
  return requestJson<Order>("/api/orders", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updateOrder(
  id: string,
  input: Partial<Order>
): Promise<Order> {
  return requestJson<Order>(`/api/orders/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function deleteOrder(id: string): Promise<void> {
  await requestJson<null>(`/api/orders/${id}`, {
    method: "DELETE",
  });
}

export async function getOrderByNumber(
  orderNumber: string
): Promise<Order> {
  return requestJson<Order>(
    `/api/orders/number/${encodeURIComponent(orderNumber)}`
  );
}