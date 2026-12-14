
import express from "express";
import { randomUUID } from "node:crypto";

const router = express.Router();

// Temporary in-memory data
let orders = [
  {
    id: "ORD-001",
    customerName: "Customer A",
    items: [
      {
        drinkName: "Iced Latte",
        quantity: 2,
        price: 55,
      },
    ],
    totalPrice: 110,
    status: "Pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "ORD-002",
    customerName: "Customer B",
    items: [
      {
        drinkName: "Americano",
        quantity: 1,
        price: 50,
      },
    ],
    totalPrice: 50,
    status: "Preparing",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// GET /api/orders
// Get all orders
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    count: orders.length,
    data: orders,
  });
});

// GET /api/orders/:id
// Get one order by ID
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const order = orders.find((item) => item.id === id);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  res.status(200).json({
    success: true,
    data: order,
  });
});

// POST /api/orders
// Create a new order
router.post("/", (req, res) => {
  const { customerName, items } = req.body;

  if (
    typeof customerName !== "string" ||
    customerName.trim() === ""
  ) {
    return res.status(400).json({
      success: false,
      message: "Customer name is required",
    });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: "At least one item is required",
    });
  }

  const validItems = items.every((item) => {
    return (
      typeof item.drinkName === "string" &&
      item.drinkName.trim() !== "" &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      typeof item.price === "number" &&
      Number.isFinite(item.price) &&
      item.price >= 0
    );
  });

  if (!validItems) {
    return res.status(400).json({
      success: false,
      message: "Invalid order items",
    });
  }

  const totalPrice = items.reduce((total, item) => {
    return total + item.quantity * item.price;
  }, 0);

  const now = new Date().toISOString();

  const newOrder = {
    id: randomUUID(),
    customerName: customerName.trim(),
    items,
    totalPrice,
    status: "Pending",
    createdAt: now,
    updatedAt: now,
  };

  orders.push(newOrder);

  res.status(201).json({
    success: true,
    message: "Order created successfully",
    data: newOrder,
  });
});

// PATCH /api/orders/:id
// Update order status
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const order = orders.find((item) => item.id === id);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  const allowedStatuses = [
    "Pending",
    "Preparing",
    "Ready",
    "Completed",
    "Cancelled",
  ];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid order status",
    });
  }

  order.status = status;
  order.updatedAt = new Date().toISOString();

  res.status(200).json({
    success: true,
    message: "Order updated successfully",
    data: order,
  });
});

// DELETE /api/orders/:id
// Delete an order
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const orderIndex = orders.findIndex(
    (item) => item.id === id
  );

  if (orderIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  const deletedOrder = orders.splice(orderIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: "Order deleted successfully",
    data: deletedOrder,
  });
});

export default router;
