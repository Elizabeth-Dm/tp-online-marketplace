import { type ComponentProps } from "preact";
import { Input } from "../Input/Input";
import "./Field.scss";

type FieldProps = ComponentProps<typeof Input> & {
  id: string;
  label: string;
};

export function Field({ id, label, class: className = "", ...props }: FieldProps) {
  return (
    <div class={`field ${className}`}>
      <label class="field__label" for={id}>
        {label}
      </label>
      <Input id={id} {...props} />
    </div>
  );
}