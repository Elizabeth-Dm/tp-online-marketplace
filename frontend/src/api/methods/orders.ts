import type { OrderData } from "../../../types.gen";
import { orders } from "../../data/orders";
import { fakeAxiosResponse } from "../fakeAxiosResponse";

export async function getOrders(): Promise<OrderData[]> {
  return fakeAxiosResponse(orders);
}