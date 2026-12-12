
# Learning Journey Dataset

## LJ-001: เริ่มต้นโปรเจกต์ร้านกาแฟ

- Week: 1
- Lab: 01
- Topic: Web Foundation and Git

- Problem: 
  ยังไม่เข้าใจว่าเว็บแอปพลิเคชัน
  แบ่งการทำงานออกเป็นส่วนใดบ้าง

- Evidence:
  สร้างโครงสร้างโปรเจกต์และหน้า HTML เริ่มต้น

- Verification:
  เปิด frontend/index.html ใน browser
  และตรวจสอบ Repository ด้วย git status

- Decision:
  แยก frontend, backend และ docs
  เพื่อจัดการส่วนต่าง ๆ ของระบบให้ชัดเจน

- Lesson:
  เว็บแอปพลิเคชันต้องอาศัยการทำงานร่วมกัน
  ระหว่าง Client, Server และ Database

- Tags:
  web-basics, git, repository, full-stack

- RAG ready: true


## LJ-002: สร้างหน้า Coffee Shop ด้วย Semantic HTML

- Week: 2
- Lab: 02
- Topic: Semantic HTML and Forms

- Problem:
  ยังไม่เข้าใจว่าควรเลือก HTML Tag
  ให้เหมาะสมกับเนื้อหาแต่ละส่วนอย่างไร

- Evidence:
  สร้างหน้าเมนูเครื่องดื่ม 3 รายการ
  และแบบฟอร์มสั่งเครื่องดื่ม

- Decision:
  ใช้ header, nav, main และ section
  เพื่อแบ่งส่วนหลักของหน้าเว็บ
  ใช้ article สำหรับเครื่องดื่มแต่ละรายการ
  และใช้ label เชื่อมกับ input

- Verification:
  ตรวจโครงสร้างด้วย Chrome DevTools
  และทดสอบ Navigation กับ Form

- Lesson:
  Semantic HTML ช่วยให้โครงสร้างเว็บไซต์
  มีความหมายและอ่านเข้าใจได้ง่ายขึ้น

- Tags:
  html, semantic-html, forms, accessibility

- RAG ready: true


## LJ-003: ตกแต่งหน้า Coffee Shop ด้วย CSS

- Week: 3
- Lab: 03
- Topic: CSS, Responsive Design and Accessibility

- Problem:
  หน้าเว็บจาก Lab 02 ยังไม่มีการตกแต่ง
  และยังไม่ได้ปรับให้เหมาะกับหน้าจอหลายขนาด

- Evidence:
  สร้าง styles.css และเชื่อมกับ index.html
  จัด Layout ด้วย Flexbox และ Grid
  เพิ่ม Responsive Design และ Focus State

- Decision:
  ใช้โทนสีน้ำตาลและครีม
  ใช้ Flexbox สำหรับ Header และ Navigation
  ใช้ CSS Grid สำหรับเมนูเครื่องดื่ม
  ใช้ Media Query สำหรับหน้าจอขนาดเล็ก

- Verification:
  ทดสอบหน้าจอ 320, 768, 1024 และ 1280px
  ตรวจ Focus ด้วย Keyboard
  ตรวจ CSS ผ่าน Chrome DevTools

- Lesson:
  CSS ช่วยจัดรูปแบบและลำดับการแสดงผล
  Responsive Design ช่วยให้หน้าเว็บปรับตามพื้นที่
  และ Accessibility ช่วยให้ผู้ใช้เข้าถึงเว็บไซต์ได้ดีขึ้น

- Tags:
  css, flexbox, grid, responsive, accessibility

- RAG ready: true


## LJ-004: JavaScript and Order Form Validation

- Week: 4
- Lab: 04
- Topic: JavaScript, DOM, Events and Form Validation

- Problem:
  หน้าเว็บไซต์สามารถแสดงเมนูและรับข้อมูลจากลูกค้าได้
  แต่ยังไม่สามารถตรวจสอบข้อมูลหรือเพิ่มคำสั่งซื้อลงหน้าเว็บได้

- Evidence:
  สร้าง script.js
  เชื่อม JavaScript เข้ากับ index.html
  อ่านข้อมูลจาก Form ด้วย FormData
  ตรวจสอบข้อมูลด้วยเงื่อนไข if
  เพิ่มคำสั่งซื้อลงใน orders Array
  แสดงข้อมูลด้วย DOM

- Decision:
  ใช้ Object สำหรับเก็บรายละเอียดคำสั่งซื้อ
  ใช้ Array สำหรับจัดเก็บคำสั่งซื้อหลายรายการ
  ใช้ addEventListener สำหรับตรวจจับ Submit
  ใช้ textContent สำหรับแสดงข้อมูลอย่างปลอดภัย

- Verification:
  ทดสอบกรณีข้อมูลว่าง
  ทดสอบกรณีจำนวนแก้วไม่ถูกต้อง
  ทดสอบกรณีข้อมูลถูกต้อง
  ตรวจสอบการแสดงผลผ่าน Browser

- Lesson:
  JavaScript ช่วยเพิ่มการทำงานให้เว็บไซต์
  DOM ช่วยให้เข้าถึงและเปลี่ยนแปลง HTML ได้
  Form Validation ช่วยตรวจสอบข้อมูลก่อนนำไปใช้งาน
  ข้อมูลที่เก็บใน Array จะหายเมื่อ Refresh หน้าเว็บ

- Tags:
  javascript, variables, objects, arrays,
  dom, events, form-validation

- RAG ready: true
