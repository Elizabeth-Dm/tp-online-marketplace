import type { ProductData } from "../../types.gen";
import crabImg from "../assets/images/краб.svg";
import figurineImg from "../assets/images/Фигурка.svg";
import setImg from "../assets/images/Набор.svg";

export type SellerListing = ProductData & { id: number };

export interface Bid {
  id: number;
  bidder: string;
  amount: number;
  date: string;
}

export const sellerListings: SellerListing[] = [
  {
    id: 1,
    name: "Фигурка сувенирная «Краб»",
    description: "Коллекционная сувенирная фигурка ручной работы",
    kind: "collectible",
    status: "active",
    questions: [],
    sellerAvatarUrl: crabImg,
    sellerName: "Томские сувениры",
    photos: [crabImg],
    type: "auction",
    auctionEndDate: "2026-12-25T18:00:00.000Z",
    bidsCount: 3,
    lastBidPrice: 4293,
  },
  {
    id: 2,
    name: "Статуэтка «Краб»",
    description: "Декоративная статуэтка для интерьера",
    kind: "home",
    status: "active",
    questions: [],
    sellerAvatarUrl: crabImg,
    sellerName: "Томские сувениры",
    photos: [figurineImg],
    type: "default",
    price: 2150,
    rating: 4.5,
    reviewsCount: 14,
  },
  {
    id: 3,
    name: "Набор статуэток «Краб»",
    description: "Подарочный набор из трёх статуэток",
    kind: "collectible",
    status: "active",
    questions: [],
    sellerAvatarUrl: crabImg,
    sellerName: "Томские сувениры",
    photos: [setImg],
    type: "auction",
    auctionEndDate: "2026-12-28T12:00:00.000Z",
    bidsCount: 7,
    lastBidPrice: 350,
  },
];

export const listingBids: Bid[] = [
  { id: 1, bidder: "Руслан Б.", amount: 4293, date: "18.12.2026 14:32" },
  { id: 2, bidder: "Евгений Ж.", amount: 4100, date: "18.12.2026 12:05" },
  { id: 3, bidder: "Анна К.", amount: 3900, date: "17.12.2026 20:41" },
];