import type { ProductData } from "../../types.gen";
import crabImg from "../assets/images/краб.svg";
import memeImg from "../assets/images/мем.svg";
import boaImg from "../assets/images/Удав.svg";

export const favorites: ProductData[] = [
  {
    id:1,
    name: "Фигурка сувенирная «Краб»",
    description: "Коллекционная фигурка",
    kind: "collectible",
    photos: [crabImg],
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "Продавец",
    status: "auction",
    type: "auction",
    auctionEndDate: "2023-11-01T12:00:00Z",
    bidsCount: 5,
    lastBidPrice: 4293,
  },
  {
    id:2,
    name: "Фигурки итальянские мемы",
    description: "Коллекционная фигурка",
    kind: "collectible",
    photos: [memeImg],
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "Продавец",
    status: "active",
    type: "default",
    price: 123,
    rating: 4.7,
    reviewsCount: 10,
  },
  {
    id:3,
    name: "Статуэтка «Удав»",
    description: "Коллекционная фигурка",
    kind: "collectible",
    photos: [boaImg],
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "Продавец",
    status: "auction",
    type: "auction",
    auctionEndDate: "2023-11-01T12:00:00Z",
    bidsCount: 2,
    lastBidPrice: 2150,
  },
];