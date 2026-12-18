import { useEffect, useState } from "preact/hooks";
import type { ProductData } from "../../types.gen";
import { Header } from "../components/Header/Header";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import { Button } from "../components/Button/Button";
import "../styles/seller.scss";
import { getSellerProducts } from "../api/methods/products";

export function SellerListingsPage(_props: { path?: string }) {
  const [listings, setListings] = useState<ProductData[]>([]);

  useEffect(() => {
    getSellerProducts().then((response) => {
      setListings(response.data);
    });
  }, []);

  return (
    <div class="seller-page">
      <Header />

      <main class="seller">
        <div class="seller__layout">
          <AccountMenu activeItem="listings" />

          <div class="seller__content">
            <div class="seller__head">
              <h1 class="seller__title">Мои объявления</h1>

              <Button
                onClick={() => (window.location.href = "/seller/new")}
              >
                Создать объявление
              </Button>
            </div>

            <div class="seller__list">
              {listings.map((item, index) => {
                const isAuction = item.type === "auction";
                const price = isAuction
                  ? item.lastBidPrice
                  : item.price;

                const productId =
                  "id" in item && typeof item.id === "number"
                    ? item.id
                    : null;

                return (
                  <article
                    class="seller-item"
                    key={productId ?? index}
                  >
                    <div
                      class="seller-item__image"
                      style={{
                        backgroundImage:
                          item.photos.length > 0
                            ? `url(${item.photos[0]})`
                            : "none",
                      }}
                    />

                    <div class="seller-item__info">
                      <h2 class="seller-item__name">
                        {item.name}
                      </h2>

                      <span class="seller-item__badge">
                        {isAuction
                          ? `Аукцион · ставок: ${item.bidsCount}`
                          : "Купить сразу"}
                      </span>

                      <p class="seller-item__desc">
                        {item.description}
                      </p>
                    </div>

                    <div class="seller-item__side">
                      <span class="seller-item__price">
                        {price} ₽
                      </span>

                      <div class="seller-item__actions">
                        {productId !== null && (
                          <>
                            <Button
                              variant="secondary"
                              onClick={() =>
                                (window.location.href =
                                  `/seller/edit?id=${productId}`)
                              }
                            >
                              Редактировать
                            </Button>

                            {isAuction && (
                              <Button
                                onClick={() =>
                                  (window.location.href =
                                    `/seller/bids?id=${productId}`)
                                }
                              >
                                Ставки
                              </Button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
