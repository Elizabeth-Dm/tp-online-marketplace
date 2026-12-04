import { useState, useMemo } from "preact/hooks";
import type { ProductData, ProductKind } from "../../types.gen";
import { Header } from "../components/Header/Header";
import { Button } from "../components/Button/Button";
import { FavoriteCard } from "../components/FavoriteCard/FavoriteCard";
import crabImg from "../assets/images/краб.svg";
import figurineImg from "../assets/images/Фигурка.svg";
import memeImg from "../assets/images/мем.svg";
import lampImg from "../assets/images/Краб в подводжвном мире.svg";
import pawsImg from "../assets/images/Лапы.svg";
import setImg from "../assets/images/Набор.svg";
import "./CatalogPage.scss";

type CategoryFilter = "all" | ProductKind;

const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "Все товары" },
  { value: "collectible", label: "Коллекционное" },
  { value: "home", label: "Для дома и дачи" },
  { value: "electronic", label: "Электроника" },
  { value: "clothing", label: "Одежда" },
];

const mockProducts: ProductData[] = [
  {
    name: "Фигурка сувенирная «Краб»",
    description: "Коллекционная сувенирная фигурка ручной работы",
    kind: "collectible",
    status: "active",
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "Томские сувениры",
    photos: [crabImg],
    type: "auction",
    auctionEndDate: new Date(Date.now() + 2 * 24 * 3600_000 + 14 * 3600_000).toISOString(),
    bidsCount: 12,
    lastBidPrice: 4293,
  },
  {
    name: "Фигурки итальянские мемы",
    description: "Набор коллекционных мини-фигурок",
    kind: "collectible",
    status: "active",
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "Томские сувениры",
    photos: [memeImg],
    type: "auction",
    auctionEndDate: new Date(Date.now() + 18 * 3600_000).toISOString(),
    bidsCount: 3,
    lastBidPrice: 123,
  },
  {
    name: "Статуэтка «Краб»",
    description: "Декоративная статуэтка для интерьера",
    kind: "home",
    status: "active",
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "Томские сувениры",
    photos: [figurineImg],
    type: "default",
    price: 2150,
    rating: 4.5,
    reviewsCount: 14,
  },
  {
    name: "Лапы настоящей вязанки",
    description: "Тёплый вязаный аксессуар",
    kind: "clothing",
    status: "active",
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "Томские сувениры",
    photos: [pawsImg],
    type: "default",
    price: 3890,
    rating: 4.8,
    reviewsCount: 32,
  },
  {
    name: "Набор статуэток «Краб»",
    description: "Подарочный набор из трёх статуэток",
    kind: "collectible",
    status: "active",
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "Томские сувениры",
    photos: [setImg],
    type: "auction",
    auctionEndDate: new Date(Date.now() + 4 * 24 * 3600_000 + 5 * 3600_000).toISOString(),
    bidsCount: 7,
    lastBidPrice: 350,
  },
  {
    name: "Краб в подводном мире",
    description: "Декоративный ночник с подсветкой",
    kind: "electronic",
    status: "active",
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "Томские сувениры",
    photos: [lampImg],
    type: "default",
    price: 890,
    rating: 4.6,
    reviewsCount: 9,
  },
];

type SortOption = "newest" | "price-asc" | "price-desc" | "rating";

