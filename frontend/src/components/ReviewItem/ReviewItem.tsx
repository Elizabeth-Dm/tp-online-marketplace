import type { ReviewData } from "../../../types.gen";
import { Avatar } from "../Avatar/Avatar";
import { Rating } from "../Rating/Rating";
import "./ReviewItem.scss";

type ReviewItemProps = {
  review: ReviewData;
};

export function ReviewItem({ review }: ReviewItemProps) {
  return (
    <article class="review-item">
      <div class="review-item__head">
        <Avatar letter={review.firstName.charAt(0)} size="sm" />
        <span class="review-item__author">{review.firstName} {review.lastName}</span>
        <Rating value={review.rating} />
      </div>
      <p class="review-item__text">{review.comment}</p>
    </article>
  );
}
