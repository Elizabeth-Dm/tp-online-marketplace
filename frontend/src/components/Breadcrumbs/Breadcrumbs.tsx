import "./Breadcrumbs.scss";

type BreadcrumbsProps = {
  items: string[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav class="breadcrumbs" aria-label="Навигация по каталогу">
      <ol class="breadcrumbs__list">
        {items.map((item, index) => (
          <li
            class="breadcrumbs__item"
            key={item}
            aria-current={index === items.length - 1 ? "page" : undefined}
          >
            {item}
          </li>
        ))}
      </ol>
    </nav>
  );
}