import type { AxiosResponse } from "axios";
import type { PlaceBidRequest, ProductBid } from "../../../types.gen";
import { fakeAxiosResponse } from "../helpers";

export async function makeBidToProduct(_product_id: number, _data: PlaceBidRequest): Promise<AxiosResponse<null>> {
    return fakeAxiosResponse(null);
}

export async function getProductBids(_product_id: number): Promise<AxiosResponse<ProductBid[]>> {
    return fakeAxiosResponse([]);
}
