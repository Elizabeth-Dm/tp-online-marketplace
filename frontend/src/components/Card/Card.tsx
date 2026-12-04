import { type ComponentProps } from "preact";
import "./Card.scss";

type CardProps = ComponentProps<"section">;

export function Card({ class: className = "", children, ...props }: CardProps) {
  return (
    <section class={`card ${className}`} {...props}>
      {children}
    </section>
  );
}