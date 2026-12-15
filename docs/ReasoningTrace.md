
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


## RT-007: React Form and API Integration

Problem:
OrderForm ยังไม่สามารถจัดการข้อมูล
และส่งคำสั่งซื้อผ่าน API ได้

Prediction:
คาดว่าการใช้ Controlled Form
จะช่วยให้ React จัดการข้อมูล Input ได้
และ Service Layer จะช่วยแยก API Logic ออกจาก UI

Evidence:
สร้าง Form State
ทดลอง Validation
สร้าง API Service Functions
ตรวจสอบ HTTP Response Handling
ทดลอง UI State และ Cleanup

Decision:
ใช้ useState จัดการ Form
ใช้ Validation ก่อน Submit
ใช้ orderApi.ts เป็น Service Layer
ใช้ useEffect โหลด Order
ใช้ AbortController สำหรับ Cleanup

Verification:
ตรวจสอบ Form Input
ทดสอบข้อมูลที่ผ่านและไม่ผ่าน Validation
ตรวจสอบ TypeScript
ตรวจสอบ Error Handling
เตรียมทดสอบ API เมื่อ Backend พร้อม

Limitation:
ยังไม่มี Backend API สำหรับ Orders
จึงยังไม่สามารถยืนยันผล CRUD จริง


## RT-008: Order Management with Mock Data

Problem:
Frontend ไม่สามารถเชื่อมต่อ Backend API ได้
เนื่องจากยังไม่มี Backend Service
ทำให้ไม่สามารถทดสอบการจัดการ Order
ผ่าน API จริงได้

Prediction:
คาดการณ์ว่าการใช้ Mock Data
ร่วมกับ React State
จะช่วยให้พัฒนาและทดสอบ CRUD
ของ Frontend ได้โดยไม่ต้องรอ Backend

Evidence:
สร้าง mockOrders.ts
กำหนดข้อมูล Order ตัวอย่าง
ใช้ useState จัดเก็บรายการ Order
เพิ่มการสร้าง Order ผ่าน OrderForm
แสดงรายการ Order ผ่าน OrderList
เพิ่ม Status Filter
เพิ่มการเปลี่ยนสถานะและลบ Order
ทดสอบ Form Validation และ Empty State

Decision:
ใช้ Mock Data แทนการเรียก API
จัดเก็บ Order State ไว้ใน App
ใช้ Callback ส่งข้อมูลจาก OrderForm
ใช้ map สำหรับเปลี่ยนสถานะ Order
ใช้ filter สำหรับลบและกรอง Order
ใช้ Validation ตรวจสอบข้อมูลก่อนเพิ่ม Order

Verification:
ตรวจสอบการเพิ่ม Order
ตรวจสอบการแสดงรายการ Order
ตรวจสอบการเปลี่ยนสถานะ
ตรวจสอบการลบ Order
ตรวจสอบ Status Filter
ตรวจสอบ Form Validation
ตรวจสอบ Empty State
ทดสอบ CRUD ครบทุกกรณี

Limitation:
ข้อมูลยังเป็น Mock Data
ข้อมูลถูกจัดเก็บใน React State
ยังไม่สามารถบันทึกข้อมูลลง Database
ยังไม่ได้เชื่อมต่อ Backend API จริง


## RT-009: Backend Foundation with Node.js and Express

Problem:
โปรเจกต์มี Frontend แล้ว
แต่ยังไม่มี Backend Server
สำหรับรับ HTTP Request และส่ง Response

Prediction:
คาดการณ์ว่าการใช้ Node.js และ Express
จะช่วยให้สร้าง Backend Server
และเตรียม API สำหรับเชื่อมต่อกับ Frontend ได้

Evidence:
สร้างโฟลเดอร์ backend
เริ่มต้น Node.js Project
ติดตั้ง Express และ dotenv
สร้าง Express Server
สร้าง Health Check API ที่ /health
ทดสอบ API ผ่าน Browser และ PowerShell
ตรวจสอบ Port 3001

