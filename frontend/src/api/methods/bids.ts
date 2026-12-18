import type { AxiosResponse } from "axios";
import type { PlaceBidRequest, ProductBid } from "../../../types.gen";
import { initialProductBids } from "../../data/bids";
import { fakeAxiosResponse } from "../helpers";

// Копируем начальные данные в память API.
// Исходный файл с фиктивными данными не изменяется.
const bidsByProduct = new Map<number, ProductBid[]>(
  Object.entries(initialProductBids).map(([productId, bids]) => [
    Number(productId),
    [...bids],
  ]),
);

const getUserData = (userId: number) => {
  const users: Record<number, { firstName: string; lastName: string }> = {
    1: { firstName: "Shop", lastName: "IP Andreev" },
    2: { firstName: "Ivan", lastName: "Ivanov" },
    3: { firstName: "Новый", lastName: "Продавец" },
    4: { firstName: "Новый", lastName: "Покупатель" },
  };

  return users[userId] ?? {
    firstName: "Пользователь",
    lastName: "",
  };
};

export async function makeBidToProduct(
  product_id: number,
  data: PlaceBidRequest,
): Promise<AxiosResponse<null>> {
  const productBids = bidsByProduct.get(product_id) ?? [];

  const user = getUserData(data.userId);

  const newBid: ProductBid = {
    amount: data.amount,
    userId: data.userId,
    userFirstName: user.firstName,
    userLastName: user.lastName,
  };

  bidsByProduct.set(product_id, [newBid, ...productBids]);

  return fakeAxiosResponse(null);
}

export async function getProductBids(
  product_id: number,
): Promise<AxiosResponse<ProductBid[]>> {
  const productBids = bidsByProduct.get(product_id) ?? [];

  return fakeAxiosResponse([...productBids]);
}