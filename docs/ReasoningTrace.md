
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
