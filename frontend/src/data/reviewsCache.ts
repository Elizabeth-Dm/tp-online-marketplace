import type { ReviewData } from "../../types.gen";
import { productCard } from "./productCard";

const STORAGE_KEY = "reviews-cache";

type ReviewsMap = Record<number, ReviewData[]>;

function readCache(): ReviewsMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ReviewsMap) : {};
  } catch {
    return {};
  }
}

function writeCache(cache: ReviewsMap) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    return;
  }
}

export function getReviews(productId: number): ReviewData[] {
  const initial = productId === productCard.id ? productCard.reviews : [];
  return readCache()[productId] ?? initial;
}

export function addReview(
  productId: number,
  data: ReviewData,
): ReviewData[] {
  const cache = readCache();
  const updated = [{ ...data, id: Date.now() }, ...getReviews(productId)];
  cache[productId] = updated;
  writeCache(cache);
  return updated;
}
