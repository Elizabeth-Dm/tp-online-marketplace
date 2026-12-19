import { useEffect, useState } from "preact/hooks";
import type { ProductData } from "../../types.gen";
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
import { getReviews } from "../data/reviewsCache";
import {
  askQuestionForProduct,
  getProductById,
} from "../api/methods/products";
import "./ProductPage.scss";

interface Question {
  author: string;
  text: string;
  answer: string;
}

export function ProductPage() {
  const productId = Number(
    new URLSearchParams(window.location.search).get("id"),
  );

  const [product, setProduct] = useState<ProductData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [questions, setQuestions] = useState<Question[]>([]);
  const [reviews, setReviews] = useState(() =>
    Number.isInteger(productId) && productId > 0
      ? getReviews(productId)
      : [],
  );

  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [questionError, setQuestionError] = useState("");

  useEffect(() => {
    let isActive = true;

    if (!Number.isInteger(productId) || productId <= 0) {
      setLoadError("Некорректный идентификатор товара.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setLoadError("");
    setProduct(null);

    getProductById(productId)
      .then((response) => {
        if (!isActive) return;

        if (!response.data) {
          setLoadError("Товар не найден.");
          return;
        }

        setProduct(response.data);

        setQuestions(
          response.data.questions.map((question) => ({
            author: "Пользователь",
            text: question.question,
            answer: question.answer ?? "",
          })),
        );

        setReviews(getReviews(productId));
      })
      .catch((error) => {
        console.error("Ошибка загрузки товара:", error);

        if (isActive) {
          setLoadError("Не удалось загрузить товар. Попробуйте позже.");
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [productId]);

  if (isLoading) {
    return (
      <div class="product-page">
        <Header />
        <main class="product-page__main">
          <p>Загрузка товара...</p>
        </main>
      </div>
    );
  }

  if (loadError || !product) {
    return (
      <div class="product-page">
        <Header />
        <main class="product-page__main">
          <p class="product-page__error">
            {loadError || "Товар не найден."}
          </p>
          <Button onClick={() => (window.location.href = "/catalog")}>
            Вернуться в каталог
          </Button>
        </main>
      </div>
    );
  }

  const isAuction = product.type === "auction";

  const price = isAuction
    ? product.lastBidPrice
    : product.price;

  const averageRating = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) /
      reviews.length
    : 0;

  const averageText = averageRating.toLocaleString("ru-RU", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  const addQuestion = async (text: string) => {
    const questionText = text.trim();

    if (!questionText) return;

    try {
      setQuestionError("");

      await askQuestionForProduct(product.id, {
        question: questionText,
      });

      setQuestions((prev) => [
        ...prev,
        {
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

  const breadcrumbs = ["Каталог", product.name];

  return (
    <div class="product-page">
      <Header />

      <main class="product-page__main">
        <Breadcrumbs items={breadcrumbs} />

        <div class="product-page__grid">
          <Card
            class="product-page__gallery"
            aria-label="Фотографии товара"
          >
            <Gallery
              images={product.photos}
              alt={product.name}
            />
          </Card>

          <Card
            class="product-page__info"
            aria-labelledby="product-title"
          >
            <div class="product-page__title-row">
              <h1 class="product-page__title" id="product-title">
                {product.name}
              </h1>

              <div class="product-page__icons">
                <IconButton
                  label="В корзину"
                  onClick={() => (window.location.href = "/basket")}
                >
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
              <Avatar
                letter={product.sellerName.charAt(0)}
                size="sm"
              />
              <span class="product-page__seller-name">
                {product.sellerName}
              </span>
            </div>

            {isAuction ? (
              <AuctionPanel
                price={price}
                bidsCount={product.bidsCount}
                endsInSeconds={Math.max(
                  0,
                  Math.floor(
                    (new Date(product.auctionEndDate).getTime() -
                      Date.now()) /
                      1000,
                  ),
                )}
              />
            ) : (
              <div class="product-page__price">
                {price.toLocaleString("ru-RU")} ₽
              </div>
            )}

            <div class="product-page__actions">
              <Button
                block
                onClick={() =>
                  (window.location.href = `/checkout?productId=${product.id}`)
                }
              >
                Купить
              </Button>

              {isAuction && (
                <Button
                  variant="secondary"
                  block
                  onClick={() =>
                    (window.location.href = `/bid?productId=${product.id}`)
                  }
                >
                  Предложить цену
                </Button>
              )}
            </div>

            <div class="product-page__description">
              <h2 class="product-page__subtitle">Описание</h2>
              <p class="product-page__description-line">
                {product.description}
              </p>
            </div>
          </Card>

          <Card
            class="product-page__reviews"
            aria-labelledby="reviews-title"
          >
            <header class="product-page__card-head">
              <h2
                class="product-page__card-title"
                id="reviews-title"
              >
                Отзывы
              </h2>

              <span class="product-page__summary">
                ★ {averageText} · {reviews.length}
              </span>
            </header>

            <div class="product-page__list">
              {reviews.map((review, index) => (
                <ReviewItem
                  key={`${index}-${review.firstName}-${review.rating}`}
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

            <a
              class="product-page__link"
              href={`/reviews?productId=${product.id}`}
            >
              Все отзывы →
            </a>
          </Card>

          <Card
            class="product-page__questions"
            aria-labelledby="questions-title"
          >
            <h2
              class="product-page__card-title"
              id="questions-title"
            >
              Вопросы
            </h2>

            <div class="product-page__list">
              {questions.map((question, index) => (
                <QuestionItem
                  key={index}
                  question={{
                    id: index,
                    author: question.author,
                    text: question.text,
                    answer: question.answer,
                  }}
                />
              ))}
            </div>

            <QuestionForm onSubmit={addQuestion} />

            {questionError && (
              <p class="product-page__error">
                {questionError}
              </p>
            )}
          </Card>
        </div>
      </main>

      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        productName={product.name}
        productId={product.id}
        orderId={0}
        onSent={() => setReviews(getReviews(product.id))}
      />
    </div>
  );
}
