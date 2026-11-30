import { useMemo, useState } from "react";
import { TOPIC_BY_ID } from "../data/topics";
import { formatClock, percent, scoreAnswers } from "../utils/quiz";
import Brand from "./Brand";
import MathText from "./MathText";

const LETTERS = ["A", "B", "C", "D"];

function headline(percentValue) {
  if (percentValue >= 90) return "Outstanding paper.";
  if (percentValue >= 75) return "Strong result.";
  if (percentValue >= 60) return "Good effort.";
  if (percentValue >= 40) return "Keep building.";
  return "Time for another pass.";
}

function ringColor(percentValue) {
  if (percentValue >= 75) return "#16a34a";
  if (percentValue >= 50) return "#d97706";
  return "#e11d48";
}

export default function Results({ session, result, onRetake, onHome }) {
  const [filter, setFilter] = useState("all");
  const { answers, seconds } = result;
  const negativeMarking = session.marking === "negative";
  const score = useMemo(
    () =>
      result.score ||
      scoreAnswers(session.questions, answers, { negativeMarking }),
    [result.score, session.questions, answers, negativeMarking]
  );
  const percentValue = score.percent;
  const radius = 62;
  const circumference = 2 * Math.PI * radius;

  const rows = useMemo(() => {
    return session.questions
      .map((question, index) => ({
        question,
        index,
        chosen: answers[index],
        status:
          answers[index] == null
            ? "skipped"
            : answers[index] === question.correctIndex
              ? "correct"
              : "incorrect",
      }))
      .filter((row) => (filter === "all" ? true : row.status !== "correct"));
  }, [answers, filter, session.questions]);

  const missedCount = score.incorrect + score.unanswered;

  return (
    <div className="page results-page">
      <header className="topbar">
        <div className="container topbar-inner">
          <Brand />
          <div className="topbar-right">
            <span className="pill pill-soft">Results</span>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="score-card">
          <div className="score-visual">
            <svg viewBox="0 0 160 160" className="score-ring" aria-hidden="true">
              <circle cx="80" cy="80" r={radius} className="ring-track" />
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="ring-value"
                stroke={ringColor(percentValue)}
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - percentValue / 100)}
                transform="rotate(-90 80 80)"
              />
            </svg>
            <div className="score-ring-label">
              <strong>{percentValue}%</strong>
              <span>
                {score.correct}/{score.total}
              </span>
            </div>
          </div>

          <div className="score-copy">
            <p className="eyebrow">
              Test complete · {session.title}
            </p>
            <h1>{headline(percentValue)}</h1>
            <p className="score-lede">
              You answered <strong>{score.correct}</strong> of <strong>{score.total}</strong>{" "}
              questions correctly
              {missedCount > 0
                ? `, with ${score.incorrect} wrong and ${score.unanswered} left blank.`
                : " — a clean sweep."}
            </p>
            {negativeMarking && (
              <p className="score-marking">
                Mock-test score:{" "}
                <strong>
                  {score.points} / {score.maxScore} marks
                </strong>{" "}
                ({score.correct} × +1, {score.incorrect} × −1, {score.unanswered} × 0)
              </p>
            )}

            <div className="score-stats">
              {negativeMarking && (
                <div className="stat stat-score">
                  <strong>{score.points}</strong>
                  <span>Net marks</span>
                </div>
              )}
              <div className="stat stat-correct">
                <strong>{score.correct}</strong>
                <span>Correct</span>
              </div>
              <div className="stat stat-wrong">
                <strong>{score.incorrect}</strong>
                <span>Incorrect</span>
              </div>
              <div className="stat stat-skipped">
                <strong>{score.unanswered}</strong>
                <span>Unanswered</span>
              </div>
              <div className="stat">
                <strong>{formatClock(seconds)}</strong>
                <span>Time taken</span>
              </div>
            </div>

            <div className="score-actions">
              <button type="button" className="button primary" onClick={onRetake}>
                Retake this test
              </button>
              <button type="button" className="button ghost" onClick={onHome}>
                Back to all tests
              </button>
            </div>
          </div>
        </section>

        <section className="review-section">
          <div className="review-header">
            <div>
              <p className="eyebrow">Answer review</p>
              <h2>Go through every question</h2>
            </div>
            <div className="review-tabs" role="tablist" aria-label="Review filter">
              <button
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                className={filter === "all" ? "is-active" : ""}
                onClick={() => setFilter("all")}
              >
                All <span>{score.total}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === "missed"}
                className={filter === "missed" ? "is-active" : ""}
                onClick={() => setFilter("missed")}
              >
                Missed <span>{missedCount}</span>
              </button>
            </div>
          </div>

          {rows.length === 0 ? (
            <div className="perfect-card">
              <span className="perfect-mark" aria-hidden="true">
                ✓
              </span>
              <div>
                <strong>Nothing to review here.</strong>
                <p>Every question in this paper was answered correctly. Try a new test.</p>
              </div>
            </div>
          ) : (
            <div className="review-list">
              {rows.map(({ question, index, chosen, status }) => {
                const topic = TOPIC_BY_ID[question.topic];
                const statusLabel =
                  status === "correct" ? "Correct" : status === "skipped" ? "Skipped" : "Incorrect";
                return (
                  <article className={`review-card is-${status}`} key={question.id}>
                    <div className="review-card-head">
                      <span className={`review-number is-${status}`}>{index + 1}</span>
                      <div className="review-badges">
                        <span className="badge badge-week">Week {question.week}</span>
                        <span
                          className="badge badge-topic"
                          style={{ "--topic-color": topic.color }}
                        >
                          <span className="badge-dot" aria-hidden="true" />
                          {topic.short}
                        </span>
                        {question.source === "new" && (
                          <span className="badge badge-new">New</span>
                        )}
                      </div>
                      <span className={`review-status is-${status}`}>{statusLabel}</span>
                    </div>

                    <p className="review-question">
                      <MathText text={question.question} />
                    </p>

                    <div className="review-options">
                      {question.displayOptions.map((option, optionIndex) => {
                        const isCorrect = optionIndex === question.correctIndex;
                        const isChosen = chosen === optionIndex;
                        const classes = [
                          "review-option",
                          isCorrect ? "is-correct" : "",
                          isChosen && !isCorrect ? "is-wrong" : "",
                          isChosen ? "is-chosen" : "",
                        ]
                          .filter(Boolean)
                          .join(" ");
                        return (
                          <div className={classes} key={optionIndex}>
                            <span className="option-letter">{LETTERS[optionIndex]}</span>
                            <span className="option-text">
                              <MathText text={option.text} />
                            </span>
                            {isCorrect && <span className="option-tag">Correct answer</span>}
                            {isChosen && !isCorrect && <span className="option-tag">Your answer</span>}
                          </div>
                        );
                      })}
                    </div>

                    {question.explanation && (
                      <p className="explanation">
                        <strong>Why:</strong> <MathText text={question.explanation} />
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <footer className="site-footer">
          <p>Review done? Retake the paper or pick another mode from the home screen.</p>
        </footer>
      </main>
    </div>
  );
}
