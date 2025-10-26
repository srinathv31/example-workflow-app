import { createOrder, deliverOrder, processOrder, shipOrder } from "./steps";

export async function handleOrder(correlationId: string) {
  "use workflow";

  const order = await createOrder(correlationId);
  const processedOrder = await processOrder(order);
  const shippedOrder = await shipOrder(processedOrder);
  const deliveredOrder = await deliverOrder(shippedOrder);

  return {
    order,
    processedOrder,
    shippedOrder,
    deliveredOrder,
  };
}
