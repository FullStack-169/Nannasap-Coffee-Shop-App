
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


## LJ-005: Asynchronous JavaScript and JSON CRUD API

- Week: 5
- Lab: 05
- Topic: Promise, Async/Await, Fetch API, HTTP and JSON CRUD

- Problem:
  ระบบใน Lab 04 เก็บข้อมูลไว้ใน Array
  ซึ่งข้อมูลจะหายเมื่อ Refresh หน้าเว็บ
  และยังไม่สามารถรับส่งข้อมูลกับ API ได้

- Evidence:
  ทดลอง Async Trace
  ศึกษา Promise 3 States
  ใช้ Fetch API
  อ่าน HTTP Request และ Response
  อ่านข้อมูล JSON
  ทดลอง CRUD ผ่าน API
  ตรวจสอบ Network Panel

- Decision:
  ใช้ async/await เพื่อจัดการ Promise
  ใช้ requestJson() เป็น Fetch Pipeline กลาง
  ตรวจ response.ok ทุกครั้ง
  ใช้ try/catch/finally จัดการ Error และ UI State
  ใช้ textContent แสดงข้อความจาก API

- Verification:
  ทดสอบ GET Parks
  ทดสอบ POST Note
  ทดสอบ PATCH Note
  ทดสอบ DELETE Note
  ตรวจ Status Code 200, 201, 204
  ทดสอบ Error 404 และ 422
  ตรวจสอบ Network Panel

- Lesson:
  Fetch เป็น Asynchronous
  Promise มี Pending, Fulfilled และ Rejected
  HTTP Error ไม่ได้ทำให้ Fetch Reject โดยอัตโนมัติ
  JSON เป็นรูปแบบแลกเปลี่ยนข้อมูล
  CORS เป็น Browser Policy
  API Key ไม่ควรอยู่ใน Frontend

- Limitation:
  NPS API เป็น Read-only
  CRUD ใช้ Local Lab Server
  ยังไม่ได้สร้าง Backend ร้านกาแฟด้วยตนเอง

- Tags:
  javascript, promise, async-await, fetch,
  http, json, api, crud, cors

- RAG ready: true


## LJ-006: React and Vite for Campus Coffee Queue

- Week: 6
- Lab: 06
- Topic: React, Vite, TypeScript, JSX, Components, Props, State

- Problem:
  เว็บไซต์เดิมใช้ HTML และ JavaScript
  ในการจัดการ UI ทำให้เมื่อมีส่วนประกอบ
  มากขึ้น การดูแลและนำโค้ดกลับมาใช้ซ้ำทำได้ยาก

- Evidence:
  สร้าง React Project ด้วย Vite
  สร้าง Component สำหรับร้านกาแฟ
  สร้าง Drink Type และ Mock Data
  แสดงเครื่องดื่มจาก Array
  ทดสอบ Category Filter และ Empty State
  ตรวจ Responsive Design

- Decision:
  ใช้ React เพื่อแบ่ง UI เป็น Component
  ใช้ TypeScript กำหนดโครงสร้าง Drink
  ใช้ Props ส่งข้อมูลไปยัง DrinkCard
  ใช้ State เก็บ Category ที่ผู้ใช้เลือก
  ใช้ map() แสดงรายการเครื่องดื่ม
  ใช้ Stable Key เพื่อแยกแยะรายการ

- Verification:
  React App ทำงานผ่าน Vite
  แสดงเมนูเครื่องดื่มได้
  Filter ทำงานตามประเภท
  Empty State แสดงเมื่อไม่มีข้อมูล
  Responsive Layout ทำงานได้

- Lesson:
  Component ช่วยแบ่งหน้าที่ของ UI
  Props ใช้ส่งข้อมูลระหว่าง Component
  State ใช้เก็บข้อมูลที่เปลี่ยนแปลงได้
  Derived Data คำนวณจากข้อมูลที่มีอยู่แล้ว
  Mock Data ช่วยพัฒนา Frontend ก่อน Backend พร้อม

- Limitation:
  ยังใช้ Mock Data
  ยังไม่ได้เชื่อมต่อ Backend
  Order Form ยังไม่ส่งคำสั่งซื้อจริง

- Tags:
  react, vite, typescript, jsx,
  component, props, state, mock-data

- RAG ready: true


## LJ-007: React Form and API Service Layer

- Week: 7
- Lab: 07
- Topic: Controlled Form, Validation, useEffect, API Service

- Problem:
  OrderForm เดิมเป็นเพียง UI
  ยังไม่สามารถจัดการข้อมูลและเชื่อมต่อ API
  ได้อย่างเป็นระบบ

