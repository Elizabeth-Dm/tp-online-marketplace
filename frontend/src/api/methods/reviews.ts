import type { AxiosResponse } from "axios";
import { fakeAxiosResponse } from "../fakeAxiosResponse";
import { fakeAxiosResponse as createResponse } from "../helpers";
import { getReviews } from "../../data/reviewsCache";
import type { Review } from "../../data/productCard";

export interface SendReviewParams {
  orderId: number;
  rating: number;
  comment: string;
}

export async function sendReview(params: SendReviewParams): Promise<void> {
  console.log("Отправка отзыва:", params);
  return fakeAxiosResponse(null);
}

export async function getProductReviews(
  productId: number,
): Promise<AxiosResponse<Review[]>> {
  return createResponse(getReviews(productId));
}