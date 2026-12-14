
const BASE_URL = "http://localhost:3001";

async function checkHealth() {
  const response = await fetch(`${BASE_URL}/health`);

  if (!response.ok) {
    throw new Error("Health Check failed");
  }

  const data = await response.json();

  if (data.status !== "ok") {
    throw new Error("Invalid Health Check response");
  }

  console.log("PASS: GET /health");
}

async function checkOrders() {
  const response = await fetch(`${BASE_URL}/api/orders`);

  if (!response.ok) {
    throw new Error("Get Orders failed");
  }

  const result = await response.json();

  if (!Array.isArray(result.data)) {
    throw new Error("Orders data must be an array");
  }

  if (result.count !== result.data.length) {
    throw new Error("Orders count does not match data length");
  }

  console.log("PASS: GET /api/orders");
}

async function checkInvalidOrder() {
  const response = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      customerName: "",
      items: [],
    }),
  });

  if (response.status !== 400) {
    throw new Error(
      `Expected 400 but received ${response.status}`
    );
  }

  console.log("PASS: Invalid POST /api/orders");
}

async function runSmokeTest() {
  try {
    await checkHealth();
    await checkOrders();
    await checkInvalidOrder();

    console.log("All smoke tests passed");
  } catch (error) {
    console.error("Smoke test failed:", error.message);
    process.exitCode = 1;
  }
}

runSmokeTest();
