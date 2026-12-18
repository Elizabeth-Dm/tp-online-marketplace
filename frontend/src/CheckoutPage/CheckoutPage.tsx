
import { useState } from "preact/hooks";
import type { CreateOrderRequest } from "../../types.gen";
import { Header } from "../components/Header/Header";
import { Card } from "../components/Card/Card";
import { Field } from "../components/Field/Field";
import { Textarea } from "../components/Textarea/Textarea";
import { RadioCard } from "../components/RadioCard/RadioCard";
import { Button } from "../components/Button/Button";
import { formatPrice } from "../utils/formatPrice";
import { makeOrder } from "../api/methods/orders";
import { productCard } from "../data/productCard";
import "./CheckoutPage.scss";

const DELIVERY_PRICE = 350;
const PRODUCT_PRICE = 4293;

export function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    const addressInput = document.getElementById(
      "address",
    ) as HTMLInputElement | null;

    const phoneInput = document.getElementById(
      "phone",
    ) as HTMLInputElement | null;

    const address = addressInput?.value.trim() ?? "";
    const phoneNumber = phoneInput?.value.trim() ?? "";

    if (!address || !phoneNumber) {
      setError("Заполните адрес доставки и телефон");
      return;
    }

    const productId =
      Number(new URLSearchParams(window.location.search).get("productId")) ||
      productCard.id;

    const payload: CreateOrderRequest = {
      address,
      phoneNumber,
      comment: comment.trim(),
      productId,
    };

    setError("");
    setIsSubmitting(true);

    try {
      await makeOrder(payload);
      window.location.href = "/payment";
    } catch (error) {
      console.error("Ошибка оформления заказа:", error);
      setError("Не удалось оформить заказ. Попробуйте ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div class="checkout-page">
      <Header />

      <main class="checkout-page__main">
        <div class="checkout-page__grid">
          <Card class="checkout-page__form">
            <h1 class="checkout-page__title">Оформление заказа</h1>

            <Field
              id="address"
              label="Адрес доставки"
              placeholder="г. Томск, ул. Ф. Лыткина, д. 10"
            />

            <Field
              id="phone"
              label="Телефон"
              placeholder="+7 (___)-___-__-__"
              type="tel"
            />

            <div class="checkout-page__field-group">
              <label
                class="checkout-page__label"
                htmlFor="courier-message"
              >
                Сообщение курьеру
              </label>

              <Textarea
                id="courier-message"
                placeholder="Сообщите курьеру важную информацию, например, как пройти"
                value={comment}
                onInput={(e) =>
                  setComment(
                    (e.target as HTMLTextAreaElement).value,
                  )
                }
              />
            </div>

            <div class="checkout-page__payment">
              <span class="checkout-page__label">Способ оплаты</span>

              <div class="checkout-page__radio-group">
                <RadioCard
                  id="pay-card"
                  name="payment"
                  label="Банковская карта"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />

                <RadioCard
                  id="pay-qr"
                  name="payment"
                  label="Оплата по QR"
                  checked={paymentMethod === "qr"}
                  onChange={() => setPaymentMethod("qr")}
                />
              </div>
            </div>
          </Card>

          <Card class="checkout-page__summary">
            <h2 class="checkout-page__summary-title">Ваш заказ</h2>

            <div class="checkout-page__product">
              <div class="checkout-page__product-image" />

              <div class="checkout-page__product-info">
                <span class="checkout-page__product-name">
                  Фигурка сувенирная «Краб»
                </span>

                <span class="checkout-page__product-seller">
                  Томские сувениры
                </span>
              </div>
            </div>

            <div class="checkout-page__summary-row">
              <span>Товар</span>
              <span>{formatPrice(PRODUCT_PRICE)}</span>
            </div>

            <div class="checkout-page__summary-row">
              <span>Доставка</span>
              <span>{formatPrice(DELIVERY_PRICE)}</span>
            </div>

            <div class="checkout-page__summary-divider" />

            <div class="checkout-page__summary-total">
              <span>Итого</span>
              <span>
                {formatPrice(PRODUCT_PRICE + DELIVERY_PRICE)}
              </span>
            </div>

            {error && (
              <p class="checkout-page__error">{error}</p>
            )}

            <Button
              block
              class="checkout-page__submit"
              disabled={isSubmitting}
              onClick={handleSubmit}
            >
              {isSubmitting ? "Оформление..." : "Перейти к оплате"}
            </Button>
          </Card>
        </div>
      </main>
    </div>
  );
}
