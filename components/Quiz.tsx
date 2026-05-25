"use client";

import { useState, useCallback } from "react";
import { questions } from "@/lib/questions";
import QuizQuestion from "./QuizQuestion";
import ScoreResult from "./ScoreResult";

type QuizState = "idle" | "in-progress" | "completed";

export default function Quiz() {
  const [state, setState] = useState<QuizState>("idle");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [fadeClass, setFadeClass] = useState("quiz-fade-in");

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const isPerfectScore = score === totalQuestions;

  const startQuiz = useCallback(() => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsRevealed(false);
    setFadeClass("quiz-fade-in");
    setState("in-progress");
  }, []);

  const handleSelect = useCallback(
    (optionIndex: number) => {
      if (isRevealed) return;
      setSelectedAnswer(optionIndex);
      setIsRevealed(true);

      if (optionIndex === currentQuestion.correctAnswer) {
        setScore((prev) => prev + 1);
      }
    },
    [isRevealed, currentQuestion]
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= totalQuestions) {
      setState("completed");
      return;
    }

    setFadeClass("quiz-fade-out");
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsRevealed(false);
      setFadeClass("quiz-fade-in");
    }, 250);
  }, [currentIndex, totalQuestions]);

  /* ── Idle State ── */
  if (state === "idle") {
    return (
      <section className="quiz-container" id="quiz-section">
        <div className="quiz-intro">
          <div className="quiz-intro__icon">🎓</div>
          <h2 className="quiz-intro__title">English Grammar Assessment</h2>
          <p className="quiz-intro__subtitle">
            Prove your mastery of English grammar. Score a perfect{" "}
            <strong>10/10</strong> to earn your on-chain Proof of Knowledge
            certificate.
          </p>
          <div className="quiz-intro__details">
            <div className="quiz-intro__detail">
              <span className="quiz-intro__detail-icon">📝</span>
              <span>{totalQuestions} Questions</span>
            </div>
            <div className="quiz-intro__detail">
              <span className="quiz-intro__detail-icon">🎯</span>
              <span>100% Required</span>
            </div>
            <div className="quiz-intro__detail">
              <span className="quiz-intro__detail-icon">⛓️</span>
              <span>On-Chain Certificate</span>
            </div>
          </div>
          <button
            onClick={startQuiz}
            className="btn btn--primary btn--lg"
            id="start-quiz-btn"
          >
            Begin Assessment
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>
    );
  }

  /* ── Completed State ── */
  if (state === "completed") {
    return (
      <ScoreResult
        score={score}
        total={totalQuestions}
        isPerfect={isPerfectScore}
        onRetry={startQuiz}
      />
    );
  }

  /* ── In-Progress State ── */
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <section className="quiz-container" id="quiz-section">
      <div className="quiz-header">
        <div className="quiz-header__info">
          <span className="quiz-header__counter">
            Question {currentIndex + 1}
            <span className="quiz-header__total"> / {totalQuestions}</span>
          </span>
          <span className="quiz-header__topic">{currentQuestion.topic}</span>
        </div>
        <div className="quiz-progress">
          <div
            className="quiz-progress__bar"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className={fadeClass}>
        <QuizQuestion
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          isRevealed={isRevealed}
          onSelect={handleSelect}
        />
      </div>

      {isRevealed && (
        <div className="quiz-actions quiz-fade-in">
          <div className="quiz-feedback">
            {selectedAnswer === currentQuestion.correctAnswer ? (
              <span className="quiz-feedback--correct">✓ Correct!</span>
            ) : (
              <span className="quiz-feedback--incorrect">
                ✗ The correct answer is:{" "}
                <strong>
                  {currentQuestion.options[currentQuestion.correctAnswer]}
                </strong>
              </span>
            )}
          </div>
          <button
            onClick={handleNext}
            className="btn btn--primary"
            id="next-question-btn"
          >
            {currentIndex + 1 >= totalQuestions
              ? "View Results"
              : "Next Question"}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
