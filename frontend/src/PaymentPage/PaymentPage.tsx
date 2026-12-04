import { Header } from "../components/Header/Header";
import { Card } from "../components/Card/Card";
import { Field } from "../components/Field/Field";
import { Button } from "../components/Button/Button";
import { formatPrice } from "../utils/formatPrice";
import "./PaymentPage.scss";

const TOTAL_PRICE = 4643;

export function PaymentPage() {
  return (
    <div class="payment-page">
      <Header />

      <main class="payment-page__main">
        <Card class="payment-page__card">
          <div class="payment-page__header">
            <h1 class="payment-page__title">Оплата заказа № 1042</h1>
            <div class="payment-page__total">
              <span class="payment-page__total-label">К оплате</span>
              <span class="payment-page__total-price">{formatPrice(TOTAL_PRICE)}</span>
            </div>
          </div>

          <div class="payment-page__form">
            <Field
              id="card-number"
              label="Номер карты"
              placeholder="0000 0000 0000 0000"
            />

            <div class="payment-page__row">
              <Field
                id="card-expiry"
                label="Срок действия"
                placeholder="ММ/ГГ"
              />
              <Field
                id="card-cvc"
                label="CVC"
                placeholder="***"
              />
            </div>
          </div>

          <Button 
            block 
            class="payment-page__submit"
            onClick={() => (window.location.href = "/success")}
          >
            Оплатить {formatPrice(TOTAL_PRICE)}
          </Button>
        </Card>
      </main>
    </div>
  );
}