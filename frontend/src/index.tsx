import { render } from "preact";
import "./styles/index.scss";
import { LoginPage } from "./LoginPage/LoginPage";
import { BasketPage } from "./BasketPage/BasketPage";
import { ProductPage } from "./ProductPage/ProductPage";
import { AccountPage } from "./AccountPage/AccountPage";

function App() {
  const path = window.location.pathname.replace(/\/$/, "");

  if (path === "/basket") return <BasketPage />;
  if (path === "/product") return <ProductPage />;
  if (path === "/account") return <AccountPage />;
  return <LoginPage />;
}

render(<App />, document.getElementById("app")!);