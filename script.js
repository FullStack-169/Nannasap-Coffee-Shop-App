const form = document.querySelector("#order-form");
const errorBox = document.querySelector("#form-error");
const orderList = document.querySelector("#order-list");

const orders = [];

function renderOrders() {

  // ล้างรายการเดิมก่อนแสดงใหม่
  orderList.innerHTML = "";

  for (const order of orders) {

    const item = document.createElement("article");

    item.className = "menu-card";

    // ชื่อลูกค้า
    const customer = document.createElement("h3");

    customer.innerHTML = `
      <strong>ชื่อ:</strong>
      ${order.customerName}
    `;

    // เมนู
    const menu = document.createElement("p");

    menu.innerHTML = `
      <strong>เมนู:</strong>
      ${order.menuItem}
    `;

    // จำนวน
    const quantity = document.createElement("p");

    quantity.innerHTML = `
      <strong>จำนวน:</strong>
      ${order.quantity} แก้ว
    `;

    // หมายเหตุ
    const comment = document.createElement("p");

    comment.innerHTML = `
      <strong>หมายเหตุ:</strong>
      ${order.comment || "ไม่มี"}
    `;

    item.appendChild(customer);

    item.appendChild(menu);

    item.appendChild(quantity);

    item.appendChild(comment);

    orderList.appendChild(item);
  }
}

form.addEventListener("submit", (event) => {

  event.preventDefault();

  const formData = new FormData(form);

  const customerName =
    String(formData.get("customerName") || "").trim();

  const menuItem =
    String(formData.get("menuItem") || "").trim();

  const quantity =
    Number(formData.get("quantity"));

  const comment =
    String(formData.get("comment") || "").trim();

  // ตรวจสอบชื่อลูกค้า
  if (customerName.length < 2) {

    errorBox.textContent =
      "กรุณากรอกชื่อลูกค้าอย่างน้อย 2 ตัวอักษร";

    return;
  }

  // ตรวจสอบเมนู
  if (menuItem.length < 2) {

    errorBox.textContent =
      "กรุณากรอกชื่อเมนู";

    return;
  }

  // ตรวจสอบจำนวน
  if (quantity < 1 || Number.isNaN(quantity)) {

    errorBox.textContent =
      "กรุณาระบุจำนวนอย่างน้อย 1 แก้ว";

    return;
  }

  // เก็บข้อมูล Order
  orders.push({

    id: crypto.randomUUID(),

    customerName,

    menuItem,

    quantity,

    comment,

    createdAt: new Date().toISOString(),

  });

  errorBox.textContent = "";

  form.reset();

  renderOrders();

});