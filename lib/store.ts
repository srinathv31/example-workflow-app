import { Order } from "@/workflow/order/types";

// map to store ids
const orderMap = new Map<string, Order>();

export function getOrder(id: string): Order | undefined {
  return orderMap.get(id);
}

export function setOrder(id: string, order: Order) {
  orderMap.set(id, order);
}

export function deleteOrder(id: string) {
  orderMap.delete(id);
}

export function getOrderMap() {
  return orderMap;
}
