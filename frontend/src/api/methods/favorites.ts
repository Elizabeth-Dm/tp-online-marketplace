import type { ProductData } from "../../../types.gen";
import type { AxiosResponse } from "axios";
import { favorites } from "../../data/favorites";
import { fakeAxiosResponse } from "../helpers";

export async function getFavorites(): Promise<AxiosResponse<ProductData[]>> {
  return fakeAxiosResponse(favorites)
}
