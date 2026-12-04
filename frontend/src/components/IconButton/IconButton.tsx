import { type ComponentProps } from "preact";
import "./IconButton.scss";

type IconButtonProps = ComponentProps<"button"> & {
  label: string;
  active?: boolean;
};

export function IconButton({
  label,
  active = false,
  class: className = "",
  children,
  ...props
}: IconButtonProps) {
  const classes = ["icon-button", active && "icon-button--active", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" class={classes} aria-label={label} {...props}>
      {children}
    </button>
  );
}