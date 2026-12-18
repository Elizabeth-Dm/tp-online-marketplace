import type { ReviewData } from "../../../types.gen";
import { Avatar } from "../Avatar/Avatar";
import { Rating } from "../Rating/Rating";
import "./ReviewItem.scss";

type ReviewItemProps = {
  review: ReviewData;
};

export function ReviewItem({ review }: ReviewItemProps) {
  const firstName = review.firstName ?? "";
  const lastName = review.lastName ?? "";
  const authorName = `${firstName} ${lastName}`.trim() || "Покупатель";
  const letter = firstName.charAt(0) || "П";

  return (
    <article class="review-item">
      <div class="review-item__head">
        <Avatar letter={letter} size="sm" />
        <span class="review-item__author">{authorName}</span>
        <Rating value={review.rating ?? 0} />
      </div>

      <p class="review-item__text">{review.comment ?? ""}</p>
    </article>
  );
}
