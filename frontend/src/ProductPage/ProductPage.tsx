
import { useState } from "preact/hooks";
import { Header } from "../components/Header/Header";
import { AuctionPanel } from "../components/AuctionPanel/AuctionPanel";
import { Avatar } from "../components/Avatar/Avatar";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { Button } from "../components/Button/Button";
import { Card } from "../components/Card/Card";
import { Gallery } from "../components/Gallery/Gallery";
import { BasketIcon, HeartIcon } from "../components/Icons/Icons";
import { IconButton } from "../components/IconButton/IconButton";
import { QuestionForm } from "../components/QuestionForm/QuestionForm";
import { QuestionItem } from "../components/QuestionItem/QuestionItem";
import { ReviewItem } from "../components/ReviewItem/ReviewItem";
import { ReviewModal } from "../components/ReviewModal/ReviewModal";
import { productCard, type Question } from "../data/productCard";
import { getReviews } from "../data/reviewsCache";
import { askQuestionForProduct } from "../api/methods/products";
import "./ProductPage.scss";

export function ProductPage() {
  const {
    id,
    name,
    price,
    bidsCount,
    endsInSeconds,
    seller,
    breadcrumbs,
    description,
    images,
  } = productCard;

  const [questions, setQuestions] = useState<Question[]>(productCard.questions);
  const [reviews, setReviews] = useState(() => getReviews(id));
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [questionError, setQuestionError] = useState("");

  const averageRating = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  const averageText = averageRating.toLocaleString("ru-RU", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  const addQuestion = async (text: string) => {
    const questionText = text.trim();

    if (!questionText) {
      return;
    }

    try {
      setQuestionError("");

      await askQuestionForProduct(id, {
        question: questionText,
      });

      setQuestions((prev) => [
        ...prev,
        {
          id: Date.now(),
          author: "Вы",
          text: questionText,
          answer: "",
        },
      ]);
    } catch (error) {
      console.error("Ошибка отправки вопроса:", error);
      setQuestionError("Не удалось отправить вопрос. Попробуйте ещё раз.");
    }
  };

  return (
    <div class="product-page">
      <Header />

      <main class="product-page__main">
        <Breadcrumbs items={breadcrumbs} />

        <div class="product-page__grid">
          <Card class="product-page__gallery" aria-label="Фотографии товара">
            <Gallery images={images} alt={name} />
          </Card>

          <Card class="product-page__info" aria-labelledby="product-title">
            <div class="product-page__title-row">
              <h1 class="product-page__title" id="product-title">
                {name}
              </h1>

              <div class="product-page__icons">
                <IconButton label="В корзину">
                  <BasketIcon />
                </IconButton>
                <IconButton
                  label="В избранное"
                  active={isFavorite}
                  aria-pressed={isFavorite}
                  onClick={() => setIsFavorite((value) => !value)}
                >
                  <HeartIcon />
                </IconButton>
              </div>
            </div>

            <div class="product-page__seller">
              <Avatar letter={seller.charAt(0)} size="sm" />
              <span class="product-page__seller-name">{seller}</span>
            </div>

            <AuctionPanel
              price={price}
              bidsCount={bidsCount}
              endsInSeconds={endsInSeconds}
            />

            <div class="product-page__actions">
              <Button
                block
                onClick={() => (window.location.href = "/checkout")}
              >
                Купить
              </Button>
              <Button
                variant="secondary"
                block
                onClick={() => (window.location.href = `/bid?productId=${id}`)}
              >
                Предложить цену
              </Button>
            </div>

            <div class="product-page__description">
              <h2 class="product-page__subtitle">Описание</h2>
              {description.map((line) => (
                <p class="product-page__description-line" key={line}>
                  {line}
                </p>
              ))}
            </div>
          </Card>

          <Card class="product-page__reviews" aria-labelledby="reviews-title">
            <header class="product-page__card-head">
              <h2 class="product-page__card-title" id="reviews-title">
                Отзывы
              </h2>
              <span class="product-page__summary">
                ★ {averageText} · {reviews.length}
              </span>
            </header>

            <div class="product-page__list">
              {reviews.map((review, i) => (
                <ReviewItem
                  key={`${i}-${review.firstName}-${review.rating}`}
                  review={review}
                />
              ))}
            </div>

            <Button
              variant="secondary"
              block
              onClick={() => setIsReviewOpen(true)}
            >
              Оставить отзыв
            </Button>

            <a class="product-page__link" href={`/reviews?productId=${id}`}>
              Все отзывы →
            </a>
          </Card>

          <Card class="product-page__questions" aria-labelledby="questions-title">
            <h2 class="product-page__card-title" id="questions-title">
              Вопросы
            </h2>

            <div class="product-page__list">
              {questions.map((question) => (
                <QuestionItem key={question.id} question={question} />
              ))}
            </div>

            <QuestionForm onSubmit={addQuestion} />

            {questionError && (
              <p class="product-page__error">{questionError}</p>
            )}
          </Card>
        </div>
      </main>

      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        productName={name}
        productId={id}
        orderId={0}
        onSent={() => setReviews(getReviews(id))}
      />
    </div>
  );
}
