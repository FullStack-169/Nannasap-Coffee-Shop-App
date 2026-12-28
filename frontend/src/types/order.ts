
// สถานะที่คำสั่งซื้อสามารถเป็นได้
export type OrderStatus =
    | "Pending"
    | "Preparing"
    | "Completed";

// ตรวจสอบว่าสถานะที่ได้รับเป็นสถานะที่ระบบอนุญาตหรือไม่
export function isValidOrderStatus(
    status: string
): status is OrderStatus {

    return (
        status === "Pending" ||
        status === "Preparing" ||
        status === "Completed"
    );

}

// ข้อมูลที่ผู้ใช้กรอกในแบบฟอร์ม
export type OrderFormData = {
    customerName: string;
    drinkId: string;
    quantity: number;
    note: string;
};

// ข้อมูลคำสั่งซื้อที่บันทึกในระบบ
export type Order = {
  id: string;
  orderNumber: string;
  customerName: string;
  drinkId: string;
  quantity: number;
  note: string;
  status: OrderStatus;
  createdAt: string;
};

// ข้อมูลสำหรับสร้างคำสั่งซื้อใหม่
export type NewOrder = OrderFormData;
