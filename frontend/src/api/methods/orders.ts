import type { OrderData } from "../../../types.gen";
import { client } from "../client";

export async function getOrders(): Promise<OrderData[]> {
  return client.get("/orders").then((resp) => resp.data)
}