export function CatalogPage() {
  const query = new URLSearchParams(window.location.search).get("q")?.trim() ?? "";

  const [selectedKind, setSelectedKind] = useState<CategoryFilter>("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [isAuction, setIsAuction] = useState(true);
  const [isDefault, setIsDefault] = useState(true);

  const [appliedFilters, setAppliedFilters] = useState({
    kind: "all" as CategoryFilter,
    minPrice: "",
    maxPrice: "",
    isAuction: true,
    isDefault: true,
  });
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const handleApply = () => {
    setAppliedFilters({
      kind: selectedKind,
      minPrice,
      maxPrice,
      isAuction,
      isDefault,
    });
  };

  const handleReset = () => {
    setSelectedKind("all");
    setMinPrice("");
    setMaxPrice("");
    setIsAuction(true);
    setIsDefault(true);
    setAppliedFilters({
      kind: "all",
      minPrice: "",
      maxPrice: "",
      isAuction: true,
      isDefault: true,
    });
  };

  const filteredProducts = useMemo(() => {
    const getActualPrice = (item: ProductData) =>
      item.type === "auction" ? item.lastBidPrice : item.price;

    const result = mockProducts.filter((item) => {
      if (appliedFilters.kind !== "all" && item.kind !== appliedFilters.kind) {
        return false;
      }

      if (item.type === "auction" && !appliedFilters.isAuction) return false;
      if (item.type === "default" && !appliedFilters.isDefault) return false;

      const price = getActualPrice(item);
      if (appliedFilters.minPrice !== "" && price < Number(appliedFilters.minPrice)) {
        return false;
      }
      if (appliedFilters.maxPrice !== "" && price > Number(appliedFilters.maxPrice)) {
        return false;
      }

      return true;
    });

    if (sortBy === "newest") return result;

    return [...result].sort((a, b) => {
      if (sortBy === "price-asc") return getActualPrice(a) - getActualPrice(b);
      if (sortBy === "price-desc") return getActualPrice(b) - getActualPrice(a);
      if (sortBy === "rating") {
        const ratingA = a.type === "default" ? a.rating : 0;
        const ratingB = b.type === "default" ? b.rating : 0;
        return ratingB - ratingA;
      }
      return 0;
    });
  }, [appliedFilters, sortBy]);

  return (
    <div class="catalog-page">
      <Header />
      <main class="catalog">
        <div class="catalog__header">
          <div>
            <h1 class="catalog__title">Каталог</h1>
            <p class="catalog__subtitle">Найдено {filteredProducts.length} товаров</p>
          </div>

          <select
            class="catalog__sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.currentTarget.value as SortOption)}
          >
            <option value="newest">Сначала новые</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="rating">По рейтингу</option>
          </select>
        </div>

        <div class="catalog__layout">
          <aside class="catalog__filters">
            <h3 class="catalog__filter-title">Категории</h3>
            <ul class="catalog__list">
              {CATEGORIES.map(({ value, label }) => {
                const isActive = selectedKind === value;
                return (
                  <li key={value}>
                    <button
                      type="button"
                      class={`catalog__list-btn ${isActive ? "catalog__list-btn--active" : ""}`}
                      onClick={() => setSelectedKind(value)}
                    >
                      {isActive ? "●" : "○"} {label}
                    </button>
                  </li>
                );
              })}
            </ul>

            <h3 class="catalog__filter-title">Цена, ₽</h3>
            <div class="catalog__price-inputs">
              <input
                type="number"
                min="0"
                placeholder="от"
                value={minPrice}
                onInput={(e) => setMinPrice(e.currentTarget.value)}
              />
              <input
                type="number"
                min="0"
                placeholder="до"
                value={maxPrice}
                onInput={(e) => setMaxPrice(e.currentTarget.value)}
              />
            </div>

            <h3 class="catalog__filter-title">Тип сделки</h3>
            <label class="catalog__checkbox">
              <input
                type="checkbox"
                checked={isAuction}
                onChange={(e) => setIsAuction(e.currentTarget.checked)}
              />
              Аукцион
            </label>
            <label class="catalog__checkbox">
              <input
                type="checkbox"
                checked={isDefault}
                onChange={(e) => setIsDefault(e.currentTarget.checked)}
              />
              Купить сразу
            </label>

            <Button block class="catalog__apply-btn" onClick={handleApply}>
              Применить
            </Button>
            <button type="button" class="catalog__reset-btn" onClick={handleReset}>
              Сбросить фильтры
            </button>
          </aside>

          <div class="catalog__content">
            {filteredProducts.length === 0 ? (
              <div class="catalog__empty">
                <svg
                  class="catalog__empty-icon"
                  width="44"
                  height="44"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <h2 class="catalog__empty-title">Ничего не найдено</h2>
                {query ? (
                  <>
                    <p class="catalog__empty-text">По запросу «{query}» товаров нет</p>
                    <p class="catalog__empty-hint">Проверьте написание или сбросьте фильтры</p>
                  </>
                ) : (
                  <p class="catalog__empty-text">Попробуйте изменить или сбросить фильтры</p>
                )}
              </div>
            ) : (
              <div class="catalog__grid">
                {filteredProducts.map((product, index) => (
                  <FavoriteCard key={`${product.name}-${index}`} item={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}