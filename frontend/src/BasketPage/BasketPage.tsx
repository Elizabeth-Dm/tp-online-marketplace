
import { useEffect, useState } from "preact/hooks";
import type { ProductData } from "../../types.gen";
import { Header } from "../components/Header/Header";
import { Button } from "../components/Button/Button";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import { getProductById } from "../api/methods/products";
import {
  getBasketIds,
  removeFromBasket,
  toggleFavorite,
} from "../utils/productIds";
import "./BasketPage.scss";

type BasketItem = {
  product: ProductData;
  quantity: number;
};

export function BasketPage(_props: { path?: string }) {
  const [basketProducts, setBasketProducts] = useState<BasketItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadBasket() {
      setIsLoading(true);
      setLoadError(false);

      try {
        const ids = getBasketIds();

        const responses = await Promise.all(
          ids.map((id) => getProductById(id)),
        );

        if (!isMounted) return;

        const items: BasketItem[] = responses
          .map((response) => response.data)
          .filter((product): product is ProductData => Boolean(product))
          .map((product) => ({
            product,
            quantity: 1,
          }));

        setBasketProducts(items);

        // Удаляем ID товаров, которых больше нет на сервере.
        const validIds = items.map((item) => item.product.id);

        ids
          .filter((id) => !validIds.includes(id))
          .forEach(removeFromBasket);
      } catch (error) {
        console.error("Ошибка загрузки корзины:", error);

        if (isMounted) {
          setLoadError(true);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadBasket();

    return () => {
      isMounted = false;
    };
  }, []);

  const updateQuantity = (id: number, delta: number) => {
    setBasketProducts((prev) =>
      prev.map((item) =>
        item.product.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + delta),
            }
          : item,
      ),
    );
  };

  const removeItem = (id: number) => {
    removeFromBasket(id);

    setBasketProducts((prev) =>
      prev.filter((item) => item.product.id !== id),
    );
  };

  const getPrice = (product: ProductData) =>
    product.type === "auction" ? product.lastBidPrice : product.price;

  const total = basketProducts.reduce(
    (sum, item) => sum + getPrice(item.product) * item.quantity,
    0,
  );

  const totalQuantity = basketProducts.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  return (
    <div class="basket-page">
      <Header />

      <main class="basket">
        <div class="basket__layout">
          <AccountMenu activeItem="basket" />

          <div class="basket__content">
            <div class="basket__heading">
              <div>
                <h1 class="basket__title">Корзина</h1>
                <p class="basket__subtitle">
                  Товары, которые вы выбрали
                </p>
              </div>

              <span class="basket__count">
                {totalQuantity} товара
              </span>
            </div>

            {isLoading ? (
              <div class="basket__message">Загрузка...</div>
            ) : loadError ? (
              <div class="basket__message">
                Не удалось загрузить корзину. Попробуйте позже.
              </div>
            ) : basketProducts.length === 0 ? (
              <div class="basket__message">
                Корзина пока пуста
              </div>
            ) : (
              <div class="basket__content-inner">
                <section class="basket__products">
                  {basketProducts.map(({ product, quantity }) => (
                    <article class="basket-item" key={product.id}>
                      <div
                        class="basket-item__image"
                        style={{
                          backgroundImage: product.photos[0]
                            ? `url(${product.photos[0]})`
                            : "none",
                        }}
                      >
                        <button
                          class="basket-item__favorite"
                          type="button"
                          aria-label="Добавить в избранное"
                          onClick={() => toggleFavorite(product.id)}
                        >
                          ♡
                        </button>
                      </div>

                      <div class="basket-item__info">
                        <h2 class="basket-item__name">
                          {product.name}
                        </h2>

                        <p class="basket-item__description">
                          {product.description}
                        </p>

                        <span class="basket-item__price">
                          {getPrice(product).toLocaleString("ru-RU")} ₽
                        </span>
                      </div>

                      <div class="basket-item__actions">
                        <div class="basket-item__quantity-control">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            disabled={quantity <= 1}
                          >
                            −
                          </button>

                          <span>{quantity}</span>

                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                          >
                            +
                          </button>
                        </div>

                        <button
                          class="basket-item__remove"
                          type="button"
                          onClick={() => removeItem(product.id)}
                        >
                          Удалить
                        </button>
                      </div>
                    </article>
                  ))}
                </section>

                <aside class="basket-summary">
                  <h2 class="basket-summary__title">
                    Ваш заказ
                  </h2>

                  <div class="basket-summary__row">
                    <span>Количество товаров</span>
                    <span>{totalQuantity} шт.</span>
                  </div>

                  <div class="basket-summary__row">
                    <span>Стоимость товаров</span>
                    <span>{total.toLocaleString("ru-RU")} ₽</span>
                  </div>

                  <div class="basket-summary__divider" />

                  <div class="basket-summary__total">
                    <span>Итого</span>
                    <span>{total.toLocaleString("ru-RU")} ₽</span>
                  </div>

                  <Button
                    type="button"
                    class="basket-summary__button"
                    onClick={() => (window.location.href = "/checkout")}
                  >
                    Оформить заказ
                  </Button>

                  <p class="basket-summary__note">
                    Доставка рассчитывается отдельно
                  </p>
                </aside>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
