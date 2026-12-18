import { type ComponentProps } from "preact";
import "./Button.scss";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "neutral";
  block?: boolean;
};

export function Button({
  variant = "primary",
  block = false,
  class: className = "",
  children,
  ...props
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
