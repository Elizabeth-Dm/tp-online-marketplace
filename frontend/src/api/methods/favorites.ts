import { favorites } from "../../data/favorites";
import type { ProductData } from "../../../types.gen";

export async function getFavorites(): Promise<ProductData[]> {
  // return client.get("/")
  return favorites;
}
