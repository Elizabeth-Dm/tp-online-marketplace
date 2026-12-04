import { useCountdown } from "../../hooks/useCountdown";
import { formatPrice } from "../../utils/formatPrice";
import { pluralize } from "../../utils/pluralize";
import "./AuctionPanel.scss";

type AuctionPanelProps = {
  price: number;
  bidsCount: number;
  endsInSeconds: number;
};

export function AuctionPanel({ price, bidsCount, endsInSeconds }: AuctionPanelProps) {
  const timeLeft = useCountdown(endsInSeconds);

  return (
    <div class="auction-panel">
      <div class="auction-panel__column">
        <span class="auction-panel__label">Текущая цена</span>
        <span class="auction-panel__price">{formatPrice(price)}</span>
        <span class="auction-panel__bids">
          {bidsCount} {pluralize(bidsCount, ["ставка", "ставки", "ставок"])}
        </span>
      </div>

      <div class="auction-panel__column auction-panel__column--end">
        <span class="auction-panel__label">Торги заканчиваются через</span>
        <time class="auction-panel__timer">{timeLeft}</time>
      </div>
    </div>
  );
}