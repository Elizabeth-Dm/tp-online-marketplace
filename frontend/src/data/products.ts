import type { DefaultProductData } from "../../types.gen";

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
    image: "",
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
    image: "",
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
    image: "",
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