- Evidence:
  สร้าง Controlled Form
  ใช้ useState จัดการข้อมูล
  เพิ่ม Form Validation
  สร้าง orderApi.ts
  สร้าง CRUD Service Functions
  สร้าง OrderList ด้วย useEffect
  เพิ่ม Loading, Success, Empty และ Error State
  เพิ่ม AbortController สำหรับ Cleanup

- Decision:
  ใช้ Controlled Form เพื่อจัดการ Input
  ใช้ Service Layer แยก API ออกจาก Component
  ใช้ requestJson จัดการ HTTP Response
  ใช้ useEffect โหลดข้อมูล
  ใช้ AbortController ยกเลิก Request

- Verification:
  ตรวจสอบ Form และ Validation
  ตรวจสอบ TypeScript
  ตรวจสอบ UI State
  ตรวจสอบ API Contract
  ทดสอบ API จริงเมื่อ Backend พร้อม

- Lesson:
  Controlled Form เชื่อม Input กับ State
  Validation ช่วยตรวจสอบข้อมูลก่อน Submit
  Service Layer ลดการเขียน Fetch ซ้ำ
  useEffect ใช้จัดการ Side Effect
  Cleanup ช่วยยกเลิก Request ที่ไม่จำเป็น

- Limitation:
  Backend และ Database ยังไม่พร้อม
  API Integration จริงต้องทดสอบอีกครั้ง
  เมื่อสร้าง Backend ใน Lab ถัดไป

- Tags:
  react, controlled-form, validation,
  useEffect, cleanup, api-service,
  crud, abort-controller

- RAG ready: true


## LJ-008: Order Management with Mock Data

- Week: 8
- Lab: 08
- Topic: React State Management, Mock Data, CRUD

- Problem:
  Frontend ไม่สามารถเชื่อมต่อ Backend API ได้
  เนื่องจากยังไม่มี Backend Service
  ทำให้ไม่สามารถจัดการข้อมูล Order ผ่าน API ได้

- Evidence:
  สร้าง mockOrders.ts
  ใช้ Mock Data จำลองรายการ Order
  ใช้ useState จัดเก็บ Order ใน App
  ปรับ OrderForm ให้ส่งข้อมูลผ่าน Callback
  เพิ่มการสร้าง Order ใหม่
  แสดงรายการ Order ด้วย OrderList
  เพิ่ม Status Filter
  เพิ่มการเปลี่ยนสถานะ Order
  เพิ่มการลบ Order
  เพิ่ม Empty State

- Decision:
  ใช้ Mock Data แทนการเรียก API
  ใช้ useState จัดการ Order ใน App
  ใช้ Callback ส่งข้อมูลจาก OrderForm
  ใช้ map เปลี่ยนสถานะ Order
  ใช้ filter ลบและกรอง Order
  ใช้ Validation ตรวจสอบข้อมูลก่อนเพิ่ม Order

- Verification:
  ตรวจสอบการเพิ่ม Order
  ตรวจสอบการแสดงรายการ Order
  ตรวจสอบการเปลี่ยนสถานะ
  ตรวจสอบการลบ Order
  ตรวจสอบ Status Filter
  ตรวจสอบ Form Validation
  ตรวจสอบ Empty State
  ทดสอบ CRUD ครบทุกกรณี

- Lesson:
  useState ใช้จัดการข้อมูลภายใน Component
  Props ใช้ส่งข้อมูลระหว่าง Component
  Callback ใช้ส่งข้อมูลกลับไปยัง Parent Component
  map ใช้ปรับปรุงข้อมูลใน Array
  filter ใช้กรองและลบข้อมูลใน Array
  Mock Data ช่วยทดสอบ Frontend
  โดยไม่ต้องรอ Backend

- Limitation:
  ข้อมูลยังจัดเก็บอยู่ใน React State
  ข้อมูลไม่ถูกบันทึกลง Database
  เมื่อ Refresh หน้าเว็บ ข้อมูลจะกลับเป็นค่าเริ่มต้น
  ยังไม่ได้เชื่อมต่อ Backend API จริง

- Tags:
  react, useState, props, callback,
  mock-data, crud, order-management,
  validation, status-filter

- RAG ready: true


## LJ-009: Backend Foundation with Node.js and Express

- Week: 9
- Lab: 09
- Topic: Node.js, Express, Backend Server, Health Check API

- Problem:
  โปรเจกต์มี Frontend ที่พัฒนาด้วย React
  แต่ยังไม่มี Backend Server
  สำหรับรับ HTTP Request และส่ง Response

