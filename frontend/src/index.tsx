import { render } from "preact";
import "./styles/index.scss";
import { LoginPage } from "./LoginPage/LoginPage";
import { BasketPage } from "./BasketPage/BasketPage";
import { ProductPage } from "./ProductPage/ProductPage";
import { AccountPage } from "./AccountPage/AccountPage";
import { CheckoutPage } from "./CheckoutPage/CheckoutPage";
import { OrdersPage } from "./OrdersPage/OrdersPage";
import { PaymentPage } from "./PaymentPage/PaymentPage";
import { SuccessPage } from "./SuccessPage/SuccessPage";
import { NotFoundPage } from "./NotFoundPage/NotFoundPage";
import { FavoritesPage } from "./FavoritesPage/FavoritesPage";

function App() {
  const path = window.location.pathname.replace(/\/$/, "");

  if (path === "" || path === "/login") return <LoginPage />;
  if (path === "/basket") return <BasketPage />;
  if (path === "/product") return <ProductPage />;
  if (path === "/account") return <AccountPage />;
  if (path === "/checkout") return <CheckoutPage />;
  if (path === "/account/orders") return <OrdersPage />;
  if (path === "/payment") return <PaymentPage />;
  if (path === "/success") return <SuccessPage />;
<<<<<<< HEAD

=======
  if (path === "/account/favorites") return <FavoritesPage />;
  
>>>>>>> feat/selected
  return <NotFoundPage />;
}

render(<App />, document.getElementById("app")!);