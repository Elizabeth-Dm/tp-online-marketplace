import { type ComponentProps } from "preact";
import "./Button.scss";

// Мы берем все стандартные пропсы кнопки (onClick, type, disabled и т.д.) 
// и добавляем к ним свои: variant и block
type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "neutral";
  block?: boolean;
};

export function Button({
  variant = "primary",
  block = false,
  class: className = "",
  children,
  ...props // Сюда попадают onClick, type и всё остальное
}: ButtonProps) {
  const classes = ["btn", `btn--${variant}`, block && "btn--block", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button class={classes} {...props}>
      {children}
    </button>
  );
}