- Evidence:
  สร้างโฟลเดอร์ backend แยกจาก frontend
  เริ่มต้น Node.js Project
  ติดตั้ง Express และ dotenv
  ติดตั้ง Nodemon สำหรับ Development
  กำหนด Environment Variable สำหรับ PORT
  สร้าง Express Server
  สร้าง Health Check API ที่ /health
  ทดสอบ API ผ่าน Browser และ PowerShell
  ตรวจสอบการเชื่อมต่อ Port 3001

- Decision:
  ใช้ Node.js เป็น Runtime สำหรับ Backend
  ใช้ Express สร้าง HTTP Server และ API
  แยก Backend ออกจาก Frontend
  ใช้ dotenv จัดการ Environment Variables
  ใช้ Nodemon ช่วย Restart Server ระหว่างพัฒนา
  ใช้ Health Check API ตรวจสอบสถานะ Server

- Verification:
  ตรวจสอบ Node.js และ npm
  ตรวจสอบการติดตั้ง Dependencies
  ตรวจสอบการเริ่มต้น Backend Server
  ทดสอบ GET /health
  ตรวจสอบ HTTP 200 Response
  ตรวจสอบ JSON Response
  ตรวจสอบ Port 3001 ด้วย Test-NetConnection

- Lesson:
  Node.js ใช้รัน JavaScript ฝั่ง Server
  Express ช่วยสร้าง HTTP Server และ Routes
  API ใช้รับ Request และส่ง Response
  HTTP GET ใช้เรียกข้อมูลจาก Server
  Health Check ใช้ตรวจสอบสถานะการทำงาน
  Environment Variables ช่วยแยกค่าการตั้งค่าออกจาก Source Code

- Limitation:
  ยังไม่ได้เชื่อมต่อ MongoDB
  ยังไม่มี Order API
  ยังไม่ได้บันทึกข้อมูลลง Database
  Frontend ยังใช้ Mock Data
  ยังไม่ได้ทดสอบการเชื่อมต่อ Frontend กับ Backend จริง

- Tags:
  nodejs, express, backend, http, api,
  health-check, environment-variables,
  nodemon, server

- RAG ready: true


## LJ-010: Backend Order CRUD API

- Week: 10
- Lab: 10
- Topic: Express Router, In-memory Data, Order CRUD API

- Problem:
  Backend เดิมมีเพียง Health Check API
  ยังไม่สามารถจัดการข้อมูลคำสั่งซื้อได้

- Evidence:
  สร้าง orders.js
  สร้าง Express Router
  กำหนด In-memory Data สำหรับคำสั่งซื้อ 2 รายการ
  สร้าง GET สำหรับเรียกดูคำสั่งซื้อทั้งหมด
  สร้าง GET สำหรับเรียกดูคำสั่งซื้อตาม ID
  สร้าง POST สำหรับเพิ่มคำสั่งซื้อ
  เพิ่มการตรวจสอบข้อมูลก่อนสร้างคำสั่งซื้อ
  สร้าง PATCH สำหรับแก้ไขสถานะคำสั่งซื้อ
  สร้าง DELETE สำหรับลบคำสั่งซื้อ
  เชื่อมต่อ Router เข้ากับ server.js ผ่าน /api/orders
  ทดสอบการทำงานของ CRUD API ครบทุก Endpoint สำเร็จ

- Decision:
  ใช้ Express Router แยกการจัดการคำสั่งซื้อออกจาก Server
  ใช้ In-memory Data เพื่อทดลอง CRUD ก่อนเลือก Database
  ใช้ randomUUID สร้างรหัสคำสั่งซื้อ
  ตรวจสอบข้อมูลก่อนสร้างคำสั่งซื้อ
  คำนวณ totalPrice จากจำนวนและราคาต่อหน่วย

- Verification:
  ตรวจสอบการเริ่มต้น Backend Server สำเร็จ
  ตรวจสอบ GET /health สำเร็จ
  ทดสอบ GET /api/orders สำเร็จ
  ทดสอบ GET /api/orders/:id สำเร็จ
  ทดสอบ POST /api/orders สำเร็จ
  ทดสอบ PATCH /api/orders/:id สำเร็จ
  ทดสอบ DELETE /api/orders/:id สำเร็จ
  ตรวจสอบการเพิ่ม แก้ไข และลบข้อมูลคำสั่งซื้อได้ตามที่กำหนด

- Lesson:
  Express Router ช่วยแยกเส้นทาง API ตามหน้าที่
  CRUD ใช้จัดการข้อมูลพื้นฐานของระบบ
  Middleware ใช้จัดการ Request ก่อนเข้าสู่ Route
  In-memory Data เหมาะสำหรับทดลอง แต่ไม่สามารถเก็บข้อมูลถาวรได้
  การตรวจสอบข้อมูลช่วยป้องกันข้อมูลที่ไม่ถูกต้อง

