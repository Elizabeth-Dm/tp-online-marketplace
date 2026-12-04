import "./Rating.scss";

const MAX_RATING = 5;

type RatingProps = {
  value: number;
  class?: string;
};

export function Rating({ value, class: className = "" }: RatingProps) {
  return (
    <div
      class={`rating ${className}`}
      role="img"
      aria-label={`Оценка: ${value} из ${MAX_RATING}`}
    >
      {Array.from({ length: MAX_RATING }, (_, i) => (
        <span class="rating__star" key={i}>
          {i < value ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}