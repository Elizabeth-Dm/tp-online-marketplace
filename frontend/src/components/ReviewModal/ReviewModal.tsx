import { useState } from "preact/hooks";
import { Button } from "../Button/Button";
import { Textarea } from "../Textarea/Textarea";
import { sendReview } from "../../api/methods/reviews";
import { addReview } from "../../data/reviewsCache";
import { productCard } from "../../data/productCard";
import "./ReviewModal.scss";

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  orderId: number;
  productId?: number;
  onSent?: () => void;
}

export function ReviewModal({
  isOpen,
  onClose,
  productName,
  orderId,
  productId = productCard.id,
  onSent,
}: ReviewModalProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (rating === 0) {
      alert("Пожалуйста, поставьте оценку");
      return;
    }

    await sendReview({
      productId,
      rating,
      comment,
    });

    addReview(productId, {
      firstName: "Вы",
      lastName: "",
      rating,
      comment: comment.trim(),
    });

    onSent?.();
    onClose();
    setRating(0);
    setComment("");
  };

  return (
    <div class="review-modal">
      <div class="review-modal__overlay" onClick={onClose}></div>

      <div class="review-modal__content">
        <h2 class="review-modal__title">Оставьте отзыв</h2>

        <div class="review-modal__product">
          <div class="review-modal__image"></div>
          <div class="review-modal__info">
            <h3 class="review-modal__name">{productName}</h3>
            {orderId !== undefined && (
              <p class="review-modal__order">Заказ № {orderId}</p>
            )}
          </div>
        </div>

        <div class="review-modal__field">
          <span class="review-modal__label">Ваша оценка</span>
          <div class="review-modal__stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                class={`review-modal__star ${rating >= star ? "review-modal__star--active" : ""}`}
                onClick={() => setRating(star)}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div class="review-modal__field">
          <span class="review-modal__label">Комментарий</span>
          <Textarea
            class="review-modal__textarea"
            placeholder="Расскажите о товаре и продавце"
            value={comment}
            onInput={(e) => setComment((e.target as HTMLTextAreaElement).value)}
          />
        </div>

        <div class="review-modal__actions">
          <Button variant="secondary" class="review-modal__btn-cancel" onClick={onClose}>
            Отмена
          </Button>
          <Button variant="primary" class="review-modal__btn-submit" onClick={handleSubmit}>
            Отправить
          </Button>
        </div>
      </div>
    </div>
  );
}
