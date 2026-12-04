import { useState } from "preact/hooks";
import { Header } from "../components/Header/Header";
import { Stepper } from "../components/Stepper/Stepper";
import { Card } from "../components/Card/Card";
import { Field } from "../components/Field/Field";
import { Textarea } from "../components/Textarea/Textarea";
import { RadioCard } from "../components/RadioCard/RadioCard";
import { Button } from "../components/Button/Button";
import { formatPrice } from "../utils/formatPrice";
import "./CheckoutPage.scss";

const DELIVERY_PRICE = 350;
const PRODUCT_PRICE = 4293;

export function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState("card");

  return (
    <div class="checkout-page">
      <Header />

      <main class="checkout-page__main">
        <Stepper steps={["Доставка", "Оплата", "Готово"]} currentStep={1} />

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
              <label class="checkout-page__label" for="courier-message">
                Сообщение курьеру
              </label>
              <Textarea
                id="courier-message"
                placeholder="Сообщите курьеру важную информацию, например, как пройти"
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
                <span class="checkout-page__product-name">Фигурка сувенирная «Краб»</span>
                <span class="checkout-page__product-seller">Томские сувениры</span>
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
              <span>{formatPrice(PRODUCT_PRICE + DELIVERY_PRICE)}</span>
            </div>

            <Button block class="checkout-page__submit">
              Перейти к оплате
            </Button>
          </Card>
        </div>
      </main>
    </div>
  );
}