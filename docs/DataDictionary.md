
# Data Dictionary — Campus Coffee Queue

## Order

| Field | Type | Required | Description | Privacy note |
|---|---|---|---|---|
| id | string | Yes | รหัสคำสั่งซื้อ | ใช้ระบุรายการ |
| customerName | string | Yes | ชื่อลูกค้า | ข้อมูลส่วนบุคคล |
| items | array | Yes | รายการเครื่องดื่ม | ข้อมูลคำสั่งซื้อ |
| totalPrice | number | Yes | ราคารวม | ข้อมูลธุรกรรม |
| status | string | Yes | สถานะคำสั่งซื้อ | ข้อมูลการดำเนินงาน |
| createdAt | date | Yes | วันที่สร้างรายการ | ข้อมูลเวลา |
| updatedAt | date | Yes | วันที่แก้ไขล่าสุด | ข้อมูลเวลา |
