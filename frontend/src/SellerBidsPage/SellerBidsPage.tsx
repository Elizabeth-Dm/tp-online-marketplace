import { useEffect, useState } from "preact/hooks";
import { Header } from "../components/Header/Header";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";
import { Button } from "../components/Button/Button";
import type { Bid, SellerListing } from "../data/seller";
import "../styles/seller.scss";
import { getProductBids } from "../api/methods/bids";
import { getProductById } from "../api/methods/products";

export function SellerBidsPage(_props: { path?: string }) {
  const id = Number(new URLSearchParams(window.location.search).get("id") ?? 0);

  const [listing, setListing] = useState<SellerListing | null>(null);
  const [bids, setBids] = useState<Bid[]>([]);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    getProductById(id).then((response) => setListing(response.data));
    getProductBids(id).then((response) => setBids(response.data));
  }, []);

  const handleConfirm = async () => {
    // await confirmDeal(id);
    setConfirmed(true);
  };

  const topBid = bids.reduce((max, bid) => (bid.amount > max ? bid.amount : max), 0);

  return (
    <div class="seller-page">
      <Header />

      <main class="seller">
        <div class="seller__layout">
          <AccountMenu activeItem="listings" />

          <div class="seller__content">
            <h1 class="seller__title">Ставки</h1>
            {listing && <p class="seller__subtitle">{listing.name}</p>}

            <div class="seller-bids">
              {bids.map((bid) => (
                <div
                  class={`seller-bids__row ${bid.amount === topBid ? "seller-bids__row--top" : ""}`}
                  key={bid.id}
                >
                  <span class="seller-bids__bidder">{bid.bidder}</span>
                  <span class="seller-bids__date">{bid.date}</span>
                  <strong class="seller-bids__amount">{bid.amount} ₽</strong>
                </div>
              ))}
            </div>

            {confirmed ? (
              <p class="seller__success">Сделка подтверждена</p>
            ) : (
              <div class="seller-bids__actions">
                <Button
                  variant="secondary"
                  onClick={() => (window.location.href = "/seller")}
                >
                  Назад
                </Button>
                <Button onClick={handleConfirm}>Подтвердить сделку</Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
