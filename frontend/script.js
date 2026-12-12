
// =================================
// 1. Select HTML Elements
// =================================

const form = document.querySelector("#order-form");

const errorBox = document.querySelector("#form-error");

const orderList = document.querySelector("#order-list");

// =================================
// 2. Store Orders
// =================================

const orders = [];

// =================================
// 3. Render Orders
// =================================

function renderOrders() {

    // ล้างรายการเดิมก่อน
    orderList.replaceChildren();

    // วนอ่านข้อมูลใน Array
    for (const order of orders) {

        // สร้างรายการใหม่
        const item = document.createElement("li");

        // กำหนดข้อความที่ต้องการแสดง
        item.textContent =
            `${order.customerName} - ${order.drinkName} - ${order.quantity} แก้ว`;

        // เพิ่มรายการลงใน HTML
        orderList.appendChild(item);
    }
}

// =================================
// 4. Handle Form Submission
// =================================

form.addEventListener("submit", (event) => {

    // หยุดการ Reload หน้าเว็บ
    event.preventDefault();

    // อ่านข้อมูลจาก Form
    const formData = new FormData(form);

    const customerName =
        String(formData.get("customerName") || "").trim();

    const drinkId =
        String(formData.get("drinkId") || "");

    const quantity =
        Number(formData.get("quantity"));

    const sweetness =
        String(formData.get("sweetness") || "50");

    const note =
        String(formData.get("note") || "").trim();

    // อ่านชื่อเครื่องดื่มจากตัวเลือก
    const drinkSelect = form.querySelector("#drink");

    const drinkName =
        drinkSelect.selectedOptions[0]?.textContent || "";

    // ตรวจสอบชื่อผู้สั่ง
    if (customerName.length === 0) {
        errorBox.textContent = "กรุณากรอกชื่อผู้สั่ง";
        return;
    }

    // ตรวจสอบเครื่องดื่ม
    if (drinkId === "") {
        errorBox.textContent = "กรุณาเลือกเครื่องดื่ม";
        return;
    }

    // ตรวจสอบจำนวนแก้ว
    if (!Number.isInteger(quantity) || quantity < 1) {
        errorBox.textContent = "กรุณาระบุจำนวนแก้วเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป";
        return;
    }

    // เพิ่มคำสั่งซื้อลงใน Array
    orders.push({
        id: crypto.randomUUID(),
        customerName,
        drinkId,
        drinkName,
        quantity,
        sweetness,
        note
    });

    // ล้างข้อความ Error
    errorBox.textContent = "";

    // ล้างข้อมูลใน Form
    form.reset();

    // แสดงรายการคำสั่งซื้อ
    renderOrders();

});
