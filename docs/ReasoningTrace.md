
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
```

---

# ส่วนที่ 10 — Evidence Checklist

## 19. ตรวจสอบความพร้อมก่อนจบ Lab 07

รายการตรวจสอบต่อไปนี้อิงจาก Evidence Checklist ของ Lab 07 ในเอกสารรายวิชา โดยปรับ Resource จาก Book/Reading Note เป็น Drink/Order ให้ตรงกับ Campus Coffee Queue

{@body const checks=["สร้าง Controlled Form สำเร็จ","ใช้ useState จัดการข้อมูลใน Form","มี Frontend Validation","แสดงข้อความ Error เมื่อข้อมูลไม่ถูกต้อง","สร้าง src/services/orderApi.ts","แยก API Logic ออกจาก Component","มี CRUD Service Functions ครบ","มี .env.example","ไม่มี Secret ใน VITE_ Environment Variables","มี OrderList ที่โหลดข้อมูลผ่าน Service Layer","มี useEffect สำหรับโหลดข้อมูล","มี AbortController และ Cleanup","มี Loading State","มี Success State","มี Empty State","มี Error State","จัดการข้อมูล Form หลัง API Success/Error ถูกต้อง","บันทึก API Contract และ Reasoning Trace"]}
{@body const [completed,setCompleted]=DIL.useState([])}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Lab 07 Progress**
    <title size="2xl" color={completed.length===checks.length?"success":"default"} tabularNums>{completed.length}/{checks.length}</title>
  </row>
  <box height="8px" background="surface-tertiary" radius="full" clip>
    <box height="8px" background="#16A34A" radius="full" width={`${completed.length/checks.length*100}%`}/>
  </box>
  {#each checks as item,i}
    <checkbox key={i} checked={completed.includes(i)} onChange={v=>setCompleted(old=>v?[...old,i]:old.filter(x=>x!==i))}>{item}</checkbox>
  {/each}
  {#if completed.length===checks.length}
    <badge color="success">Checklist ครบแล้ว</badge>
  {/if}
</box>

หมายเหตุ: การทดสอบ CRUD จริงและ Network Evidence ของ HTTP 201, 200, 204 จะต้องทำเมื่อ Backend พร้อมใช้งาน ไม่ควรติ๊กว่าทดสอบผ่านก่อนมีหลักฐานจริง

## 20. Git Commit

เมื่อบันทึกงานเรียบร้อยแล้ว ให้กลับไปที่ Root ของ Repository

```powershell
git status --short
```

ตรวจว่าไม่มี `.env` ถูก Track จากนั้น

```powershell
git add .
git commit -m "Add React order form and API service layer"
git push
```

---

# ส่วนที่ 11 — Oral Defense

## 21. คำถามที่ควรตอบได้

ลองตอบด้วยตัวเองก่อนเปิดดูคำตอบ

{@body const qs=[{q:"Controlled Form คืออะไร?",a:"Form ที่ React State เป็นตัวควบคุมค่าของ Input ผ่าน value และ onChange"},{q:"useState กับ useEffect ต่างกันอย่างไร?",a:"useState ใช้จัดการ State ส่วน useEffect ใช้จัดการ Side Effect เช่น การเรียก API และเชื่อมต่อระบบภายนอก"},{q:"ทำไมต้องใช้ Validation?",a:"เพื่อตรวจสอบว่าข้อมูลที่ผู้ใช้กรอกครบและตรงตามเงื่อนไขก่อนดำเนินการต่อ"},{q:"API Service Layer มีประโยชน์อย่างไร?",a:"ช่วยแยกการเรียก API ออกจาก UI Component ลดการเขียนโค้ดซ้ำและทำให้ดูแลระบบง่ายขึ้น"},{q:"ทำไมไม่ควร Hard-code API URL ใน Component?",a:"เพราะเมื่อเปลี่ยน Backend URL ต้องแก้หลายไฟล์ การใช้ Environment Variable ช่วยให้จัดการ URL ได้จากจุดเดียว"},{q:"AbortController ใช้ทำอะไร?",a:"ใช้ยกเลิก Fetch Request ที่ไม่จำเป็น เช่น เมื่อ Component ถูกถอดออกจากหน้าเว็บ"},{q:"Empty State กับ Error State ต่างกันอย่างไร?",a:"Empty คือ Request สำเร็จแต่ไม่มีข้อมูล ส่วน Error คือ Request หรือการประมวลผลไม่สำเร็จ"},{q:"ทำไมต้องเก็บข้อมูล Form ไว้เมื่อ API Error?",a:"เพื่อไม่ให้ผู้ใช้สูญเสียข้อมูลที่กรอกไปแล้วและสามารถลองส่งใหม่ได้"},{q:"ทำไม DELETE 204 ต้องจัดการแยก?",a:"เพราะ HTTP 204 ไม่มี Response Body จึงไม่ควรพยายาม Parse JSON"},{q:"Frontend Validation เพียงพอสำหรับระบบจริงหรือไม่?",a:"ไม่เพียงพอ ต้องตรวจสอบข้อมูลซ้ำที่ Backend เพราะผู้ใช้สามารถส่ง Request โดยไม่ผ่าน Frontend ได้"},{q:"React StrictMode ทำไมจึงอาจทำให้เห็น Effect ทำงานมากกว่าหนึ่งรอบ?",a:"ใน Development Mode React ใช้ Setup และ Cleanup เพิ่มเพื่อช่วยค้นหาปัญหาใน Effect"}]}
{@body const [opened,setOpened]=DIL.useState([])}
<box border radius="lg" padding={3} gap={2}>
  {#each qs as q,i}
    <pressable radius="md" padding={2} background="surface-secondary" onClick={()=>setOpened(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i])}>
      <row align="center">
        <box flex="1">
          **{i+1}. {q.q}**
        </box>
        <icon name={opened.includes(i)?"chevron-up":"chevron-down"}/>
      </row>
      {#if opened.includes(i)}
        <divider color="subtle"/>
        <text color="success" weight="semibold" size="xs">แนวคำตอบ</text>
        {q.a}
      {/if}
    </pressable>
  {/each}
</box>

---

# 22. สรุปความรู้ที่ได้จาก Lab 07

| Lab 06 | Lab 07 |
|---|---|
| React Component | Controlled Form |
| Props | Form State |
| useState เบื้องต้น | useState สำหรับ Form |
| Mock Data | API Service Layer |
| Array.map() | โหลดข้อมูลจาก API |
| Category Filter | CRUD Service |
| UI พื้นฐาน | Loading / Error / Empty |
| - | useEffect และ Cleanup |

สิ่งที่อยากให้คุณจำให้ได้คือ

1. **Controlled Form:** React ควบคุมข้อมูลใน Input ผ่าน State
2. **Validation:** ตรวจสอบข้อมูลก่อนส่ง
3. **Service Layer:** แยกการติดต่อ API ออกจาก Component
4. **useEffect:** ใช้จัดการ Side Effect เช่น โหลดข้อมูลจาก API
5. **Cleanup:** จัดการงานที่ไม่จำเป็นเมื่อ Effect สิ้นสุดหรือทำงานใหม่

## เอกสารอ้างอิง

- `Lab 1-16.md` — Lab 07: React form, effects และ API service layer <FileCite ref_id="turn37file1"/>
- `combined_01-course-book-web-foundation.md` — เนื้อหา Lab 01–06 และแนวทางเชื่อมต่อ <FileCite ref_id="turn37file3"/>
- React Documentation: <Link url="https://react.dev/learn/reacting-to-input-with-state" title="React: Reacting to Input with State"/>
- React Documentation: <Link url="https://react.dev/reference/react/useEffect" title="React: useEffect"/>
- MDN: <Link url="https://developer.mozilla.org/en-US/docs/Web/API/AbortController" title="AbortController"/>

---

## 23. งานที่อยากให้คุณทำตอนนี้

ผมแนะนำให้แบ่งการปฏิบัติเป็น 3 ช่วง เพื่อไม่ให้เนื้อหามากเกินไป

<box border radius="lg" padding={3} gap={3}>
  <box gap={1}>
    <badge color="success">ช่วงที่ 1</badge>
    **Controlled Form และ Validation**

    - สร้าง Type Order
    - ปรับ OrderForm
    - ทดลองกรอกข้อมูล
    - ทดสอบ Validation
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <badge color="info">ช่วงที่ 2</badge>
    **API Service Layer**

    - สร้าง services/orderApi.ts
    - สร้าง CRUD Functions
    - กำหนด .env.example
    - ตรวจสอบ TypeScript
  </box>
  <divider color="subtle"/>
  <box gap={1}>
    <badge color="discovery">ช่วงที่ 3</badge>
    **Effects และ Integration**

    - สร้าง OrderList
    - เรียนรู้ useEffect
    - เพิ่ม Cleanup
    - เตรียมการเชื่อม Backend
  </box>
</box>

**เริ่มจากช่วงที่ 1 ก่อน** เมื่อทำเสร็จแล้วส่งโค้ด `OrderForm.tsx` และ `order.ts` มาให้ฉันตรวจสอบ ฉันจะช่วยตรวจทั้ง Syntax, TypeScript, การทำงานของ State และ Validation ก่อนให้ไปช่วงที่ 2

เป้าหมายของเราคือให้คุณสามารถอธิบายโค้ดที่เขียนได้ด้วยตัวเอง และนำความรู้ไปต่อยอดสร้างระบบสั่งเครื่องดื่มของ Campus Coffee Queue ได้จริง ไม่ใช่เพียงทำตามตัวอย่างให้ผ่าน Lab เท่านั้น

<MemoryCite />