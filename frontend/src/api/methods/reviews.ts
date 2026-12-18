import type { AxiosResponse } from "axios";
import { fakeAxiosResponse as createResponse, fakeAxiosResponse } from "../helpers";
import { getReviews } from "../../data/reviewsCache";
import type { ReviewData, SendReviewRequest } from "../../../types.gen";

export async function sendReview(_params: SendReviewRequest): Promise<AxiosResponse<null>> {
  return fakeAxiosResponse(null);
}

export async function getProductReviews(
  productId: number,
): Promise<AxiosResponse<ReviewData[]>> {
  return createResponse(getReviews(productId));
}
