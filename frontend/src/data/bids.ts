import type { ProductBid } from "../../types.gen";

export const initialProductBids: Record<number, ProductBid[]> = {
  1: [
    { amount: 4293, userFirstName: "Альберт", userLastName: "У.", userId: 10 },
    { amount: 3953, userFirstName: "Матвей", userLastName: "А.", userId: 11 },
    { amount: 3409, userFirstName: "Андрей", userLastName: "К.", userId: 12 },
    { amount: 2952, userFirstName: "Иван", userLastName: "И.", userId: 13 },
    { amount: 2600, userFirstName: "Ольга", userLastName: "С.", userId: 14 },
    { amount: 2300, userFirstName: "Мария", userLastName: "Л.", userId: 15 },
    { amount: 2100, userFirstName: "Дмитрий", userLastName: "П.", userId: 16 },
  ],
};