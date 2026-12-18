import { Header } from "../components/Header/Header";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import { getRole } from "../utils/role";
import "./AccountPage.scss";

const accountRoleLabels = {
  admin: "Администратор",
  seller: "Продавец",
  buyer: "Покупатель",
};

export function AccountPage(_props: { path?: string }) {
  const firstName = localStorage.getItem("firstName") || "";
  const lastName = localStorage.getItem("lastName") || "";
  const userId = localStorage.getItem("userId") || "";

  const accountName = `${firstName} ${lastName}`.trim() || "Пользователь";

 const kind = getRole();

  return (
    <div class="account-page">
      <Header />

      <main class="account">
        <div class="account__layout">
          <AccountMenu activeItem="account" />

          <div class="account__content">
            <section class="account-profile">
              <div class="account-profile__info">
                <div class="account-profile__avatar">
                  {firstName.charAt(0).toUpperCase() || "П"}
                </div>

                <div class="account-profile__text">
                  <h1 class="account-profile__name">
                    {accountName}
                  </h1>

                  <span class="account-profile__role">
                    {accountRoleLabels[kind]}
                  </span>
                </div>
              </div>

              <button class="account-profile__edit" type="button">
                Изменить
              </button>
            </section>

            <section class="account-details">
              <h2 class="account-details__title">
                Информация о пользователе
              </h2>

              <div class="account-details__row">
                <span>ID пользователя</span>
                <strong>{userId || "Не указан"}</strong>
              </div>

              <div class="account-details__row">
                <span>Имя</span>
                <strong>{firstName || "Не указано"}</strong>
              </div>

              <div class="account-details__row">
                <span>Фамилия</span>
                <strong>{lastName || "Не указана"}</strong>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