- Limitation:
  ยังไม่ได้เชื่อมต่อ Database จริง
  ข้อมูล In-memory จะหายเมื่อ Restart Server
  ยังไม่ได้ทดสอบการเชื่อมต่อกับ Frontend

- Tags:
  backend, express, express-router,
  in-memory, seed-data, crud,
  order-api, validation, rest-api

- RAG ready: true


## LJ-011: Backend Security Review และ Authentication Scope

- Week: 11
- Lab: 11
- Topic: Authentication, Authorization, Input Validation และ Security Habit

- Problem:
  Backend มี API สำหรับจัดการคำสั่งซื้อ
  แต่ยังไม่มีระบบ Authentication และ Authorization
  จึงต้องพิจารณาความจำเป็นในการเพิ่มระบบยืนยันตัวตน
  และตรวจสอบความปลอดภัยของ Backend API

- Evidence:
  ตรวจสอบโครงสร้าง Backend Order CRUD API
  ตรวจสอบการ Validate ข้อมูลคำสั่งซื้อ
  ตรวจสอบการ Validate สถานะคำสั่งซื้อ
  ตรวจสอบการใช้ Demo Data
  ตรวจสอบการจัดเก็บ Environment Variables
  ตรวจสอบการจัดการ Error Response
  ตรวจสอบการกำหนด CORS ตาม Environment

- Decision:
  เลือก Scope B โดยยังไม่เพิ่ม Authentication
  ใช้ Demo Data สำหรับทดสอบระบบ
  ตรวจสอบ Input Validation ใน POST และ PATCH
  ตรวจสอบการจัดการ Error ไม่ให้เปิดเผย Stack Trace
  ตรวจสอบว่าไม่มี Secret ใน Git
  หลีกเลี่ยงการใช้ข้อมูลส่วนบุคคลจริง

- Verification:
  ตรวจสอบว่า .env ไม่ถูกติดตามโดย Git
  ตรวจสอบว่ามี .env.example
  ตรวจสอบว่าไม่มี Password หรือ Token ใน Log
  ตรวจสอบ Error Response
  ตรวจสอบ Input Validation ของ Order API
  ตรวจสอบการกำหนด CORS ตาม Environment
  ตรวจสอบว่า Seed Data ไม่มีข้อมูลจริงของผู้ใช้

- Lesson:
  Authentication ใช้ยืนยันตัวตนของผู้ใช้
  Authorization ใช้กำหนดสิทธิ์ในการเข้าถึงระบบ
  Backend ควรตรวจสอบข้อมูลก่อนดำเนินการ
  Environment Variables ช่วยแยกค่าการตั้งค่าออกจาก Source Code
  การใช้ Demo Data ช่วยลดความเสี่ยงจากการเปิดเผยข้อมูลจริง
  การเลือกใช้ Authentication ควรพิจารณาจากความเสี่ยงและขอบเขตของระบบ

- Limitation:
  ยังไม่มีระบบ Authentication และ Authorization
  ยังไม่มี Protected Route
  ยังต้องตรวจสอบการตั้งค่า CORS และ Error Handling
  ระบบยังใช้ In-memory Data ซึ่งไม่เหมาะสำหรับจัดเก็บข้อมูลถาวร

- Tags:
  backend, security, authentication,
  authorization, input-validation,
  environment-variables, cors,
  error-handling, privacy

- RAG ready: true


## LJ-012: Automation, Smoke Test, Git Pull Request และ CI Concept

- Week: สัปดาห์ที่ 12
- Lab: Lab 12
- Topic: Automation, Smoke Test, Git Branch, Pull Request และ Continuous Integration (CI)

- Problem:
  การตรวจสอบการทำงานของระบบด้วยตนเองทุกครั้งอาจทำให้เกิดขั้นตอนซ้ำ และยากต่อการตรวจสอบเมื่อมีการแก้ไขโค้ด จึงต้องมีวิธีช่วยตรวจสอบการทำงานเบื้องต้นและจัดการการเปลี่ยนแปลงโค้ดอย่างเป็นระบบ