Decision:
ใช้ Node.js เป็น Backend Runtime
ใช้ Express สร้าง Server และ API
แยก Backend ออกจาก Frontend
ใช้ Environment Variables กำหนด Port
สร้าง Health Check API สำหรับตรวจสอบ Server

Verification:
ตรวจสอบการเริ่มต้น Server
ทดสอบ GET /health
ตรวจสอบ HTTP 200 Response
ตรวจสอบ JSON Response
ตรวจสอบ Port 3001

Limitation:
ยังไม่ได้เชื่อมต่อ MongoDB
ยังไม่มี Order API
ยังไม่ได้เชื่อมต่อ Frontend กับ Backend จริง
ข้อมูลคำสั่งซื้อยังใช้ Mock Data


## RT-010: Backend Order CRUD API

Problem:
Backend เดิมมีเพียง Health Check API
ยังไม่มี API สำหรับจัดการข้อมูลคำสั่งซื้อ

Prediction:
คาดการณ์ว่าการแยก Orders Router
จะช่วยจัดการ API ของคำสั่งซื้อได้เป็นระบบ
และสามารถพัฒนาการทำงานของ CRUD ได้ง่ายขึ้น

Evidence:
สร้าง orders.js
กำหนด In-memory Data สำหรับคำสั่งซื้อ 2 รายการ
สร้าง GET สำหรับเรียกดูคำสั่งซื้อทั้งหมด
สร้าง GET สำหรับเรียกดูคำสั่งซื้อตาม ID
สร้าง POST สำหรับเพิ่มคำสั่งซื้อ
เพิ่มการตรวจสอบข้อมูลคำสั่งซื้อ
สร้าง PATCH สำหรับแก้ไขสถานะคำสั่งซื้อ
สร้าง DELETE สำหรับลบคำสั่งซื้อ
เชื่อมต่อ Orders Router กับ server.js ผ่าน /api/orders
ทดสอบ CRUD API ครบทุก Endpoint และได้รับผลลัพธ์ตามที่คาดไว้

Decision:
ใช้ Express Router แยก Order Routes ออกจาก Server
ใช้ In-memory Data สำหรับทดสอบการจัดการข้อมูลเบื้องต้น
กำหนด Base Path เป็น /api/orders
ใช้ JSON Middleware เพื่อรับข้อมูล Request
ใช้ Validation ก่อนสร้างคำสั่งซื้อ
คำนวณ totalPrice จากจำนวนและราคาต่อหน่วย

Verification:
ตรวจสอบการเริ่มต้น Backend Server สำเร็จ
ตรวจสอบ GET /health สำเร็จ
ตรวจสอบ GET /api/orders สำเร็จ
ตรวจสอบ GET /api/orders/:id สำเร็จ
ตรวจสอบ POST /api/orders สำเร็จ
ตรวจสอบ PATCH /api/orders/:id สำเร็จ
ตรวจสอบ DELETE /api/orders/:id สำเร็จ
ยืนยันว่า API สามารถเรียกดู เพิ่ม แก้ไข และลบข้อมูลคำสั่งซื้อได้

Limitation:
ยังไม่มี Database สำหรับจัดเก็บข้อมูลถาวร
ข้อมูล In-memory จะหายเมื่อ Restart Server
ยังไม่ได้ทดสอบการเชื่อมต่อกับ Frontend


## RT-011: Backend Security Review และ Authentication Scope

Problem:
ระบบ Campus Coffee Queue มี Backend Order CRUD API
แต่ยังไม่มีระบบ Authentication และ Authorization
จึงต้องพิจารณาความจำเป็นในการยืนยันตัวตน
รวมถึงตรวจสอบความปลอดภัยของข้อมูลและ API

Prediction:
คาดการณ์ว่าการเลือกใช้ Scope ที่เหมาะสมกับระยะ MVP
และการตรวจสอบความปลอดภัยของ Backend
จะช่วยลดความเสี่ยงจากการรับข้อมูลที่ไม่ถูกต้อง
และป้องกันการเปิดเผยข้อมูลสำคัญของระบบ

