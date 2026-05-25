"use client";

import { Question } from "@/lib/questions";

interface QuizQuestionProps {
  question: Question;
  selectedAnswer: number | null;
  isRevealed: boolean;
  onSelect: (index: number) => void;
}

export default function QuizQuestion({
  question,
  selectedAnswer,
  isRevealed,
  onSelect,
}: QuizQuestionProps) {
  const optionLabels = ["A", "B", "C", "D"];

  return (
    <div className="quiz-question" id={`question-${question.id}`}>
      <h3 className="quiz-question__text">{question.question}</h3>
      <div className="quiz-options">
        {question.options.map((option, index) => {
          let stateClass = "";
          if (isRevealed) {
            if (index === question.correctAnswer) {
              stateClass = "quiz-option--correct";
            } else if (index === selectedAnswer) {
              stateClass = "quiz-option--incorrect";
            } else {
              stateClass = "quiz-option--dimmed";
            }
          } else if (index === selectedAnswer) {
            stateClass = "quiz-option--selected";
          }

          return (
            <button
              key={index}
              onClick={() => onSelect(index)}
              disabled={isRevealed}
              className={`group quiz-option ${stateClass}`}
              id={`option-${question.id}-${index}`}
            >
              <span className="quiz-option__label">
                {optionLabels[index]}
              </span>
              <span className="quiz-option__text">{option}</span>
              {isRevealed && index === question.correctAnswer && (
                <span className="quiz-option__icon">✓</span>
              )}
              {isRevealed &&
                index === selectedAnswer &&
                index !== question.correctAnswer && (
                  <span className="quiz-option__icon quiz-option__icon--wrong">
                    ✗
                  </span>
                )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
