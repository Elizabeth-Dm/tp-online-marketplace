import { type Review } from "../../data/productCard";
import { Avatar } from "../Avatar/Avatar";
import { Rating } from "../Rating/Rating";
import "./ReviewItem.scss";

type ReviewItemProps = {
  review: Review;
};

export function ReviewItem({ review }: ReviewItemProps) {
  return (
    <article class="review-item">
      <div class="review-item__head">
        <Avatar letter={review.author.charAt(0)} size="sm" />
        <span class="review-item__author">{review.author}</span>
        <Rating value={review.rating} />
      </div>
      <p class="review-item__text">{review.text}</p>
    </article>
  );
}