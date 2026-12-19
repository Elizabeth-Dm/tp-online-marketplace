
import { useState } from "preact/hooks";
import { Button } from "../Button/Button";
import type { ProductData } from "../../../types.gen";
import {
  addToBasket,
  getFavoriteIds,
  toggleFavorite,
} from "../../utils/productIds";
import "./FavoriteCard.scss";

interface FavoriteCardProps {
  item: ProductData;
}

export function FavoriteCard({ item }: FavoriteCardProps) {
  const isAuction = item.type === "auction";
  const price = isAuction ? item.lastBidPrice : item.price;
  const productUrl = `/product?id=${item.id}`;

  const [isFavorite, setIsFavorite] = useState(
    () => getFavoriteIds().includes(item.id),
  );

  const handleAddToBasket = () => {
    addToBasket(item.id);
    alert("Товар добавлен в корзину");
  };

  const handleToggleFavorite = () => {
    toggleFavorite(item.id);
    setIsFavorite((prev) => !prev);
  };

  const handleOffer = () => {
    window.location.href = `/bid?productId=${item.id}`;
  };

  return (
    <article class="fav-card">
      <div class="fav-card__image-wrap">
        <a
          href={productUrl}
          class="fav-card__image-link"
          aria-label={item.name}
        >
          <div
            class="fav-card__image"
            style={{
              backgroundImage: item.photos[0]
                ? `url(${item.photos[0]})`
                : "none",
            }}
          />
        </a>

        <button
          type="button"
          class="fav-card__favorite"
          aria-label={
            isFavorite ? "Убрать из избранного" : "Добавить в избранное"
          }
          onClick={handleToggleFavorite}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div class="fav-card__content">
        <h2 class="fav-card__name">
          <a href={productUrl} class="fav-card__name-link">
            {item.name}
          </a>
        </h2>

        <p class="fav-card__description">
          {item.description}
        </p>

        <div class="fav-card__seller">
          <span class="fav-card__seller-name">
            {item.sellerName}
          </span>
        </div>

        <div class="fav-card__price">
          {price.toLocaleString("ru-RU")} ₽
        </div>

        {isAuction && (
          <div class="fav-card__auction-info">
            Ставок: {item.bidsCount}
          </div>
        )}

        <div class="fav-card__buttons">
          <Button
            variant="primary"
            class="fav-card__btn-buy"
            onClick={handleAddToBasket}
          >
            В корзину
          </Button>

          {isAuction && (
            <Button
              variant="secondary"
              class="fav-card__btn-offer"
              onClick={handleOffer}
            >
              Предложить цену
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
