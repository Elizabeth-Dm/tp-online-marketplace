import type { DefaultProductData } from "../../types.gen";
import krokImg from "../assets/images/крок.svg";
import memeImg from "../assets/images/мем.svg";
import tralImg from "../assets/images/трал.svg";

export interface Product extends DefaultProductData {
  id: number;
  quantity: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Фигурки итальянские мемы",
    description: "Коллекционная фигурка",
    price: 123,
    quantity: 1,
    image: memeImg,
    kind: "collectible",
    photos: [],
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "",
    status: "active",
    rating: 0,
    reviewsCount: 0,
  },
  {
    id: 2,
    name: "Фигурка Бомбардиро Крокодило",
    description: "Коллекционная фигурка",
    price: 250,
    quantity: 1,
    image: krokImg,
    kind: "collectible",
    photos: [],
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "",
    status: "active",
    rating: 0,
    reviewsCount: 0,
  },
  {
    id: 3,
    name: "Фигурка Тралалело Тралала",
    description: "Коллекционная фигурка",
    price: 180,
    quantity: 2,
    image: tralImg,
    kind: "collectible",
    photos: [],
    questions: [],
    sellerAvatarUrl: "",
    sellerName: "",
    status: "active",
    rating: 0,
    reviewsCount: 0,
  },
];