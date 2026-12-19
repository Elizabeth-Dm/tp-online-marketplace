
import { useState } from "preact/hooks";
import { Header } from "../components/Header/Header";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import "./AccountPage.scss";

export function AccountPage() {
  const [firstName, setFirstName] = useState(
    localStorage.getItem("firstName") || "",
  );
  const [lastName, setLastName] = useState(
    localStorage.getItem("lastName") || "",
  );

  const [editMode, setEditMode] = useState(false);
  const [editedFirstName, setEditedFirstName] = useState(firstName);
  const [editedLastName, setEditedLastName] = useState(lastName);

  const userId = localStorage.getItem("userId") || "—";
  const role = localStorage.getItem("role") || "buyer";

  const roleLabel =
    role === "seller"
      ? "Продавец"
      : role === "admin"
        ? "Администратор"
        : "Покупатель";

  const fullName = `${firstName} ${lastName}`.trim() || "Пользователь";

  const handleEdit = () => {
    setEditedFirstName(firstName);
    setEditedLastName(lastName);
    setEditMode(true);
  };

  const handleCancel = () => {
    setEditedFirstName(firstName);
    setEditedLastName(lastName);
    setEditMode(false);
  };

  const handleSave = () => {
    const newFirstName = editedFirstName.trim();
    const newLastName = editedLastName.trim();

    if (!newFirstName || !newLastName) {
      alert("Заполните имя и фамилию");
      return;
    }

    localStorage.setItem("firstName", newFirstName);
    localStorage.setItem("lastName", newLastName);

    setFirstName(newFirstName);
    setLastName(newLastName);
    setEditMode(false);
  };

  return (
    <div class="account-page">
      <Header />

      <main class="account">
        <div class="account__layout">
          <AccountMenu activeItem="account" />

          <section class="account__content">
            <div class="account-profile">
              <div class="account-profile__info">
                <div class="account-profile__avatar">
                  {firstName.charAt(0).toUpperCase() || "П"}
                </div>

                <div class="account-profile__text">
                  <h1 class="account-profile__name">{fullName}</h1>
                  <p class="account-profile__role">{roleLabel}</p>
                </div>
              </div>

              {!editMode && (
                <button
                  class="account-profile__edit"
                  type="button"
                  onClick={handleEdit}
                >
                  Изменить
                </button>
              )}
            </div>

            <div class="account-details">
              <h2 class="account-details__title">Личные данные</h2>

              <div class="account-details__row">
                <span>ID пользователя</span>
                <span>{userId}</span>
              </div>

              <div class="account-details__row">
                <span>Имя</span>
                {editMode ? (
                  <input
                    class="account-details__input"
                    type="text"
                    value={editedFirstName}
                    onInput={(event) =>
                      setEditedFirstName(event.currentTarget.value)
                    }
                  />
                ) : (
                  <span>{firstName || "Не указано"}</span>
                )}
              </div>

              <div class="account-details__row">
                <span>Фамилия</span>
                {editMode ? (
                  <input
                    class="account-details__input"
                    type="text"
                    value={editedLastName}
                    onInput={(event) =>
                      setEditedLastName(event.currentTarget.value)
                    }
                  />
                ) : (
                  <span>{lastName || "Не указана"}</span>
                )}
              </div>

              {editMode && (
                <div class="account-details__actions">
                  <button
                    class="account-details__save"
                    type="button"
                    onClick={handleSave}
                  >
                    Сохранить
                  </button>

                  <button
                    class="account-details__cancel"
                    type="button"
                    onClick={handleCancel}
                  >
                    Отмена
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
