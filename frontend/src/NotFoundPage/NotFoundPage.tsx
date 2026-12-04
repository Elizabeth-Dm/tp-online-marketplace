import { Header } from "../components/Header/Header";
import { Card } from "../components/Card/Card";
import { Button } from "../components/Button/Button";
import "./NotFoundPage.scss";

export function NotFoundPage() {
  return (
    <div class="not-found-page">
      <Header />

      <main class="not-found-page__main">
        <Card class="not-found-page__card">
          <h1 class="not-found-page__code">404</h1>
          <h2 class="not-found-page__title">Страница не найдена</h2>
          <p class="not-found-page__text">
            Возможно, она была удалена или вы ввели неверный адрес
          </p>

          <Button 
            variant="primary" 
            onClick={() => (window.location.href = "/")}
          >
            На главную
          </Button>
        </Card>
      </main>
    </div>
  );
}