Evidence:
มี Backend API สำหรับจัดการคำสั่งซื้อผ่าน /api/orders
มีการตรวจสอบข้อมูลก่อนสร้างคำสั่งซื้อ
มีการตรวจสอบสถานะก่อนแก้ไขคำสั่งซื้อ
ใช้ Demo Data สำหรับทดสอบระบบ
ยังไม่มีระบบ Login และ Token
ยังไม่มีการกำหนดสิทธิ์การเข้าถึงของผู้ใช้

Decision:
เลือก Scope B โดยยังไม่เพิ่ม Authentication
เนื่องจากระบบยังอยู่ในระยะ MVP
ใช้ Demo Data สำหรับทดสอบการทำงานของระบบ
ตรวจสอบ Input Validation ใน POST และ PATCH
ตรวจสอบการจัดการ Error ไม่ให้เปิดเผย Stack Trace
ตรวจสอบการจัดเก็บ Environment Variables
ตรวจสอบ CORS ให้เหมาะสมกับ Environment
หลีกเลี่ยงการใช้ข้อมูลส่วนบุคคลจริงในการทดสอบ

Verification:
ตรวจสอบว่า .env ไม่ถูกติดตามโดย Git
ตรวจสอบว่ามี .env.example
ตรวจสอบว่าไม่มี Password หรือ Token ใน Log
ตรวจสอบว่า Error Response ไม่เปิดเผย Stack Trace
ตรวจสอบการ Validate ข้อมูลใน POST /api/orders
ตรวจสอบการ Validate สถานะใน PATCH /api/orders/:id
ตรวจสอบการกำหนด CORS ตาม Environment
ตรวจสอบว่า Seed Data ไม่มีข้อมูลจริงของผู้ใช้

Limitation:
ยังไม่มีระบบ Authentication และ Authorization
ยังไม่มี Protected Route สำหรับจำกัดสิทธิ์การเข้าถึง
ยังต้องตรวจสอบการตั้งค่า Environment Variables
ยังต้องตรวจสอบการจัดการ Error และ CORS
ระบบยังไม่เหมาะสำหรับจัดเก็บข้อมูลคำสั่งซื้อจริง


## RT-012: Automation, Smoke Test, Git Pull Request และ CI Concept

Problem:
การตรวจสอบระบบด้วยตนเองทุกครั้งอาจทำให้เกิดขั้นตอนซ้ำ และเมื่อมีการแก้ไขโค้ดอาจไม่ทราบว่าส่วนสำคัญของระบบยังทำงานได้ตามปกติหรือไม่

Prediction:
หากสร้าง Smoke Test สำหรับตรวจสอบ API ที่สำคัญ และใช้ Git Branch ร่วมกับ Pull Request จะช่วยให้ตรวจสอบการทำงานเบื้องต้นและจัดการการเปลี่ยนแปลงโค้ดได้เป็นระบบมากขึ้น

Evidence:
สร้าง Smoke Test เพื่อตรวจสอบ GET /health, GET /api/orders และการส่งข้อมูล POST ที่ไม่ถูกต้อง จากนั้นดำเนินการพัฒนาผ่าน Feature Branch และ Push ขึ้น GitHub พร้อมสร้าง Pull Request โดยระบุรายละเอียดการเปลี่ยนแปลงและรายการทดสอบ

Decision:
เลือกใช้ Smoke Test เพื่อตรวจสอบการทำงานพื้นฐานของ Backend และใช้ Pull Request เป็นขั้นตอนสำหรับตรวจสอบการเปลี่ยนแปลงก่อนรวมโค้ดเข้าสู่ main

Verification:
ตรวจสอบการทำงานของ Smoke Test ตามกรณีทดสอบที่กำหนด และตรวจสอบรายละเอียด Pull Request ได้แก่ Summary, Changes, Testing, Commits และ Files changed ก่อน Merge

Limitation:
Smoke Test ครอบคลุมเฉพาะกรณีทดสอบที่กำหนด ไม่สามารถยืนยันได้ว่าระบบไม่มีข้อผิดพลาดทั้งหมด และการศึกษา CI Concept ยังไม่ครอบคลุมถึงการติดตั้งระบบ CI Pipeline ที่ทำงานอัตโนมัติจริง


## RT-013: Docker Configuration and Deployment Rehearsal

