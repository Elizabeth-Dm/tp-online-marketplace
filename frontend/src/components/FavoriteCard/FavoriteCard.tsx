import { useState } from "preact/hooks";
import { Button } from "../Button/Button";
import type { ProductData } from "../../../types.gen";
import "./FavoriteCard.scss";

interface FavoriteCardProps {
  item: ProductData;
}

export function FavoriteCard({ item }: FavoriteCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [inBasket, setInBasket] = useState(false);

  const isAuction = item.type === "auction";
  const price = isAuction ? item.lastBidPrice : item.price;

  return (
    <article class="fav-card">
      <div class="fav-card__image-wrap">
        <a href="/product" class="fav-card__image-link" aria-label={item.name}>
          <div
            class="fav-card__image"
            style={{
              backgroundImage: item.photos.length > 0 ? `url(${item.photos[0]})` : "none",
            }}
          ></div>
        </a>

        <div class="fav-card__badges">
          <span class={`fav-card__badge ${isAuction ? "fav-card__badge--auction" : "fav-card__badge--default"}`}>
            {isAuction ? "Аукцион" : "Купить сразу"}
          </span>
        </div>

        <div class="fav-card__actions-top">
          <button
            type="button"
            class={`fav-card__icon-btn ${inBasket ? "fav-card__icon-btn--active" : ""}`}
            aria-label={inBasket ? "Убрать из корзины" : "В корзину"}
            aria-pressed={inBasket}
            onClick={() => setInBasket((value) => !value)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 11-1 9" />
              <path d="m19 11-4-7" />
              <path d="M2 11h20" />
              <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
              <path d="m5 11 4-7" />
              <path d="m9 11 1 9" />
            </svg>
          </button>
          <button
            type="button"
            class={`fav-card__icon-btn ${isFavorite ? "fav-card__icon-btn--active" : ""}`}
            aria-label={isFavorite ? "Убрать из избранного" : "В избранное"}
            aria-pressed={isFavorite}
            onClick={() => setIsFavorite((value) => !value)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </button>
        </div>
      </div>

      <div class="fav-card__info">
        <h2 class="fav-card__name">
          <a href="/product" class="fav-card__name-link">
            {item.name}
          </a>
        </h2>
        <div class="fav-card__meta">
          {!isAuction && (
            <>
              <span class="fav-card__rating">★ {item.rating}</span>
              <span class="fav-card__dot">·</span>
            </>
          )}
          <span class="fav-card__seller">{item.sellerName}</span>
        </div>
        <div class="fav-card__price">{price} ₽</div>

        <div class="fav-card__buttons">
          <Button
            variant="primary"
            class="fav-card__btn-buy"
            onClick={() => (window.location.href = "/checkout")}
          >
            Купить
          </Button>
          <Button
            variant="secondary"
            class="fav-card__btn-offer"
            onClick={() => (window.location.href = "/bid")}
          >
            Предложить цену
          </Button>
        </div>
      </div>
    </article>
  );
}