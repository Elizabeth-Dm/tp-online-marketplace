import "./Avatar.scss";

type AvatarProps = {
  letter: string;
  size?: "sm" | "md";
  class?: string;
};

export function Avatar({ letter, size = "md", class: className = "" }: AvatarProps) {
  return (
    <span class={`avatar avatar--${size} ${className}`} aria-hidden="true">
      {letter}
    </span>
  );
}