export type Role = "buyer" | "seller";

export function getRole(): Role {
  try {
    return localStorage.getItem("role") === "seller" ? "seller" : "buyer";
  } catch {
    return "buyer";
  }
}