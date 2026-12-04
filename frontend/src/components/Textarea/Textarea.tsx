import { type ComponentProps } from "preact";
import "./Textarea.scss";

export function Textarea({ class: className = "", ...props }: ComponentProps<"textarea">) {
  return <textarea class={`textarea ${className}`} {...props} />;
}