import type { OrderData } from "../../../types.gen";
import { orders } from "../../data/orders";

export async function getOrders(): Promise<OrderData[]> {
  return orders;
}