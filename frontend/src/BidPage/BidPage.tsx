import { useState, useEffect } from "preact/hooks";
import { Header } from "../components/Header/Header";
import { Button } from "../components/Button/Button";
import { getProductBids, makeBidToProduct } from "../api/methods/bids";
import { productCard } from "../data/productCard";
import type { ProductBid } from "../../types.gen";
import "./BidPage.scss";

interface Bid extends ProductBid {
  name: string;
  timeAgo: string;
  isMine: boolean;
}

const AUCTION_END = Date.now() + ((2 * 60 + 14) * 60 + 36) * 1000;
const QUICK_ADD = [100, 500, 1000];

const BID_TIMES = [
  "только что",
  "3 мин назад",
  "11 мин назад",
  "25 мин назад",
  "1 ч назад",
  "2 ч назад",
  "3 ч назад",
];

const getMinBid = (price: number) =>
  Math.round((price * 1.025) / 100) * 100;

const rub = (value: number) =>
  `${value.toLocaleString("ru-RU")} ₽`;

const pad = (n: number) => String(n).padStart(2, "0");

const formatTimeLeft = (ms: number) => {
  const total = Math.floor(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
};

const getCurrentUserId = () => {
  const savedUserId = Number(localStorage.getItem("userId"));

  if (savedUserId) {
    return savedUserId;
  }

  // Временные ID соответствуют фиктивным пользователям из account.ts.
  return localStorage.getItem("role") === "seller" ? 1 : 2;
};

const mapBids = (productBids: ProductBid[], userId: number): Bid[] => {
  return productBids.map((bid, index) => {
    const isMine = bid.userId === userId;

    const name = isMine
      ? "Вы"
      : `${bid.userFirstName} ${bid.userLastName.charAt(0)}.`;

    return {
      ...bid,
      name,
      timeAgo: BID_TIMES[index] ?? `${index + 1} ч назад`,
      isMine,
    };
  });
};

export function BidPage() {
  const productId =
    Number(new URLSearchParams(window.location.search).get("productId")) ||
    productCard.id;

  const userId = getCurrentUserId();

  const [bids, setBids] = useState<Bid[]>([]);
  const [amount, setAmount] = useState(getMinBid(productCard.price));
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(
    Math.max(0, AUCTION_END - Date.now()),
  );

  useEffect(() => {
    let isMounted = true;

    getProductBids(productId)
      .then((response) => {
        if (isMounted) {
          setBids(mapBids(response.data, userId));
        }
      })
      .catch(() => {
        if (isMounted) {
          setError("Не удалось загрузить ставки");
        }
      });

    return () => {
      isMounted = false;
    };
  }, [productId, userId]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimeLeft(Math.max(0, AUCTION_END - Date.now()));
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const currentPrice = bids[0]?.amount ?? productCard.price;
  const minBid = getMinBid(currentPrice);
  const amountText = amount ? amount.toLocaleString("ru-RU") : "";

  const handleAmountInput = (e: Event) => {
    const digits = (e.currentTarget as HTMLInputElement).value.replace(
      /\D/g,
      "",
    );

    setAmount(digits ? Number(digits) : 0);
    setError("");
  };

  const handleQuickAdd = (value: number) => {
    setAmount((prev) => prev + value);
    setError("");
  };

  const handleSubmit = async () => {
    if (timeLeft <= 0) {
      setError("Аукцион завершён");
      return;
    }

    if (bids[0]?.isMine) {
      setError("Ваша ставка уже лидирует");
      return;
    }

    if (amount < minBid) {
      setError(`Минимальная ставка — ${rub(minBid)}`);
      return;
    }

    try {
      await makeBidToProduct(productId, {
        amount,
        userId,
      });

      const response = await getProductBids(productId);

      setBids(mapBids(response.data, userId));
      setAmount(getMinBid(amount));
      setError("");
    } catch {
      setError("Не удалось отправить ставку. Попробуйте ещё раз.");
    }
  };

  return (
    <div class="bid-page">
      <Header />

      <main class="bid-main">
        <section class="bid">
          <a href="/product" class="bid__back">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            К товару
          </a>

          <h1 class="bid__title">Ваша ставка</h1>

          <div class="bid__top">
            <div class="bid__controls">
              <label class="bid__field">
                <input
                  class="bid__input"
                  type="text"
                  inputMode="numeric"
                  value={amountText}
                  style={{
                    width: `${Math.max(amountText.length, 1) + 1}ch`,
                  }}
                  onInput={handleAmountInput}
                />
                <span class="bid__currency">₽</span>
              </label>

              {QUICK_ADD.map((value) => (
                <button
                  key={value}
                  type="button"
                  class="bid__chip"
                  onClick={() => handleQuickAdd(value)}
                >
                  +{value.toLocaleString("ru-RU")} ₽
                </button>
              ))}
            </div>

            <div class="bid__price-box">
              <span class="bid__price-label">Текущая цена</span>
              <span class="bid__price">{rub(currentPrice)}</span>
              <span class="bid__timer">
                {timeLeft > 0
                  ? `Осталось ${formatTimeLeft(timeLeft)}`
                  : "Аукцион завершён"}
              </span>
            </div>
          </div>

          <Button
            variant="primary"
            class="bid__submit"
            onClick={handleSubmit}
          >
            Сделать ставку
          </Button>

          {error && <p class="bid__error">{error}</p>}

          <p class="bid__note">
            Минимальная ставка — {rub(minBid)}
          </p>

          <p class="bid__note">
            Ставку нельзя отменить. Вы принимаете{" "}
            <a href="/offer" class="bid__link">
              условия оферты
            </a>
          </p>
        </section>

        <section class="bids">
          <h2 class="bids__title">Последние ставки</h2>

          <div class="bids__scroll">
            <ul class="bids__list">
              {bids.map((bid, index) => (
                <li
                  key={`${bid.userId}-${index}`}
                  class={`bids__item ${
                    index === 0 ? "bids__item--leader" : ""
                  }`}
                >
                  <span class="bids__avatar">
                    {bid.name[0]}
                  </span>

                  <div class="bids__who">
                    <span class="bids__name">{bid.name}</span>
                    <span class="bids__time">{bid.timeAgo}</span>
                  </div>

                  <span class="bids__amount">
                    {rub(bid.amount)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}