
import { Header } from "../components/Header/Header";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import { account } from "../data/account";
import "./AccountPage.scss";

const accountRoleLabels = {
  admin: "Администратор",
  seller: "Продавец",
  buyer: "Покупатель",
};

export function AccountPage(_props: { path?: string }) {
  const accountName = `${account.firstName} ${account.lastName}`;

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
                  {account.firstName.charAt(0)}
                </div>

                <div class="account-profile__text">
                  <h1 class="account-profile__name">
                    {accountName}
                  </h1>

                  <span class="account-profile__role">
                    {accountRoleLabels[account.kind]}
                  </span>
                </div>
              </div>

              <button
                class="account-profile__edit"
                type="button"
              >
                Изменить
              </button>
            </section>

            <section class="account-details">
              <h2 class="account-details__title">
                Контактные данные
              </h2>

              <div class="account-details__row">
                <span>Email</span>
                <strong>{account.email}</strong>
              </div>

              <div class="account-details__row">
                <span>Адрес</span>
                <strong>{account.address}</strong>
              </div>

              <div class="account-details__row">
                <span>Телефон</span>
                <strong>{account.phoneNumber}</strong>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
