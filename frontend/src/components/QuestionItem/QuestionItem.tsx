import { type Question } from "../../data/productCard";
import "./QuestionItem.scss";

type QuestionItemProps = {
  question: Question;
};

export function QuestionItem({ question }: QuestionItemProps) {
  return (
    <article class="question-item">
      <span class="question-item__author">{question.author}</span>
      <h3 class="question-item__text">{question.text}</h3>
      {question.answer && (
        <p class="question-item__answer">Продавец: {question.answer}</p>
      )}
    </article>
  );
}