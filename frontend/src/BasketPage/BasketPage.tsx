import { useState } from "preact/hooks"; 
import { Header } from "../components/Header/Header";
import { Button } from "../components/Button/Button";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import { products } from "../data/products";
import "./BasketPage.scss";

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

            <div class="basket__content-inner">
              <section class="basket__products">
                {basketProducts.map((product) => (
                  <article class="basket-item" key={product.id}>
                    <div 
                      class="basket-item__image"
                      style={{ 
                        backgroundImage: product.image ? `url(${product.image})` : "none" 
                      }}
                    >
                      <button
                        class="basket-item__favorite"
                        type="button"
                        aria-label="Избранное"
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
                        {product.price}₽
                      </span>
                    </div>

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
                  <span>{total}₽</span>
                </div>

                <div class="basket-summary__divider" />

                <div class="basket-summary__total">
                  <span>Итого</span>
                  <span>{total}₽</span>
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
          </div>
        </div>
      </main>
    </div>
  );
}