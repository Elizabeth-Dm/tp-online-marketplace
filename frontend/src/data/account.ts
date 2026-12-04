export interface Account {
  name: string;
  role: string;
  email: string;
  address: string;
  phone: string;
}

export const account: Account = {
  name: "Анастасия С.",
  role: "Покупатель",
  email: "anastasia@example.com",
  address: "г. Томск, ул. Лыткина, д. 10",
  phone: "+7 900 000-00-00",
};