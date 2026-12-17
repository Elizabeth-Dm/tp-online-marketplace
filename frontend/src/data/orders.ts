import type { OrderData } from "../../types.gen";
// import coinsImg from "../assets/images/Монеты.svg";
// import candlestickImg from "../assets/images/Подсвечник.svg";
// import duckImg from "../assets/images/Уточка.svg";

export const orders: OrderData[] = [
  {
    id: 1042,
    productId: 1,
    productName: "Уточка в стиле барокко",
    productPrice: 4643,
    deliveryPrice: 0,
    address: "г. Томск, ул. Ленина, 1",
    phoneNumber: "+7 999 123-45-67",
    comment: "",
    creationDate: "2023-10-25",
    deliveryDate: "2023-10-28",
    status: "awaitPayment",
    sellerName: "Иван Иванов",
  },
  {
    id: 1038,
    productId: 2,
    productName: "Старинный подсвечник",
    productPrice: 3890,
    deliveryPrice: 0,
    address: "г. Томск, ул. Ленина, 1",
    phoneNumber: "+7 999 123-45-67",
    comment: "",
    creationDate: "2023-10-24",
    deliveryDate: "2023-10-26",
    status: "delivering",
    sellerName: "Петр Петров",
  },
  {
    id: 1031,
    productId: 3,
    productName: "Набор старинных монет",
    productPrice: 350,
    deliveryPrice: 0,
    address: "г. Томск, ул. Ленина, 1",
    phoneNumber: "+7 999 123-45-67",
    comment: "",
    creationDate: "2023-10-20",
    deliveryDate: "2023-10-23",
    status: "complete",
    sellerName: "Сидор Сидоров",
  },
];
