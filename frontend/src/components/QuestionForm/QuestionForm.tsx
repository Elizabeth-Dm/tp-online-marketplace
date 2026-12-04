import { useState } from "preact/hooks";
import { Button } from "../Button/Button";
import { Input } from "../Input/Input";
import "./QuestionForm.scss";

type QuestionFormProps = {
  onSubmit: (text: string) => void;
};

export function QuestionForm({ onSubmit }: QuestionFormProps) {
  const [text, setText] = useState("");

  const handleSubmit = (event: Event) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    onSubmit(trimmed);
    setText("");
  };

  return (
    <form class="question-form" onSubmit={handleSubmit}>
      <Input
        class="question-form__input"
        type="text"
        placeholder="Задать вопрос продавцу"
        aria-label="Вопрос продавцу"
        value={text}
        onInput={(event) => setText(event.currentTarget.value)}
      />
      <Button type="submit" disabled={!text.trim()}>
        Отправить
      </Button>
    </form>
  );
}