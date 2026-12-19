
const BASKET_KEY = "basketProductIds";
const FAVORITES_KEY = "favoriteProductIds";

function getIds(key: string): number[] {
  try {
    const value = localStorage.getItem(key);

    if (!value) return [];

    const parsed: unknown = JSON.parse(value);

    if (!Array.isArray(parsed)) return [];

    return [...new Set(
      parsed.filter(
        (id): id is number =>
          typeof id === "number" && Number.isInteger(id) && id > 0,
      ),
    )];
  } catch {
    return [];
  }
}

function saveIds(key: string, ids: number[]): void {
  localStorage.setItem(key, JSON.stringify([...new Set(ids)]));
}

// Корзина
export function getBasketIds(): number[] {
  return getIds(BASKET_KEY);
}

export function addToBasket(id: number): void {
  saveIds(BASKET_KEY, [...getBasketIds(), id]);
}

export function removeFromBasket(id: number): void {
  saveIds(
    BASKET_KEY,
    getBasketIds().filter((itemId) => itemId !== id),
  );
}

// Избранное
export function getFavoriteIds(): number[] {
  return getIds(FAVORITES_KEY);
}

export function addToFavorites(id: number): void {
  saveIds(FAVORITES_KEY, [...getFavoriteIds(), id]);
}

export function removeFromFavorites(id: number): void {
  saveIds(
    FAVORITES_KEY,
    getFavoriteIds().filter((itemId) => itemId !== id),
  );
}

export function toggleFavorite(id: number): void {
  const ids = getFavoriteIds();

  if (ids.includes(id)) {
    removeFromFavorites(id);
  } else {
    addToFavorites(id);
  }
}
