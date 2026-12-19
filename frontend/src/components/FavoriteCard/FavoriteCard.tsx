
import { Button } from "../Button/Button";
import type { ProductData } from "../../../types.gen";
import "./FavoriteCard.scss";
import { API_BASE_URL } from "../../api/client";

interface FavoriteCardProps {
  item: ProductData;
}

export function FavoriteCard({ item }: FavoriteCardProps) {
  const isAuction = item.type === "auction";
  const price = isAuction ? item.lastBidPrice : item.price;

  const productUrl = `/product?id=${item.id}`;

  const handleBuy = () => {
    window.location.href = `/checkout?productId=${item.id}`;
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
              backgroundImage:
                item.photos.length > 0
                  ? `url(${API_BASE_URL}${item.photos[0]})`
                  : "none",
            }}
          />
        </a>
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
            onClick={handleBuy}
          >
            Купить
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
