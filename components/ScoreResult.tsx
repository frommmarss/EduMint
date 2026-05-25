"use client";

import { useEffect, useRef } from "react";
import MintButton from "./MintButton";

interface ScoreResultProps {
  score: number;
  total: number;
  isPerfect: boolean;
  onRetry: () => void;
}

export default function ScoreResult({
  score,
  total,
  isPerfect,
  onRetry,
}: ScoreResultProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* ── Confetti effect on perfect score ── */
  useEffect(() => {
    if (!isPerfect || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = [
      "#6366f1",
      "#8b5cf6",
      "#a78bfa",
      "#34d399",
      "#fbbf24",
      "#f472b6",
      "#38bdf8",
    ];

    interface Particle {
      x: number;
      y: number;
      w: number;
      h: number;
      color: string;
      vx: number;
      vy: number;
      rotation: number;
      rotationSpeed: number;
      opacity: number;
    }

    const particles: Particle[] = Array.from({ length: 150 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3,
      vy: Math.random() * 3 + 2,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      opacity: 1,
    }));

    let animationId: number;
    let frame = 0;

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        if (frame > 120) p.opacity -= 0.008;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (particles.some((p) => p.opacity > 0)) {
        animationId = requestAnimationFrame(animate);
      }
    }

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [isPerfect]);

  const percentage = Math.round((score / total) * 100);

  return (
    <section className="quiz-container quiz-fade-in" id="result-section">
      {isPerfect && (
        <canvas
          ref={canvasRef}
          className="confetti-canvas"
          aria-hidden="true"
        />
      )}

      <div className={`result-card ${isPerfect ? "result-card--perfect" : "result-card--retry"}`}>
        {/* Score Circle */}
        <div className="result-score-circle">
          <svg viewBox="0 0 120 120" className="result-score-ring">
            <circle
              cx="60"
              cy="60"
              r="52"
              className="result-score-ring__bg"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              className={`result-score-ring__fill ${isPerfect ? "result-score-ring__fill--perfect" : "result-score-ring__fill--retry"}`}
              strokeDasharray={`${(percentage / 100) * 327} 327`}
            />
          </svg>
          <div className="result-score-text">
            <span className="result-score-number">{score}</span>
            <span className="result-score-total">/{total}</span>
          </div>
        </div>

        {isPerfect ? (
          <>
            <div className="result-badge">🏆</div>
            <h2 className="result-title result-title--perfect">
              Perfect Score!
            </h2>
            <p className="result-subtitle">
              Outstanding! You&apos;ve demonstrated complete mastery of English
              grammar. Mint your immutable Proof of Knowledge certificate
              on the Monad blockchain.
            </p>
            <MintButton />
          </>
        ) : (
          <>
            <div className="result-badge">📚</div>
            <h2 className="result-title result-title--retry">
              {score >= 7 ? "Almost There!" : score >= 4 ? "Keep Practicing!" : "Don't Give Up!"}
            </h2>
            <p className="result-subtitle">
              You scored <strong>{score}/{total}</strong>. A perfect score of{" "}
              <strong>10/10</strong> is required to mint your certificate.
              Review and try again!
            </p>
            <button
              onClick={onRetry}
              className="btn btn--primary btn--lg"
              id="retry-quiz-btn"
            >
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
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 21h5v-5" />
              </svg>
              Retake Assessment
            </button>
          </>
        )}
      </div>
    </section>
  );
}