Problem:
โปรเจกต์ Campus Coffee Shop App มี Frontend และ Backend ที่สามารถทำงานแยกกันได้ แต่ยังไม่มี Configuration สำหรับการ Deploy ผ่าน Container และยังไม่มีเอกสารกำหนดขั้นตอนการติดตั้ง ตรวจสอบ และย้อนกลับเวอร์ชันของระบบอย่างชัดเจน

Prediction:
คาดการณ์ว่าการสร้าง Dockerfile แยกตาม Frontend และ Backend ร่วมกับ Docker Compose จะช่วยให้กำหนดสภาพแวดล้อมและขั้นตอนการเริ่มต้นระบบได้เป็นระบบมากขึ้น นอกจากนี้การจัดทำ Deployment Documentation และ Rollback Plan จะช่วยให้สามารถตรวจสอบและจัดการปัญหาหลังการเปลี่ยนแปลงระบบได้

Evidence:
สร้าง backend/Dockerfile สำหรับ Backend โดยใช้ Node.js
สร้าง frontend/Dockerfile สำหรับ Frontend โดยใช้ขั้นตอน Build และ Vite Preview
สร้าง backend/.dockerignore และ frontend/.dockerignore
สร้าง infra/docker-compose.yml สำหรับกำหนด Frontend และ Backend Services
กำหนด Backend Port เป็น 3001 และ Frontend Preview Port เป็น 4173
จัดเตรียม .env.example และ Environment Variables สำหรับแต่ละส่วน
สร้าง infra/DEPLOYMENT.md เพื่ออธิบายขั้นตอนการติดตั้งและเริ่มต้นระบบ
สร้าง infra/rollback.md เพื่ออธิบายแนวทางย้อนกลับไปใช้ Git Commit ก่อนหน้า
ตรวจสอบ Backend Health Check ผ่าน GET /health และได้รับผลลัพธ์ตามที่คาดไว้
ทดสอบ Frontend ด้วย npm run build และ Build สำเร็จ
ตรวจสอบ Docker Base Image และพบรายการช่องโหว่ที่ต้องพิจารณาเพิ่มเติม

Options:
1. ติดตั้ง Docker Runtime และทดสอบ Build กับ Run Container จริง
2. จัดเตรียม Docker Configuration และเอกสาร Deployment ไว้ก่อน โดยระบุข้อจำกัดว่ายังไม่ได้ทดสอบ Runtime
3. ไม่จัดเตรียม Docker Configuration และใช้เฉพาะวิธีเริ่มต้น Frontend และ Backend แบบแยกกัน

Decision:
เลือกแนวทางที่ 2 โดยจัดเตรียม Dockerfile, Docker Compose และเอกสารที่เกี่ยวข้องให้ครบตามขอบเขตงาน แต่ยังไม่กล่าวอ้างว่า Docker Build หรือ Container Run สำเร็จ เนื่องจากยังไม่ได้ทดสอบผ่าน Docker Runtime จริง

Reason:
การจัดเตรียม Configuration และเอกสารช่วยกำหนดแนวทางการ Deploy ของระบบได้ แม้ยังไม่มีการทดสอบ Container จริงก็ตาม การระบุข้อจำกัดอย่างชัดเจนช่วยแยกผลการตรวจสอบที่สำเร็จแล้วออกจากส่วนที่ยังต้องทดสอบเพิ่มเติม

Verification:
ตรวจสอบ Backend Health Check และได้รับ HTTP 200 Response
ตรวจสอบ Frontend Production Build ด้วย npm run build และ Build สำเร็จ
ตรวจสอบ Dockerfile ของ Frontend และ Backend
ตรวจสอบ Docker Compose Services และ Port Configuration
ตรวจสอบ .dockerignore และ Environment Variables
ตรวจสอบว่า .env และ backend/.env ไม่ถูกติดตามโดย Git
ตรวจสอบ Deployment Documentation และ Rollback Plan
ยังไม่ได้ตรวจสอบผล Docker Build และ Container Runtime จริง

