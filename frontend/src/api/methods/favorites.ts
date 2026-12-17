import type { ProductData } from "../../../types.gen";
import { favorites } from "../../data/favorites";
import { fakeAxiosResponse } from "../fakeAxiosResponse";

export async function getFavorites(): Promise<ProductData[]> {
  return fakeAxiosResponse(favorites);
}