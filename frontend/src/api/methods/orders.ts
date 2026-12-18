import type { AxiosResponse } from "axios";
import type { CreateOrderRequest, OrderData } from "../../../types.gen";
import { orders } from "../../data/orders";
import { fakeAxiosResponse } from "../helpers";

export async function getOrders(): Promise<AxiosResponse<OrderData[]>> {
  return fakeAxiosResponse(orders)
}

export async function makeOrder(_data: CreateOrderRequest): Promise<AxiosResponse<null>> {
  return fakeAxiosResponse(null)
}