Security:
ไม่ Commit ไฟล์ .env ที่มีค่าการตั้งค่าจริง
ใช้ .env.example สำหรับแสดงตัวอย่าง Environment Variables
ใช้ .dockerignore เพื่อป้องกันการนำไฟล์ .env และ node_modules เข้า Build Context
ตรวจสอบช่องโหว่ของ Base Image ก่อนนำไปใช้งานจริง
ไม่ถือว่าการสร้าง Dockerfile เป็นการยืนยันว่า Image ปลอดภัย

Limitation:
ยังไม่ได้ติดตั้ง Docker Runtime
ยังไม่ได้ทดสอบ Docker Build และ Container Run
ยังไม่ได้ยืนยันการเชื่อมต่อระหว่าง Frontend และ Backend ภายใน Docker Compose
ยังมีรายการช่องโหว่ของ Base Image ที่ต้องตรวจสอบและพิจารณาแก้ไขเพิ่มเติม


## RT-014: Learning Journey Dataset and RAG Readiness

Problem:
ข้อมูลจากการพัฒนาโปรเจกต์ใน Lab 01–13 มีทั้งปัญหาที่พบ แนวทางแก้ไข การตัดสินใจ ผลการตรวจสอบ และข้อจำกัด แต่ข้อมูลเหล่านี้ยังไม่ได้ถูกรวบรวมให้อยู่ในรูปแบบเดียวกัน จึงต้องจัดระเบียบข้อมูลและตรวจสอบความพร้อมก่อนนำไปใช้เป็น Dataset สำหรับค้นคืนความรู้

Prediction:
หากแยกข้อมูลตามวัตถุประสงค์และกำหนดโครงสร้างของแต่ละ Record ให้ชัดเจน จะช่วยให้ข้อมูลอ่านและค้นหาได้ง่ายขึ้น รวมถึงสามารถนำไปประมวลผลต่อในรูปแบบ Structured Data ได้ อย่างไรก็ตาม การจัดเตรียม Dataset เพียงอย่างเดียวยังไม่สามารถยืนยันได้ว่าจะค้นคืนข้อมูลด้วยระบบ RAG ได้อย่างมีประสิทธิภาพ

Evidence:
- `LearningJourneyDataset.md` มีข้อมูลตั้งแต่ LJ-001 ถึง LJ-013 รวม 13 Entries
- `ReasoningTrace.md` มีข้อมูลตั้งแต่ RT-001 ถึง RT-013 รวม 13 Entries
- `PromptPlaybook.md` มีตัวอย่าง Bad Prompt และ Improved Prompt จำนวน 5 คู่
- มีกรณีตรวจสอบและแก้ไขคำแนะนำจาก AI โดยพบว่าคำแนะนำบางส่วนกล่าวถึงไฟล์ Backend ที่ไม่มีอยู่ในโครงสร้างโปรเจกต์จริง จึงต้องชี้แจงโครงสร้างไฟล์ที่มีอยู่ก่อนดำเนินการต่อ
- `learning-journey.sample.jsonl` มีข้อมูล 13 Records โดยแต่ละบรรทัดจัดเก็บเป็น JSON Object

Options:
1. เก็บข้อมูลทั้งหมดไว้ในเอกสาร Markdown เพียงไฟล์เดียว ซึ่งทำให้ง่ายต่อการอ่าน แต่แยกค้นหาตามประเภทข้อมูลได้ไม่สะดวก
2. แยกข้อมูลเป็น Learning Journey, Reasoning Trace และ Prompt Playbook เพื่อให้แต่ละไฟล์มีหน้าที่ชัดเจน
3. จัดเก็บข้อมูลเพิ่มเติมในรูปแบบ JSONL เพื่อรองรับการประมวลผลและการนำไปใช้งานต่อ

Decision:
เลือกแยกข้อมูลตามวัตถุประสงค์ของแต่ละไฟล์ และจัดทำ JSONL เป็นข้อมูลตัวอย่างเพิ่มเติม โดยกำหนดให้
- Learning Journey บันทึกประสบการณ์และบทเรียนจากแต่ละ Lab
- Reasoning Trace บันทึกหลักฐาน ทางเลือก เหตุผลในการตัดสินใจ และผลการตรวจสอบ
- Prompt Playbook บันทึกตัวอย่างการปรับปรุง Prompt และแนวทางประเมินคำแนะนำจาก AI
- JSONL จัดเก็บข้อมูลในรูปแบบ Structured Data โดยแยกหนึ่ง Record ต่อหนึ่งบรรทัด