- Evidence:
  - สร้าง Smoke Test เพื่อตรวจสอบการทำงานของ Backend ได้แก่ GET /health, GET /api/orders และการส่งข้อมูล POST ที่ไม่ถูกต้อง
  - ใช้ Feature Branch เพื่อแยกการพัฒนาออกจาก Branch หลัก และ Push การเปลี่ยนแปลงขึ้น GitHub
  - สร้าง Pull Request เพื่อขอรวมการเปลี่ยนแปลงเข้าสู่ main โดยระบุรายละเอียด Summary, Changes และ Testing พร้อมตรวจสอบรายการไฟล์ที่เปลี่ยนแปลงก่อน Merge

- Decision:
  เลือกใช้ Smoke Test เพื่อตรวจสอบการทำงานพื้นฐานของ API และใช้ Git Branch ร่วมกับ Pull Request เพื่อแยกการพัฒนาออกจาก main ทำให้สามารถตรวจสอบการเปลี่ยนแปลงก่อนรวมโค้ดได้

- Verification:
  - ตรวจสอบการทำงานของ Smoke Test ตามกรณีทดสอบที่กำหนด
  - ตรวจสอบรายละเอียด Pull Request, Commits และ Files changed ก่อนดำเนินการ Merge

- Lesson:
  Smoke Test ช่วยตรวจสอบว่าฟังก์ชันสำคัญของระบบยังทำงานได้ในระดับพื้นฐาน ส่วน Pull Request ช่วยให้การเปลี่ยนแปลงโค้ดผ่านการตรวจสอบก่อนรวมเข้ากับ Branch หลัก นอกจากนี้ CI ยังเป็นแนวคิดในการนำกระบวนการตรวจสอบโค้ดมาทำงานโดยอัตโนมัติเมื่อมีการ Push หรือสร้าง Pull Request

- Limitation:
  Smoke Test ตรวจสอบเฉพาะการทำงานพื้นฐานตามกรณีที่กำหนด ไม่ได้ครอบคลุมการทดสอบทุกฟังก์ชันของระบบ และการศึกษา CI Concept ยังไม่ครอบคลุมถึงการติดตั้งและตั้งค่า CI Pipeline ที่ทำงานอัตโนมัติจริง

- Tags:
  Automation, Smoke Test, Git, Branch, Pull Request, CI, Backend, API

- RAG ready: true


## LJ-013: Docker Configuration and Deployment Rehearsal

- Week: สัปดาห์ที่ 13
- Lab: Lab 13
- Topic: Docker, Docker Compose, Deployment Configuration และ Rollback

- Problem:
  โปรเจกต์มี Frontend และ Backend ที่สามารถทำงานแยกกันได้ แต่ยังไม่มีการจัดเตรียม Configuration สำหรับการ Deploy ผ่าน Container อย่างเป็นระบบ จึงต้องเตรียม Dockerfile และ Docker Compose สำหรับกำหนดขั้นตอนการ Build และการเริ่มต้นแต่ละ Service รวมถึงจัดทำเอกสารที่อธิบายการติดตั้ง การตั้งค่า Environment Variables การตรวจสอบระบบ และการย้อนกลับไปใช้เวอร์ชันก่อนหน้า

- Evidence:
  - สร้าง Dockerfile สำหรับ Backend โดยใช้ Node.js และกำหนดขั้นตอนติดตั้ง Dependencies และเริ่มต้น Server
  - สร้าง Dockerfile สำหรับ Frontend โดยกำหนดขั้นตอน Build React Application และเริ่มต้น Vite Preview Server
  - สร้าง `.dockerignore` เพื่อยกเว้นไฟล์ที่ไม่จำเป็น เช่น `node_modules` และ `.env` ออกจาก Build Context
  - สร้าง `docker-compose.yml` เพื่อกำหนด Services สำหรับ Frontend และ Backend
  - กำหนด Port สำหรับ Frontend Preview เป็น `4173` และ Backend เป็น `3001`
  - จัดเตรียม `.env.example` เพื่อแสดงตัวอย่าง Environment Variables ที่จำเป็นต่อการตั้งค่าระบบ
  - สร้าง `DEPLOYMENT.md` เพื่ออธิบาย Requirements, Installation, Environment Variables, Start Application, Port Configuration และ Health Check
  - สร้าง `rollback.md` เพื่ออธิบายแนวทางย้อนกลับไปใช้ Git Commit ก่อนหน้าเมื่อพบปัญหา
  - ตรวจสอบ Backend Health Check ผ่าน `GET /health` และได้รับ HTTP 200 Response
  - ทดสอบ Frontend Production Build ด้วย `npm run build` และ Build สำเร็จ
  - ยังไม่ได้ทดสอบ Docker Image Build และ Container Runtime จริง เนื่องจากไม่ได้ติดตั้ง Docker Runtime บนเครื่องที่ใช้พัฒนา

