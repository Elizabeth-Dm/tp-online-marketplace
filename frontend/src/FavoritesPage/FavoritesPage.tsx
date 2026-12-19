
import { useEffect, useState } from "preact/hooks";
import type { ProductData } from "../../types.gen";
import { Header } from "../components/Header/Header";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import { FavoriteCard } from "../components/FavoriteCard/FavoriteCard";
import { getProductById } from "../api/methods/products";
import {
  getFavoriteIds,
  removeFromFavorites,
} from "../utils/productIds";
import "./FavoritesPage.scss";

export function FavoritesPage(_props: { path?: string }) {
  const [items, setItems] = useState<ProductData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadFavorites() {
      setIsLoading(true);
      setLoadError(false);

      try {
        const ids = getFavoriteIds();

        const responses = await Promise.all(
          ids.map((id) => getProductById(id)),
        );

        if (!isMounted) return;

        const products = responses
          .map((response) => response.data)
          .filter((product): product is ProductData => Boolean(product));

        setItems(products);

        // Удаляем ID товаров, которых больше нет на сервере.
        const validIds = products.map((product) => product.id);

        ids
          .filter((id) => !validIds.includes(id))
          .forEach(removeFromFavorites);
      } catch (error) {
        console.error("Ошибка загрузки избранного:", error);

        if (isMounted) {
          setLoadError(true);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadFavorites();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleRemove = (id: number) => {
    removeFromFavorites(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div class="favorites-page">
      <Header />

      <main class="favorites">
        <div class="favorites__layout">
          <AccountMenu activeItem="favorites" />

          <div class="favorites__content">
            <div class="favorites__heading">
              <h1 class="favorites__title">Избранное</h1>
              <p class="favorites__subtitle">
                {items.length} товара
              </p>
            </div>

            {isLoading ? (
              <div class="favorites__message">Загрузка...</div>
            ) : loadError ? (
              <div class="favorites__message">
                Не удалось загрузить избранное. Попробуйте позже.
              </div>
            ) : items.length === 0 ? (
              <div class="favorites__message">
                В избранном пока нет товаров
              </div>
            ) : (
              <div class="favorites__grid">
                {items.map((item) => (
                  <div class="favorites__item" key={item.id}>
                    <FavoriteCard item={item} />

                    <button
                      class="favorites__remove"
                      type="button"
                      onClick={() => handleRemove(item.id)}
                    >
                      Удалить из избранного
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
