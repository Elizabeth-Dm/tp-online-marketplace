import type { AxiosResponse } from "axios";
import type { ReviewData, SendReviewRequest } from "../../../types.gen";
import { client } from "../client";

export async function sendReview(params: SendReviewRequest): Promise<AxiosResponse<null>> {
    return client.post("/reviews", params);
}

export async function getProductReviews(
    productId: number,
): Promise<AxiosResponse<ReviewData[]>> {
    return client.get(`/reviews/products/${productId}`);
}
