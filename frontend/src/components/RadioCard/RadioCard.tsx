import "./RadioCard.scss";

type RadioCardProps = {
  id: string;
  name: string;
  label: string;
  checked: boolean;
  onChange: (e: Event) => void;
};

export function RadioCard({ label, id, name, checked, onChange }: RadioCardProps) {
  return (
    <label class="radio-card" htmlFor={id}>
      <input 
        class="radio-card__input" 
        type="radio" 
        id={id} 
        name={name}
        checked={checked}
        onChange={onChange}
      />
      <span class="radio-card__dot" />
      <span class="radio-card__label">{label}</span>
    </label>
  );
}