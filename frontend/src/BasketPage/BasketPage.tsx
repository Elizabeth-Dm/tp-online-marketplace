import { useState } from "preact/hooks";
import { Header } from "../components/Header/Header";
import { Button } from "../components/Button/Button";
import { products } from "../data/products";
import "./BasketPage.scss";

const formatPrice = (n: number) => `${n.toLocaleString("ru-RU")} ₽`;

export function BasketPage(_props: { path?: string }) {
  const [basketProducts, setBasketProducts] = useState(products);

  const updateQuantity = (id: number, delta: number) => {
    setBasketProducts((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          return { ...item, quantity: Math.max(1, newQuantity) };
        }
        return item;
      })
    );
  };

  const removeItem = (id: number) => {
    setBasketProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const total = basketProducts.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  const totalQuantity = basketProducts.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  return (
    <div class="basket-page">
      <Header />

      <main class="basket">
        <h1 class="basket__title">Корзина</h1>

        <div class="basket__content">
          <section class="basket__products">
            {basketProducts.map((product) => (
              <article class="basket-item" key={product.id}>
                <div class="basket-item__image"></div>

                <div class="basket-item__info">
                  <h2 class="basket-item__name">{product.name}</h2>
                  <p class="basket-item__description">{product.description}</p>

                  <div class="basket-item__actions">
                    <div class="basket-item__quantity-control">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, -1)}
                        disabled={product.quantity <= 1}
                      >
                        −
                      </button>
                      <span>{product.quantity}</span>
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
                </div>

                <span class="basket-item__price">
                  {formatPrice(product.price * product.quantity)}
                </span>
              </article>
            ))}
          </section>

          <aside class="basket-summary">
            <h2 class="basket-summary__title">Ваш заказ</h2>

            <div class="basket-summary__row">
              <span>Товары ({totalQuantity})</span>
              <b>{formatPrice(total)}</b>
            </div>
            <div class="basket-summary__row">
              <span>Доставка</span>
              <span>Завтра</span>
            </div>

            <div class="basket-summary__divider" />

            <div class="basket-summary__total">
              <span>Итого</span>
              <b>{formatPrice(total)}</b>
            </div>

            <Button type="button" class="basket-summary__button">
              Оформить заказ
            </Button>
          </aside>
        </div>
      </main>
    </div>
  );
}