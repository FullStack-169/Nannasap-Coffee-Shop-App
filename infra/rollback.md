
# Rollback Plan — Campus Coffee Shop App

## 1. Purpose

เอกสารนี้จัดทำขึ้นเพื่อกำหนดแนวทางการย้อนกลับไปใช้เวอร์ชันก่อนหน้า เมื่อพบปัญหาหลังจากมีการเปลี่ยนแปลงหรือปรับปรุงระบบ

## 2. Rollback Conditions

พิจารณาดำเนินการ Rollback เมื่อพบปัญหา เช่น

- Frontend ไม่สามารถเปิดใช้งานได้
- Backend ไม่สามารถเริ่มต้นหรือให้บริการ API ได้
- Health Check ไม่ผ่าน
- Frontend ไม่สามารถเชื่อมต่อกับ Backend ได้
- ระบบมีข้อผิดพลาดที่กระทบต่อการใช้งานหลัก

## 3. Rollback Procedure

### Step 1: Identify the Problem

ตรวจสอบข้อผิดพลาดจากระบบและระบุเวอร์ชันที่มีปัญหา

### Step 2: Stop Current Services

หากใช้งานผ่าน Docker Compose ให้หยุด Services ด้วยคำสั่ง

```bash
docker compose -f infra/docker-compose.yml down
```

### Step 3: Select Previous Version

ตรวจสอบ Git Commit History เพื่อเลือก Commit ก่อนหน้าที่ระบบยังทำงานได้

```bash
git log --oneline
```

### Step 4: Restore Previous Version

เลือกวิธีย้อนกลับตามลักษณะการใช้งาน

**วิธีที่ 1: Git Revert**

สร้าง Commit ใหม่เพื่อย้อนการเปลี่ยนแปลงจาก Commit ที่มีปัญหา

```bash
git revert COMMIT_ID
```

**วิธีที่ 2: Git Checkout**

ใช้ตรวจสอบหรือทดลองกลับไปยัง Commit ก่อนหน้า

```bash
git checkout COMMIT_ID
```

หมายเหตุ: ให้แทน `COMMIT_ID` ด้วย Commit ID จริง โดยไม่ต้องใส่เครื่องหมาย `<` และ `>`

### Step 5: Rebuild and Restart

หากใช้งาน Docker Compose ให้ Build และเริ่ม Services ใหม่

```bash
docker compose -f infra/docker-compose.yml up --build
```

### Step 6: Verify System

ตรวจสอบการทำงานของระบบอีกครั้ง ได้แก่

- Frontend สามารถเปิดใช้งานได้
- Backend สามารถให้บริการได้
- Health Check ตอบกลับตามที่คาดหวัง
- API สามารถรับส่งข้อมูลได้ตามปกติ

## 4. Important Notes

- ควรตรวจสอบ Git Commit ก่อนดำเนินการ Rollback
- ไม่ควรลบข้อมูลหรือไฟล์ Environment โดยไม่จำเป็น
- ควรเก็บข้อมูลข้อผิดพลาดไว้เพื่อใช้วิเคราะห์สาเหตุ
- การ Rollback โค้ดไม่ได้รับประกันว่าจะย้อนกลับข้อมูลที่ถูกเปลี่ยนแปลงไปแล้ว

## 5. Current Project Limitation

โครงการนี้จัดเตรียม Dockerfile และ Docker Compose Configuration ไว้แล้ว แต่ยังไม่ได้ทดสอบการทำงานผ่าน Docker Runtime จริง เนื่องจากข้อจำกัดด้านทรัพยากรของเครื่องที่ใช้พัฒนา