Reason:
การแยกเอกสารตามหน้าที่ช่วยให้ข้อมูลแต่ละประเภทมีโครงสร้างชัดเจน ลดความซ้ำซ้อนในการจัดเก็บ และทำให้สามารถนำข้อมูลไปใช้งานต่อได้สะดวกขึ้น ส่วน JSONL เหมาะสำหรับจัดเก็บข้อมูลแบบแยก Record ซึ่งสามารถนำไปอ่านและประมวลผลด้วยโปรแกรมได้

Verification:
- ตรวจสอบจำนวน Entries ใน Learning Journey และ Reasoning Trace
- ตรวจสอบจำนวนคู่ Bad Prompt และ Improved Prompt
- ตรวจสอบว่ามีตัวอย่างการแก้ไขคำแนะนำจาก AI ตามประวัติการทำงานจริง
- ใช้ PowerShell `Get-Content` เพื่อนับจำนวนบรรทัดในไฟล์ JSONL ได้ 13 Records
- ใช้ `ConvertFrom-Json` ตรวจสอบ JSON ทีละบรรทัด และพบว่าทั้ง 13 Records ผ่านการตรวจสอบรูปแบบ
- ตรวจสอบว่าไฟล์ที่จัดทำมี Context, Evidence, Verification และ Limitation ประกอบตามความเหมาะสม
- ยังไม่ได้ทดสอบการค้นคืนข้อมูลด้วยระบบ RAG จริง

Security:
- ตรวจสอบข้อมูลที่จัดเก็บเพื่อหลีกเลี่ยงการเปิดเผยข้อมูลลับ เช่น API Keys, Passwords และข้อมูลส่วนบุคคลที่ไม่จำเป็น
- ควรตรวจสอบเนื้อหาในแต่ละ Record ก่อนนำไปใช้หรือเผยแพร่เป็น Dataset
- การตรวจสอบรูปแบบ JSONL ไม่ได้ยืนยันว่าข้อมูลทุก Field ปลอดภัยหรือไม่มีข้อมูลอ่อนไหว

Limitation:
- ยังไม่ได้ทดสอบ Dataset กับระบบ RAG จริง
- การตรวจสอบ JSONL ครอบคลุมความถูกต้องของรูปแบบ JSON แต่ยังไม่ใช่การตรวจสอบความถูกต้องเชิงความหมายของทุก Field
- ตัวอย่าง Prompt บางส่วนเป็นข้อความที่เรียบเรียงขึ้นเพื่อการเรียนรู้ ไม่ใช่ประวัติการสนทนาจริงทั้งหมด
- ข้อมูลที่รวบรวมขึ้นอยู่กับหลักฐานและประสบการณ์ที่มีการบันทึกไว้ในแต่ละ Lab


## RT-015: Performance, Resource Use, Sustainability และ Final Polish

Problem:
หลังจากพัฒนาฟังก์ชันหลักของ Campus Coffee Queue แล้ว ยังต้องตรวจสอบและปรับปรุงรายละเอียดของแอปก่อนเตรียม Final Demo โดยพบประเด็นด้านการแสดงผลและประสบการณ์ใช้งาน เช่น ภาพเครื่องดื่ม การจัดตำแหน่งปุ่มเลือกเครื่องดื่ม ตัวเลือกในแบบฟอร์ม และไอคอนบริเวณ Header นอกจากนี้ยังต้องพิจารณาด้าน Performance และการใช้ทรัพยากรของแอปด้วย

