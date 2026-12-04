export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
}

export interface Question {
  id: number;
  author: string;
  text: string;
  answer: string;
}

export interface ProductCardData {
  id: number;
  name: string;
  price: number;
  bidsCount: number;
  endsInSeconds: number;
  seller: string;
  breadcrumbs: string[];
  description: string[];
  images: string[];
  reviews: Review[];
  questions: Question[];
}

export const productCard: ProductCardData = {
  id: 1,
  name: "Фигурка сувенирная «Краб»",
  price: 4293,
  bidsCount: 12,
  endsInSeconds: 8076,
  seller: "Томские сувениры",
  breadcrumbs: ["Каталог", "Коллекционки", "Фигурка сувенирная «Краб»"],
  description: [
    "Сувенирная фигурка краба из керамики, ручная роспись.",
    "Размер 12×9 см, вес 240 г. Состояние: новое.",
    "Доставка по России, отправка в течение 2 дней.",
  ],
  images: ["", "", ""],
  reviews: [
    {
      id: 1,
      author: "Руслан Б.",
      rating: 5,
      text: "Прекрасная фигурка. Поставил рядом с компьютером и пишу код на Rust",
    },
    {
      id: 2,
      author: "Евгений Ж.",
      rating: 1,
      text: "Хотел поставить рядом со статуэткой удава, но краб клешнями столкнул её с полки",
    },
  ],
  questions: [
    {
      id: 1,
      author: "Иван И.",
      text: "Есть ли гарантия на роспись?",
      answer: "роспись стойкая, гарантия 14 дней.",
    },
    {
      id: 2,
      author: "Ольга С.",
      text: "Можно ли забрать самовывозом?",
      answer: "да, в Томске по договорённости.",
    },
  ],
};