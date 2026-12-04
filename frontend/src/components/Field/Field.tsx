import { Input } from "../Input/Input";
import "./Field.scss";

type FieldProps = {
  id: string;
  label: string;
  type?: "text" | "email" | "tel" | "password" | "number" | "search" | "url";
  placeholder?: string;
};

export function Field({ id, label, type = "text", placeholder }: FieldProps) {
  return (
    <div class="field">
      <label class="field__label" htmlFor={id}>
        {label}
      </label>
      <Input 
        id={id} 
        type={type as any} // <--- ДОБАВЬТЕ "as any" ВОТ СЮДА
        placeholder={placeholder} 
      />
    </div>
  );
}