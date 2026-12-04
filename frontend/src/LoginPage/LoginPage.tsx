import { useState } from "preact/hooks";
import { Button } from "../components/Button/Button";
import { Field } from "../components/Field/Field";
import "./LoginPage.scss";
import heroImage from "../assets/images/login.png";

type Mode = "login" | "register" | "forgot";

export const LoginPage = (_props: { path?: string }) => {
  const [mode, setMode] = useState<Mode>("login");
  const [role, setRole] = useState<"buyer" | "seller">("buyer");

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    
    if (mode === "login" || mode === "register") {
      window.location.href = "/account";
    } else if (mode === "forgot") {
      setMode("login");
    }
  };

  return (
    <main class="login-page">
      <div class="login-page__inner">
        <section class="login-page__form-wrap">
          <div class="login-card">
            <div class="login-card__logo">
              <div class="login-card__logo-icon">O</div>
              <span class="login-card__logo-text">Открытый торг</span>
            </div>

            {mode !== "forgot" && (
              <div class="login-card__tabs" role="tablist">
                <button
                  type="button"
                  class={`login-card__tab ${mode === "login" ? "is-active" : ""}`}
                  onClick={() => setMode("login")}
                >
                  <span>Вход</span>
                </button>
                <button
                  type="button"
                  class={`login-card__tab ${mode === "register" ? "is-active" : ""}`}
                  onClick={() => setMode("register")}
                >
                  <span>Регистрация</span>
                </button>
              </div>
            )}

            <form class="login-card__form" onSubmit={handleSubmit}>
              {mode === "login" && (
                <>
                  <Field id="login-name" label="Логин" placeholder="Введите логин" />
                  <Field id="login-pass" type="password" label="Пароль" placeholder="••••••••" />
                  <div class="login-card__options">
                    <label class="login-card__remember">
                      <input type="checkbox" class="login-card__checkbox" />
                      <span>Запомнить меня</span>
                    </label>
                    <button type="button" class="login-card__link" onClick={() => setMode("forgot")}>
                      Забыли пароль?
                    </button>
                  </div>
                  <Button variant="primary" type="submit" block class="login-card__btn">
                    Войти
                  </Button>
                  <div class="login-card__socials">
                    <Button variant="neutral" block>VK</Button>
                    <Button variant="neutral" block>Telegram</Button>
                  </div>
                </>
              )}

              {mode === "register" && (
                <>
                  <h2 class="login-card__title">Создайте аккаунт</h2>
                  <div class="login-card__role-switch">
                    <button
                      type="button"
                      class={`login-card__role ${role === "buyer" ? "is-active" : ""}`}
                      onClick={() => setRole("buyer")}
                    >
                      Покупатель
                    </button>
                    <button
                      type="button"
                      class={`login-card__role ${role === "seller" ? "is-active" : ""}`}
                      onClick={() => setRole("seller")}
                    >
                      Продавец
                    </button>
                  </div>
                  <Field id="reg-login" label="Логин" placeholder="Придумайте логин" />
                  <Field id="reg-pass" type="password" label="Пароль" placeholder="Минимум 8 символов" />
                  <Field id="reg-repeat" type="password" label="Повторите пароль" placeholder="Повторите пароль" />
                  <Button variant="primary" type="submit" block class="login-card__btn">
                    Зарегистрироваться
                  </Button>
                </>
              )}

              {mode === "forgot" && (
                <>
                  <h2 class="login-card__title">Забыли пароль?</h2>
                  <Field id="forgot-login" label="Логин" placeholder="Введите логин" />
                  <Button variant="primary" type="submit" block class="login-card__btn">
                    Отправить ссылку
                  </Button>
                  <button type="button" class="login-card__back" onClick={() => setMode("login")}>
                    ← Вернуться ко входу
                  </button>
                </>
              )}
            </form>
          </div>
        </section>

        <div class="login-page__divider" aria-hidden="true" />

        <section class="login-page__hero">
          <img class="login-page__hero-img" src={heroImage} alt="Интернет-магазин" />
        </section>
      </div>
    </main>
  );
};