Prediction:
หากปรับปรุงองค์ประกอบ UI ให้มีความสม่ำเสมอและแสดงข้อมูลได้ตรงตามความต้องการ จะช่วยให้ผู้ใช้เข้าใจและใช้งานหน้าเว็บได้สะดวกขึ้น ส่วนการตรวจสอบ Performance และ Resource Use จะช่วยให้ทราบถึงจุดที่ควรปรับปรุงเพิ่มเติม อย่างไรก็ตาม การปรับปรุงหน้าตาเพียงอย่างเดียวไม่สามารถยืนยันได้ว่าประสิทธิภาพของแอปดีขึ้น

Evidence:
- หน้าเมนูเครื่องดื่มมีภาพประกอบ แต่พบปัญหาภาพไม่แสดงผลตามที่ต้องการ
- ปุ่ม `+ เลือกเครื่องดื่มนี้` ในแต่ละ Drink Card มีตำแหน่งไม่ตรงกัน
- Dropdown เลือกเครื่องดื่มใน OrderForm แสดงทั้งชื่อและราคา ซึ่งไม่ตรงกับรูปแบบที่ต้องการ
- ส่วน Header ต้องการเพิ่มไอคอนเว็บไซต์ให้สอดคล้องกับ `favicon.svg`
- มีการตรวจสอบและปรับปรุงการแสดงผลผ่าน Browser
- ยังไม่มีผลการวัดขนาด API payload เวลาโหลด หรือปริมาณทรัพยากรที่ใช้

Options:
1. คงรูปแบบเดิมไว้โดยไม่ปรับองค์ประกอบเพิ่มเติม
2. ปรับ UI และรายละเอียดการแสดงผลให้สม่ำเสมอขึ้น โดยยังคงโครงสร้าง Component เดิม
3. ปรับโครงสร้างระบบใหม่ทั้งหมด

Decision:
เลือกปรับปรุง UI และรายละเอียดการแสดงผลตามปัญหาที่พบ โดยยังคงโครงสร้าง Component เดิมไว้ และแก้ไขเฉพาะส่วนที่จำเป็นต่อการแสดงผลและการใช้งานของผู้ใช้

Reason:
การปรับปรุงจาก Component และ CSS ที่มีอยู่ช่วยให้แก้ไขปัญหาเฉพาะจุดได้โดยไม่จำเป็นต้องเปลี่ยนโครงสร้างระบบทั้งหมด อีกทั้งยังช่วยรักษาการแบ่งหน้าที่ของ Component และลดผลกระทบต่อส่วนอื่นของแอป โดยให้ความสำคัญกับความสม่ำเสมอของ UI และความเข้าใจง่ายในการใช้งาน

Verification:
- ตรวจสอบผลลัพธ์หลังปรับปรุงผ่าน Browser
- ตรวจสอบการแสดงภาพเครื่องดื่มและไอคอนเว็บไซต์
- ตรวจสอบความสม่ำเสมอของตำแหน่งปุ่มเลือกเครื่องดื่มในแต่ละ Card
- ตรวจสอบว่า Dropdown ใน OrderForm แสดงเฉพาะชื่อเครื่องดื่มโดยไม่แสดงราคา
- ยังไม่มีหลักฐานการวัด Performance เชิงตัวเลข จึงไม่สรุปว่าขนาด payload หรือเวลาโหลดลดลง
- ยังไม่มีผลการตรวจสอบครบถ้วนในด้าน API calls, UI states, Responsive และ Accessibility

Security:
- ควรตรวจสอบแหล่งที่มาของภาพและ Assets ที่นำมาใช้ในโปรเจกต์
- ไม่ควรใส่ข้อมูลลับ เช่น API Keys หรือ Passwords ไว้ในไฟล์ Frontend
- ควรตรวจสอบการตั้งค่าและข้อมูลที่แสดงบนหน้าเว็บไม่ให้เปิดเผยข้อมูลที่ไม่จำเป็น

Limitation:
- ยังไม่ได้บันทึกผลการวัด Performance ก่อนและหลังปรับปรุง
- ยังไม่มีผลการตรวจสอบขนาดภาพและ Assets อย่างเป็นระบบ
- ยังไม่ได้ยืนยันผลการตรวจสอบการเรียก API ซ้ำและ UI states ครบทุกกรณี
- ยังต้องมีหลักฐานการทดสอบ Responsive และ Accessibility เพิ่มเติม