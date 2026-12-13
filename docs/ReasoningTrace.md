
# Reasoning Trace

## RT-001: Project Structure

- Problem:
  ต้องกำหนดโครงสร้างโปรเจกต์ร้านกาแฟ

- Options:
  1. เก็บทุกไฟล์ไว้ในโฟลเดอร์เดียว
  2. แยก frontend, backend และ docs

- Decision:
  เลือกแยก frontend, backend และ docs

- Reason:
  เพื่อแยกหน้าที่ของแต่ละส่วน
  และรองรับการพัฒนา Full-Stack ในอนาคต

- Verification:
  ตรวจสอบโครงสร้างไฟล์ใน VS Code Explorer


## RT-002: Choosing Semantic HTML

- Problem:
  ต้องเลือก HTML Element สำหรับ
  หน้าเมนูเครื่องดื่ม

- Options:
  1. ใช้ div สำหรับทุกส่วน
  2. ใช้ Semantic HTML ตามหน้าที่

- Decision:
  เลือกใช้ Semantic HTML

- Reason:
  header ใช้แสดงส่วนหัว
  nav ใช้สำหรับ Navigation
  main ใช้ครอบเนื้อหาหลัก
  section ใช้แบ่งกลุ่มเนื้อหา
  article ใช้แทนเครื่องดื่มแต่ละรายการ

- Verification:
  ตรวจสอบ DOM Tree ผ่าน Chrome DevTools


## RT-003: Choosing CSS Layout and Responsive Design

- Problem:
  ต้องจัดวางเมนูเครื่องดื่มให้เป็นระเบียบ
  และรองรับหน้าจอมือถือและคอมพิวเตอร์

- Options:
  1. ใช้ Flexbox
  2. ใช้ CSS Grid
  3. ใช้ HTML Table

- Decision:
  ใช้ CSS Grid สำหรับ Menu Cards
  และใช้ Flexbox สำหรับ Header และ Navigation

- Reason:
  Flexbox เหมาะกับการจัดวางแนวเดียว
  ส่วน Grid เหมาะกับรายการที่มีหลายแถวและคอลัมน์
  ใช้ Media Query เพื่อปรับ Layout เมื่อหน้าจอแคบ

- Verification:
  ทดสอบหน้าจอหลายขนาดผ่าน Chrome DevTools
  และตรวจ Focus State ด้วย Keyboard


## RT-004: JavaScript Order Form Validation

- Problem:
  ระบบสั่งเครื่องดื่มยังไม่สามารถตรวจสอบข้อมูล
  และแสดงคำสั่งซื้อบนหน้าเว็บไซต์ได้

- Options:
  1. แสดงข้อมูลโดยไม่ตรวจสอบ
  2. ตรวจสอบข้อมูลก่อนเพิ่มลงรายการ

- Decision:
  เลือกตรวจสอบข้อมูลก่อนเพิ่มคำสั่งซื้อ

- Reason:
  เพื่อป้องกันข้อมูลที่ไม่ถูกต้อง
  และช่วยให้ผู้ใช้ทราบว่าต้องแก้ไขข้อมูลส่วนใด

- Data Structure:
  ใช้ Object เก็บรายละเอียดคำสั่งซื้อ
  ใช้ Array เก็บคำสั่งซื้อหลายรายการ

- Verification:
  ทดสอบข้อมูลว่าง
  ทดสอบเครื่องดื่มที่ไม่ได้เลือก
  ทดสอบจำนวนแก้วที่ไม่ถูกต้อง
  ทดสอบการเพิ่มคำสั่งซื้อหลายรายการ

- Test Cases:

| Case | Input | Expected |
|---|---|---|
| ไม่มีชื่อ | "" | แสดง Error |
| ไม่เลือกเครื่องดื่ม | drinkId = "" | แสดง Error |
| จำนวนเป็น 0 | quantity = 0 | แสดง Error |
| จำนวนเป็นทศนิยม | quantity = 1.5 | แสดง Error |
| ข้อมูลถูกต้อง | ชื่อ + เครื่องดื่ม + จำนวน | เพิ่มคำสั่งซื้อ |
| Submit สองครั้ง | ข้อมูลถูกต้อง 2 รายการ | แสดง 2 รายการ |

- Limitation:
  ข้อมูลยังจัดเก็บใน Array ภายใน Browser
  เมื่อ Refresh หน้าเว็บ ข้อมูลจะหายไป
  ยังไม่มี Backend และ Database


## RT-005: Asynchronous JavaScript and API CRUD

Problem:
ต้องการรับส่งข้อมูลระหว่าง Frontend กับ API
และจัดการข้อมูลที่อยู่นอก Browser

Prediction:
คาดการณ์ลำดับ Async Trace
คาดการณ์ HTTP Method และ Status Code
คาดการณ์ผลลัพธ์ของ CRUD

Evidence:
ตรวจสอบ Console
ตรวจสอบ Network Panel
ตรวจสอบ HTTP Response
ตรวจสอบ JSON Body
ตรวจสอบผลลัพธ์จาก PowerShell

Decision:
ใช้ async/await สำหรับ Promise
ใช้ requestJson() เป็น Fetch Pipeline
ใช้ response.ok ตรวจ HTTP Status
ใช้ try/catch/finally จัดการข้อผิดพลาด

Verification:
ทดสอบ GET 200
ทดสอบ POST 201
ทดสอบ PATCH 200
ทดสอบ DELETE 204
ทดสอบ Error 404 และ 422

Security:
เก็บ NPS API Key ใน .env ฝั่ง Server
ไม่เปิดเผย API Key ใน Frontend
ไม่ Commit .env ขึ้น GitHub

Limitation:
ยังไม่ได้พัฒนา Backend ด้วยตนเอง
ใช้ Server Scaffold ที่ผู้สอนเตรียมไว้


## RT-006: React Component Architecture

Problem:
เว็บไซต์เดิมมีโครงสร้าง HTML และ JavaScript
ที่ต้องจัดการ UI ด้วยตนเอง

Prediction:
คาดการณ์ว่าการแยก Component
จะช่วยให้แก้ไขและนำ UI กลับมาใช้ซ้ำได้ง่ายขึ้น

Evidence:
ทดลองสร้าง React Project
สร้าง DrinkCard และ DrinkMenu
แสดงข้อมูลจาก Mock Data
ทดลอง Props และ State
ทดลอง Category Filter

Decision:
ใช้ Vite สร้าง React + TypeScript
แยก Component ตามหน้าที่
กำหนด Drink Type
ใช้ Props ส่งข้อมูลเครื่องดื่ม
ใช้ State จัดการ Category Filter

Verification:
ตรวจสอบการแสดงผลเมนู
ตรวจสอบ Filter
ตรวจสอบ Empty State
ตรวจสอบ Responsive Layout

Limitation:
ยังไม่ได้เชื่อมต่อ API
ข้อมูลยังเป็น Mock Data
ยังไม่มีระบบจัดการคำสั่งซื้อจริง
