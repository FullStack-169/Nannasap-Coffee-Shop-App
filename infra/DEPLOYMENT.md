
# Deployment Rehearsal — Campus Coffee Shop App

## 1. Project Overview

Campus Coffee Shop App เป็นเว็บแอปพลิเคชันสำหรับจัดการรายการคำสั่งซื้อของร้านกาแฟ โดยแบ่งการทำงานออกเป็น 2 ส่วน ได้แก่

- **Frontend:** React, TypeScript และ Vite
- **Backend:** Node.js และ Express

## 2. Requirements

- Node.js
- npm
- Docker Engine และ Docker Compose (สำหรับการทำงานผ่าน Container)

## 3. Installation

### 3.1 Clone Repository

```bash
git clone &lt;repository-url&gt;
cd Nannasap-Coffee-Shop-App
```

### 3.2 Install Backend Dependencies

```bash
cd backend
npm ci
```

### 3.3 Install Frontend Dependencies

```bash
cd ../frontend
npm ci
```

## 4. Environment Variables

### Backend

สร้างไฟล์ `backend/.env` จาก `backend/.env.example`

```env
PORT=3001
```

### Frontend

สร้างไฟล์ `frontend/.env` จาก `frontend/.env.example`

```env
VITE_API_BASE_URL=http://localhost:3001
```

ตัวแปร `VITE_API_BASE_URL` ใช้กำหนด URL สำหรับเชื่อมต่อ Backend API

คำสั่งสร้างไฟล์ตัวอย่าง:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

## 5. Start Application

### 5.1 Start Backend

```bash
cd backend
npm start
```

Backend ทำงานที่ Port `3001`

### 5.2 Start Frontend

เปิด Terminal อีกหน้าต่างหนึ่ง

```bash
cd frontend
npm run dev
```

Frontend ใช้ Vite Development Server โดยพอร์ตเริ่มต้นคือ `5173` หากไม่มีการกำหนดค่าอื่น

## 6. Port Configuration

| Service | Port | Purpose |
|---|---:|---|
| Frontend Development | 5173 | React + Vite |
| Frontend Preview | 4173 | Production Build Preview |
| Backend | 3001 | Express API |

## 7. Health Check

ตรวจสอบสถานะ Backend ผ่าน Endpoint:

```http
GET http://localhost:3001/health
```

ผลลัพธ์ที่คาดหวัง:

```json
{
  "status": "ok",
  "service": "campus-coffee-queue-api"
}
```

## 8. Docker Deployment Configuration

ไฟล์ที่เกี่ยวข้อง:

- `backend/Dockerfile`
- `frontend/Dockerfile`
- `infra/docker-compose.yml`

คำสั่งสำหรับ Build และ Start Services:

```bash
docker compose -f infra/docker-compose.yml up --build
```

คำสั่งสำหรับหยุด Services:

```bash
docker compose -f infra/docker-compose.yml down
```

หมายเหตุ: คำสั่ง Docker เหล่านี้เป็นขั้นตอนที่จัดเตรียมไว้ ยังไม่ได้ทดสอบการ Build หรือ Run Container จริง

## 9. Rollback

หากพบปัญหาหลังเปลี่ยนแปลงเวอร์ชัน สามารถย้อนกลับไปยัง Git Commit ก่อนหน้าที่ระบบทำงานได้ โดยตรวจสอบ Commit History และเลือกเวอร์ชันที่ต้องการกลับไปใช้งาน

รายละเอียดเพิ่มเติมอยู่ใน `rollback.md`
