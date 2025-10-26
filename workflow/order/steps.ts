import { Order } from "./types";

// step 1: create order
export async function createOrder(correlationId: string): Promise<Order> {
  "use step";

  // mock network request
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    correlationId,
    status: "pending",
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

// step 2: process order
export async function processOrder(order: Order): Promise<Order> {
  "use step";

  // mock network request
  await new Promise((resolve) => setTimeout(resolve, 10000));

  if (Math.random() < 0.3) {
    // By default, steps will be retried for unhandled errors
    throw new Error("Failed to process order");
  }

  return {
    ...order,
    status: "processing",
    updatedAt: new Date(),
  };
}

// step 3: ship order
export async function shipOrder(order: Order): Promise<Order> {
  "use step";

  // mock network request
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (Math.random() < 0.3) {
    // By default, steps will be retried for unhandled errors
    throw new Error("Failed to ship order");
  }

  return {
    ...order,
    status: "shipped",
    shippedAt: new Date(),
    updatedAt: new Date(),
  };
}

// step 4: deliver order
export async function deliverOrder(order: Order): Promise<Order> {
  "use step";

  // mock network request
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (Math.random() < 0.3) {
    // By default, steps will be retried for unhandled errors
    throw new Error("Failed to deliver order");
  }

  // call complete endpoint
  await fetch("http://localhost:8080/api/process/complete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      correlationId: order.correlationId,
      status: "ok",
      data: { delivered: true },
    }),
  });

  return {
    ...order,
    status: "delivered",
    deliveredAt: new Date(),
    updatedAt: new Date(),
  };
}
