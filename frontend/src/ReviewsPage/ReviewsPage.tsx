import { useEffect, useState } from "preact/hooks";
import { Header } from "../components/Header/Header";
import { ReviewItem } from "../components/ReviewItem/ReviewItem";
import { getProductReviews } from "../api/methods/reviews";
import { productCard } from "../data/productCard";
import "./ReviewsPage.scss";
import type { ReviewData } from "../../types.gen";

export function ReviewsPage() {
  const productId =
    Number(new URLSearchParams(window.location.search).get("productId")) ||
    productCard.id;

  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    setIsLoading(true);
    setError("");

    getProductReviews(productId)
      .then((response) => {
        if (isMounted) {
          setReviews(response.data);
        }
      })
      .catch((error) => {
        console.error("Ошибка загрузки отзывов:", error);

        if (isMounted) {
          setError("Не удалось загрузить отзывы");
          setReviews([]);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [productId]);

  const averageRating = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) /
      reviews.length
    : 0;

  const averageText = averageRating.toLocaleString("ru-RU", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  return (
    <div class="reviews-page">
      <Header />

      <main class="reviews-page__main">
        <a
          href={`/product?id=${productId}`}
          class="reviews-page__back"
        >
          ← К товару
        </a>

        <div class="reviews-page__heading">
          <div>
            <h1 class="reviews-page__title">Отзывы о товаре</h1>
            <p class="reviews-page__product">{productCard.name}</p>
          </div>

          <div class="reviews-page__rating">
            <span class="reviews-page__rating-value">
              ★ {averageText}
            </span>

            <span class="reviews-page__rating-count">
              {reviews.length} отзывов
            </span>
          </div>
        </div>

        <section class="reviews-page__list">
          {isLoading && (
            <p class="reviews-page__message">
              Загрузка отзывов...
            </p>
          )}

          {!isLoading && error && (
            <p class="reviews-page__message">{error}</p>
          )}

          {!isLoading && !error && reviews.length === 0 && (
            <p class="reviews-page__message">
              Пока никто не оставил отзыв. Будьте первым!
            </p>
          )}

          {!isLoading &&
            !error &&
            reviews.map((review, index) => (
              <ReviewItem
                key={`${index}-${review.firstName}-${review.rating}`}
                review={review}
              />
            ))}
        </section>
      </main>
    </div>
  );
}