- Decision:
  - แยก Dockerfile ระหว่าง Frontend และ Backend เพื่อกำหนดขั้นตอนการสร้าง Container Image ของแต่ละส่วน
  - ใช้ Docker Compose เพื่อกำหนดการทำงานของ Frontend และ Backend ภายใน Configuration เดียวกัน
  - ใช้ `.dockerignore` เพื่อยกเว้นไฟล์ที่ไม่จำเป็นออกจาก Build Context
  - ใช้ `.env.example` เพื่อแสดงตัวแปรที่ระบบต้องใช้ โดยไม่เปิดเผยข้อมูลลับ
  - จัดทำ Deployment Documentation และ Rollback Plan เพื่อให้มีขั้นตอนสำหรับการติดตั้ง การตรวจสอบ และการย้อนกลับไปใช้เวอร์ชันก่อนหน้า

- Verification:
  **สิ่งที่ตรวจสอบหรือทดสอบแล้ว**
  - ตรวจสอบโครงสร้างและเนื้อหาของ Dockerfile ทั้งสองส่วน
  - ตรวจสอบ `docker-compose.yml` และการกำหนด Port ของแต่ละ Service
  - ตรวจสอบ `.dockerignore` ว่ามีการยกเว้น `node_modules` และ `.env`
  - ตรวจสอบว่า `.env` ไม่ถูกติดตามโดย Git
  - ทดสอบ Backend Health Check ผ่าน `GET /health` และได้รับ HTTP 200 Response
  - ทดสอบ Frontend Production Build ด้วย `npm run build` และ Build สำเร็จ
  - ตรวจสอบเนื้อหาของ `DEPLOYMENT.md` และ `rollback.md`
  
  **สิ่งที่ยังไม่ได้ทดสอบ**
  - Docker Image Build
  - Container Runtime และการเริ่มต้น Container
  - การทำงานร่วมกันของ Frontend และ Backend ผ่าน Docker Compose

- Lesson:
  - Dockerfile ใช้กำหนดขั้นตอนการสร้าง Container Image
  - Docker Compose ช่วยกำหนดและจัดการหลาย Services ภายในระบบเดียวกัน
  - `.dockerignore` ช่วยยกเว้นไฟล์ที่ไม่จำเป็นออกจาก Build Context
  - Environment Variables ช่วยแยกค่าการตั้งค่าออกจาก Source Code
  - `.env.example` ช่วยให้ผู้พัฒนาทราบว่าระบบต้องใช้ตัวแปรใดบ้าง โดยไม่เปิดเผย Secret
  - Deployment Documentation ช่วยให้การติดตั้งและเริ่มต้นระบบมีขั้นตอนที่ชัดเจน
  - Rollback ช่วยให้สามารถย้อนกลับไปใช้เวอร์ชันก่อนหน้าเมื่อพบปัญหาจากการเปลี่ยนแปลงระบบ
  - การจัดเตรียม Configuration และการตรวจสอบ Source Files ยังไม่ถือเป็นการยืนยันว่า Container สามารถทำงานได้จริง จำเป็นต้องทดสอบ Docker Build และ Runtime เพิ่มเติม

- Limitation:
  - ยังไม่ได้ติดตั้งและทดสอบ Docker Runtime บนเครื่องที่ใช้พัฒนา
  - ยังไม่ได้ทดสอบ Docker Image Build และ Container Run จริง
  - ยังไม่สามารถยืนยันการทำงานร่วมกันของ Frontend และ Backend ผ่าน Docker Compose
  - การตรวจสอบช่องโหว่ของ Base Image ยังพบรายการที่ต้องพิจารณาเพิ่มเติม

- Tags:
  docker, dockerfile, docker-compose, container, deployment, environment-variables, dockerignore, health-check, rollback, security

- RAG ready: true


## LJ-014: Learning Journey Dataset and RAG Readiness

- Week: 14
- Lab: 14
- Topic: Learning Journey Dataset, Reasoning Trace, Prompt Playbook และ RAG Readiness

- Problem:
  ข้อมูลการเรียนรู้และการพัฒนาโปรเจกต์จาก Lab ก่อนหน้ายังกระจายอยู่ในเอกสารหลายส่วน ทำให้การค้นหาปัญหา วิธีแก้ไข หลักฐานการตรวจสอบ และบทเรียนที่ได้รับทำได้ไม่สะดวก จึงต้องรวบรวมข้อมูลให้เป็นรูปแบบที่มีโครงสร้างและสามารถนำไปใช้ค้นคืนความรู้ภายหลังได้

