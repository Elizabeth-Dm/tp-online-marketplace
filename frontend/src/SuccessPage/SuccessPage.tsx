import { Header } from "../components/Header/Header";
import { Card } from "../components/Card/Card";
import { Button } from "../components/Button/Button";
import "./SuccessPage.scss";

export function SuccessPage() {
  return (
    <div class="success-page">
      <Header />

      <main class="success-page__main">
        <Card class="success-page__card">
          <div class="success-page__icon">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>

          <h1 class="success-page__title">Заказ оформлен</h1>
          
          <p class="success-page__subtitle">
            Заказ № 1042 успешно оформлен.
            <br />
            Сообщим, когда продавец отправит товар
          </p>

          <div class="success-page__actions">
            <Button 
              class="success-page__btn"
              onClick={() => (window.location.href = "/account")}
            >
              Мои заказы
            </Button>
            <Button 
              variant="secondary" 
              class="success-page__btn"
              onClick={() => (window.location.href = "/product")}
            >
              В каталог
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}