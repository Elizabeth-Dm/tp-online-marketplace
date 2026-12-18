
import { useState, useEffect } from "preact/hooks";
import { Header } from "../components/Header/Header";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import { Button } from "../components/Button/Button";
import { ReviewModal } from "../components/ReviewModal/ReviewModal";
import { getOrders } from "../api/methods/orders";
import type { OrderData, OrderStatus } from "../../types.gen";
import duckImg from "../assets/images/Уточка.svg";
import candlestickImg from "../assets/images/Подсвечник.svg";
import coinsImg from "../assets/images/Монеты.svg";
import "./OrdersPage.scss";

const statusLabels: Record<OrderStatus, string> = {
  awaitPayment: "Ожидает оплаты",
  awaitShipment: "Ожидает отправки",
  delivering: "В пути",
  complete: "Получен",
};

const productImages: Record<number, string> = {
  1: duckImg,
  2: candlestickImg,
  3: coinsImg,
};

export function OrdersPage(_props: { path?: string }) {
  const [ordersList, setOrdersList] = useState<OrderData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [activeFilter, setActiveFilter] = useState<OrderStatus | "all">("all");
  const [selectedOrder, setSelectedOrder] = useState<OrderData | null>(null);

  useEffect(() => {
    let isActive = true;

    getOrders()
      .then((response) => {
        if (isActive) {
          setOrdersList(response.data);
        }
      })
      .catch((error) => {
        console.error("Ошибка загрузки заказов:", error);

        if (isActive) {
          setLoadError(true);
          setOrdersList([]);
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
  }, []);

  const filteredOrders =
    activeFilter === "all"
      ? ordersList
      : ordersList.filter((order) => order.status === activeFilter);

  return (
    <div class="orders-page">
      <Header />

      <main class="orders">
        <div class="orders__layout">
          <AccountMenu activeItem="orders" />

          <div class="orders__content">
            <h1 class="orders__title">Мои заказы</h1>

            <div class="orders__filters">
              <button
                type="button"
                class={`orders__filter ${
                  activeFilter === "all" ? "orders__filter--active" : ""
                }`}
                onClick={() => setActiveFilter("all")}
              >
                Все
              </button>

              <button
                type="button"
                class={`orders__filter ${
                  activeFilter === "awaitPayment"
                    ? "orders__filter--active"
                    : ""
                }`}
                onClick={() => setActiveFilter("awaitPayment")}
              >
                Ожидают оплаты
              </button>

              <button
                type="button"
                class={`orders__filter ${
                  activeFilter === "awaitShipment"
                    ? "orders__filter--active"
                    : ""
                }`}
                onClick={() => setActiveFilter("awaitShipment")}
              >
                Ожидают отправки
              </button>

              <button
                type="button"
                class={`orders__filter ${
                  activeFilter === "delivering"
                    ? "orders__filter--active"
                    : ""
                }`}
                onClick={() => setActiveFilter("delivering")}
              >
                В пути
              </button>

              <button
                type="button"
                class={`orders__filter ${
                  activeFilter === "complete"
                    ? "orders__filter--active"
                    : ""
                }`}
                onClick={() => setActiveFilter("complete")}
              >
                Получены
              </button>
            </div>

            <div class="orders__list">
              {isLoading ? (
                <div class="orders__message">
                  Загрузка заказов...
                </div>
              ) : loadError ? (
                <div class="orders__message">
                  Не удалось загрузить заказы. Попробуйте обновить страницу.
                </div>
              ) : filteredOrders.length === 0 ? (
                <div class="orders__message">
                  В этой категории пока нет заказов
                </div>
              ) : (
                filteredOrders.map((order) => (
                  <article class="order-card" key={order.id}>
                    <div class="order-card__top">
                      <div
                        class="order-card__image"
                        style={{
                          backgroundImage: productImages[order.productId]
                            ? `url(${productImages[order.productId]})`
                            : "none",
                        }}
                      />

                      <div class="order-card__info">
                        <h2 class="order-card__name">
                          {order.productName}
                        </h2>

                        <p class="order-card__details">
                          Заказ №{order.id} · {order.sellerName}
                        </p>

                        <span
                          class={`order-card__status order-card__status--${order.status}`}
                        >
                          {statusLabels[order.status]}
                        </span>
                      </div>

                      <div class="order-card__price">
                        {order.productPrice} ₽
                      </div>
                    </div>

                    <div class="order-card__bottom">
                      <span class="order-card__status-text">
                        {statusLabels[order.status]}
                      </span>

                      <div class="order-card__actions">
                        {order.status === "awaitPayment" && (
                          <Button variant="primary">
                            Оплатить
                          </Button>
                        )}

                        {order.status === "delivering" && (
                          <Button variant="primary">
                            Подтвердить получение
                          </Button>
                        )}

                        {order.status === "complete" && (
                          <Button
                            variant="secondary"
                            onClick={() => setSelectedOrder(order)}
                          >
                            Оставить отзыв
                          </Button>
                        )}
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      <ReviewModal
        isOpen={selectedOrder !== null}
        onClose={() => setSelectedOrder(null)}
        productName={selectedOrder?.productName || ""}
        orderId={selectedOrder?.id || 0}
      />
    </div>
  );
}
