import { useState, useEffect } from "preact/hooks";
import { Header } from "../components/Header/Header";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import { FavoriteCard } from "../components/FavoriteCard/FavoriteCard";
import { getFavorites } from "../api/methods/favorites";
import type { ProductData } from "../../types.gen";
import "./FavoritesPage.scss";

export function FavoritesPage(_props: { path?: string }) {
  const [items, setItems] = useState<ProductData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getFavorites()
      .then((data) => {
        setItems(data.data);
      })
      .catch((error) => {
        console.error("Ошибка загрузки избранного:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <div class="favorites-page">
      <Header />

      <main class="favorites">
        <div class="favorites__layout">
          <AccountMenu activeItem="favorites" />

          <div class="favorites__content">
            <div class="favorites__heading">
              <h1 class="favorites__title">Избранное</h1>
              <p class="favorites__subtitle">{items.length} товара</p>
            </div>

            {isLoading ? (
              <div class="favorites__message">Загрузка...</div>
            ) : (
              <div class="favorites__grid">
                {items.map((item, index) => (
                  <FavoriteCard key={item.name || index} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