- Evidence:
  - รวบรวมประสบการณ์การพัฒนาโปรเจกต์ตั้งแต่ Lab 01–13 ลงใน `docs/LearningJourneyDataset.md` รวม 13 Entries ตั้งแต่ LJ-001 ถึง LJ-013
  - จัดทำ `docs/ReasoningTrace.md` เพื่อบันทึกหลักฐาน ทางเลือก การตัดสินใจ วิธีตรวจสอบ และข้อจำกัดของแต่ละ Lab
  - จัดทำ `docs/PromptPlaybook.md` โดยรวบรวมตัวอย่าง Bad Prompt และ Improved Prompt จำนวน 5 คู่ พร้อมอธิบายปัญหาและเหตุผลในการปรับปรุง Prompt
  - เพิ่มตัวอย่างกรณีการแก้ไขคำแนะนำจาก AI โดยอ้างอิงจากประวัติการทำงานจริง เพื่อแสดงให้เห็นถึงการตรวจสอบคำแนะนำก่อนนำไปใช้
  - จัดทำ `data/learning-journey.sample.jsonl` โดยแปลงข้อมูล Learning Journey เป็น JSONL จำนวน 13 Records
  - ตรวจสอบไฟล์ JSONL ด้วย PowerShell และ `ConvertFrom-Json` พบว่าข้อมูล JSON ทั้ง 13 บรรทัดมีรูปแบบถูกต้อง

- Decision:
  - ใช้ `LearningJourneyDataset.md` เป็นเอกสารหลักสำหรับรวบรวมประสบการณ์ ปัญหา วิธีแก้ไข และบทเรียนจากแต่ละ Lab
  - ใช้ `ReasoningTrace.md` เพื่อบันทึกกระบวนการคิดและเหตุผลประกอบการตัดสินใจ โดยแยก Evidence, Options, Decision และ Verification ให้ชัดเจน
  - ใช้ `PromptPlaybook.md` เพื่อเปรียบเทียบลักษณะของ Prompt ที่ยังไม่ชัดเจนกับ Prompt ที่ปรับปรุงแล้ว
  - ใช้ JSONL เพื่อจัดเก็บข้อมูลในรูปแบบที่แต่ละบรรทัดเป็น JSON Object แยกจากกันและสามารถนำไปประมวลผลต่อได้
  - พิจารณา RAG readiness โดยตรวจสอบว่าข้อมูลมี Context เพียงพอ ไม่มี Secret หรือข้อมูลส่วนตัวอ่อนไหว มี Verification และมี Lesson ที่สามารถนำกลับมาใช้ได้

- Verification:
  - ตรวจสอบว่ามีไฟล์เอกสารทั้ง 4 รายการตามข้อกำหนดของ Lab 14
  - ตรวจสอบจำนวน Learning Journey Entries ได้ 13 รายการ
  - ตรวจสอบจำนวน Reasoning Trace Entries ได้ 13 รายการ
  - ตรวจสอบ Bad Prompt และ Improved Prompt ได้ 5 คู่
  - ตรวจสอบว่ามีตัวอย่างการแก้ไขคำแนะนำจาก AI อย่างน้อย 1 กรณี
  - ตรวจสอบไฟล์ JSONL ด้วย PowerShell และ `ConvertFrom-Json` พบว่าทั้ง 13 Records สามารถแปลงเป็น JSON Object ได้โดยไม่มีข้อผิดพลาด
  - ยังไม่ได้ทดสอบการนำ Dataset ไปใช้งานกับระบบ RAG จริง

- Lesson:
  - Learning Journey Dataset ช่วยรวบรวมประสบการณ์การเรียนรู้ให้เป็นข้อมูลที่มีโครงสร้างและค้นหาได้สะดวก
  - Reasoning Trace ช่วยให้เห็นเหตุผลเบื้องหลังการเลือกแนวทางแก้ไข ไม่ได้บันทึกเพียงผลลัพธ์สุดท้าย
  - Prompt Playbook ช่วยให้เข้าใจว่าการระบุบริบท ปัญหา และสิ่งที่ต้องการตรวจสอบอย่างชัดเจนช่วยให้ได้คำตอบที่ตรงประเด็นมากขึ้น
  - การตรวจสอบคำแนะนำจาก AI ก่อนนำไปใช้ช่วยลดความเสี่ยงจากคำแนะนำที่ไม่ตรงกับโครงสร้างหรือสถานะจริงของโปรเจกต์
  - JSONL ช่วยจัดเก็บข้อมูลแบบแยก Record ซึ่งสะดวกต่อการนำไปประมวลผลด้วยโปรแกรม
  - RAG readiness เป็นการประเมินความพร้อมของข้อมูลสำหรับการนำไปใช้ค้นคืนความรู้ ไม่ได้หมายความว่าได้สร้างหรือทดสอบระบบ RAG แล้ว

