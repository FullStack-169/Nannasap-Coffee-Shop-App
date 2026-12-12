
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
