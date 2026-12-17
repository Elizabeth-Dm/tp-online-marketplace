import { fakeAxiosResponse } from "../fakeAxiosResponse";

export interface SendReviewParams {
  orderId: number;
  rating: number;
  comment: string;
}

export async function sendReview(params: SendReviewParams): Promise<void> {
  console.log("Отправка отзыва:", params);
  return fakeAxiosResponse(null);
}