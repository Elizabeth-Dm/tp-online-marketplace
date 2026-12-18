
import { Button } from "../Button/Button";
import type { ProductData } from "../../../types.gen";
import "./FavoriteCard.scss";

interface FavoriteCardProps {
  item: ProductData;
}

export function FavoriteCard({ item }: FavoriteCardProps) {
  const isAuction = item.type === "auction";
  const price = isAuction ? item.lastBidPrice : item.price;

  const handleBuy = () => {
    window.location.href = "/checkout";
  };

  const handleOffer = () => {
    window.location.href = "/bid";
  };

  return (
    <article class="fav-card">
      <div class="fav-card__image-wrap">
        <a
          href="/product"
          class="fav-card__image-link"
          aria-label={item.name}
        >
          <div
            class="fav-card__image"
            style={{
              backgroundImage:
                item.photos.length > 0
                  ? `url(${item.photos[0]})`
                  : "none",
            }}
          />
        </a>

        <div class="fav-card__badges">
          <span
            class={`fav-card__badge ${
              isAuction
                ? "fav-card__badge--auction"
                : "fav-card__badge--default"
            }`}
          >
            {isAuction ? "Аукцион" : "Купить сразу"}
          </span>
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
          {!isAuction && (
            <Button
              variant="primary"
              class="fav-card__btn-buy"
              onClick={handleBuy}
            >
              Купить
            </Button>
          )}

          <Button
            variant="secondary"
            class="fav-card__btn-offer"
            onClick={handleOffer}
          >
            Предложить цену
          </Button>
        </div>
      </div>
    </article>
  );
}
