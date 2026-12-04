import "./AccountMenu.scss";

export type AccountMenuItem =
  | "account"
  | "orders"
  | "favorites"
  | "basket"
  | "notifications";

interface AccountMenuProps {
  activeItem: AccountMenuItem;
}

const menuItems = [
  { id: "account", label: "Личный кабинет", href: "/account" },
  { id: "orders", label: "Мои заказы", href: "/account/orders" },
  { id: "favorites", label: "Избранное", href: "/account/favorites" },
  { id: "basket", label: "Корзина", href: "/basket" },
  {
    id: "notifications",
    label: "Уведомления",
    href: "/account/notifications",
  },
] as const;

export function AccountMenu({ activeItem }: AccountMenuProps) {
  return (
    <aside class="account-menu">
      <nav class="account-menu__nav">
        {menuItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            class={`account-menu__item ${
              activeItem === item.id ? "account-menu__item--active" : ""
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div class="account-menu__divider" />

      <a href="/login" class="account-menu__logout">
        Выйти
      </a>
    </aside>
  );
}