- Limitation:
  - Dataset ครอบคลุมประสบการณ์ที่บันทึกไว้ใน Lab 01–13 เท่านั้น
  - ตัวอย่าง Bad Prompt และ Improved Prompt บางส่วนเป็นตัวอย่างที่เรียบเรียงขึ้นเพื่อแสดงแนวทางการเขียน Prompt ไม่ใช่ข้อความสนทนาจริงทั้งหมด
  - การตรวจสอบ JSONL ยืนยันเฉพาะความถูกต้องของรูปแบบ JSON แต่ไม่ได้ยืนยันความถูกต้องของเนื้อหาทุก Field
  - ยังไม่ได้เชื่อมต่อ Dataset กับระบบ RAG หรือทดสอบการค้นคืนข้อมูลจริง

- Tags:
  learning-journey, reasoning-trace, prompt-playbook, dataset, jsonl, rag, rag-readiness, verification, documentation

- RAG ready: true


## LJ-015: Performance, Resource Use, Sustainability และ Final Polish

- Week: 15
- Topic: Performance, resource use, sustainability, responsive design และ final polish

- Problem: หลังจากพัฒนาฟังก์ชันหลักของ Campus Coffee Queue แล้ว ยังต้องตรวจสอบความเรียบร้อยของแอปในด้านการแสดงผล การใช้ทรัพยากร และประสบการณ์การใช้งาน ก่อนเตรียม Final Demo

- Evidence:
  - ตรวจสอบหน้าเมนูเครื่องดื่มและหน้าแสดงรายการคำสั่งซื้อ
  - ปรับปรุงการแสดงภาพเครื่องดื่มและการจัดวาง Drink Cards
  - ปรับตำแหน่งปุ่มเลือกเครื่องดื่มให้มีแนวเดียวกัน
  - ปรับปรุงตัวเลือกเครื่องดื่มในแบบฟอร์มให้แสดงเฉพาะชื่อเมนู ไม่แสดงราคาใน Dropdown
  - เพิ่มไอคอนเว็บไซต์บริเวณส่วน Header โดยใช้ favicon ของโปรเจกต์
  - ตรวจสอบความเรียบร้อยของหน้าเว็บและปรับรูปแบบตามผลที่แสดงจริง

- Decision:
  - ปรับปรุงหน้าตาและองค์ประกอบของหน้าเว็บโดยพยายามรักษาโครงสร้าง Component เดิม
  - ใช้ข้อมูลเมนูเครื่องดื่มที่กำหนดไว้ในโปรเจกต์เพื่อแสดงผลบนหน้าเมนูและแบบฟอร์มสั่งซื้อ
  - ให้ความสำคัญกับการจัดวางที่สม่ำเสมอและการใช้งานที่เข้าใจง่าย
  - ตรวจสอบและแก้ไขรายละเอียดที่ยังไม่ตรงกับความต้องการก่อนเตรียม Final Demo

- Verification:
  - ตรวจสอบการแสดงผลหน้าเมนูและรายการคำสั่งซื้อผ่าน Browser
  - ตรวจสอบว่าปุ่มเลือกเครื่องดื่มและองค์ประกอบต่าง ๆ แสดงผลตามที่ปรับปรุง
  - ตรวจสอบการแสดงผลของภาพและไอคอนเว็บไซต์
  - ยังไม่มีข้อมูลผลการวัดขนาด payload, เวลาโหลดหน้าเว็บ หรือปริมาณทรัพยากรที่ใช้ จึงไม่สรุปว่าประสิทธิภาพได้รับการปรับปรุงเชิงตัวเลข

- Lesson: การทำ Final Polish ไม่ได้มีเพียงการปรับหน้าตาให้สวยงาม แต่ต้องตรวจสอบความสม่ำเสมอของ UI ความถูกต้องของข้อมูล การใช้งานบนอุปกรณ์ที่แตกต่างกัน และการใช้ทรัพยากรอย่างเหมาะสมด้วย

- Limitations:
  - ยังไม่มีผลการวัด Performance เชิงตัวเลขเพื่อเปรียบเทียบก่อนและหลังปรับปรุง
  - ยังต้องตรวจสอบขนาดของภาพและ assets รวมถึงการเรียก API ซ้ำ
  - การตรวจสอบ Responsive และ Accessibility ควรมีหลักฐานการทดสอบเพิ่มเติม

- Tags: performance, resource-use, sustainability, final-polish, responsive, accessibility, ui

- RAG ready: true