import { useEffect, useState } from "react";
import { TOPIC_BY_ID } from "../data/topics";
import { formatClock } from "../utils/quiz";
import Brand from "./Brand";
import MathText from "./MathText";

const LETTERS = ["A", "B", "C", "D"];

export default function Quiz({ session, onExit, onFinish }) {
  const total = session.questions.length;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(() => Array(total).fill(null));
  const [marked, setMarked] = useState(() => Array(total).fill(false));
  const [visited, setVisited] = useState(() => Array.from({ length: total }, (_, i) => i === 0));
  const [seconds, setSeconds] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [showExit, setShowExit] = useState(false);

  const question = session.questions[index];
  const topic = TOPIC_BY_ID[question.topic];
  const answered = answers.filter((answer) => answer != null).length;
  const unanswered = total - answered;

  const goTo = (nextIndex) => {
    const boundedIndex = Math.max(0, Math.min(nextIndex, total - 1));
    setIndex(boundedIndex);
    setVisited((previous) => {
      if (previous[boundedIndex]) return previous;
      const next = [...previous];
      next[boundedIndex] = true;
      return next;
    });
  };

  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKey = (event) => {
      if (showExit) return;
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (["1", "2", "3", "4"].includes(event.key)) {
        const optionIndex = Number(event.key) - 1;
        if (optionIndex < question.displayOptions.length) {
          setVisited((previous) => {
            if (previous[index]) return previous;
            const next = [...previous];
            next[index] = true;
            return next;
          });
          setAnswers((previous) => {
            const next = [...previous];
            next[index] = optionIndex;
            return next;
          });
        }
      }
      if (event.key === "ArrowRight") {
        goTo(index + 1);
      }
      if (event.key === "ArrowLeft") {
        goTo(index - 1);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [index, question, showExit, total]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [index]);

  useEffect(() => {
    if (unanswered === 0 && confirmSubmit) setConfirmSubmit(false);
  }, [unanswered, confirmSubmit]);

  const choose = (optionIndex) => {
    setVisited((previous) => {
      if (previous[index]) return previous;
      const next = [...previous];
      next[index] = true;
      return next;
    });
    setAnswers((previous) => {
      if (previous[index] === optionIndex) return previous;
      const next = [...previous];
      next[index] = optionIndex;
      return next;
    });
  };

  const clearAnswer = () => {
    setAnswers((previous) => {
      if (previous[index] == null) return previous;
      const next = [...previous];
      next[index] = null;
      return next;
    });
  };

  const toggleMarked = () => {
    setMarked((previous) => {
      const next = [...previous];
      next[index] = !next[index];
      return next;
    });
  };

  const submit = () => {
    if (unanswered > 0 && !confirmSubmit) {
      setConfirmSubmit(true);
      return;
    }
    onFinish({ answers, seconds });
  };

  return (
    <div className="page quiz-page">
      <header className="quiz-topbar">
        <div className="container quiz-topbar-inner">
          <button type="button" className="exit-button" onClick={() => setShowExit(true)}>
            <span aria-hidden="true">←</span> Exit
          </button>
          <div className="quiz-heading">
            <Brand />
            <span className="quiz-divider" aria-hidden="true" />
            <div className="quiz-heading-text">
              <strong>{session.title}</strong>
              <span>{session.subtitle}</span>
            </div>
          </div>
          <div className="timer" title="Elapsed time">
            <span className="timer-dot" />
            {formatClock(seconds)}
          </div>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${total ? (answered / total) * 100 : 0}%` }}
          />
        </div>
      </header>

      <div className="container quiz-layout">
        <main className="question-pane">
          <div className="question-card" key={index}>
            <div className="question-meta">
              <span className="badge badge-week">Week {question.week}</span>
              <span className="badge badge-topic" style={{ "--topic-color": topic.color }}>
                <span className="badge-dot" aria-hidden="true" />
                {topic.short}
              </span>
              {question.source === "new" && <span className="badge badge-new">New</span>}
              <span className="question-position">
                Question {index + 1} of {total}
              </span>
            </div>

            <h1 className="question-text">
              <MathText text={question.question} />
            </h1>

            <p className="question-hint">
              Select one answer · keys 1–4 work too
              {session.marking === "negative" && " · +1 correct, −1 wrong"}
            </p>

            <div className="options" role="group" aria-label="Answer options">
              {question.displayOptions.map((option, optionIndex) => {
                const selected = answers[index] === optionIndex;
                return (
                  <button
                    type="button"
                    key={optionIndex}
                    className={`option ${selected ? "is-selected" : ""}`}
                    onClick={() => choose(optionIndex)}
                    aria-pressed={selected}
                  >
                    <span className="option-letter">{LETTERS[optionIndex]}</span>
                    <span className="option-text">
                      <MathText text={option.text} />
                    </span>
                    <span className={`option-check ${selected ? "is-visible" : ""}`} aria-hidden="true">
                      ✓
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="question-actions">
              <button
                type="button"
                className="button ghost"
                onClick={clearAnswer}
                disabled={answers[index] == null}
              >
                Clear answer
              </button>
              <button
                type="button"
                className={`button review-toggle ${marked[index] ? "is-marked" : ""}`}
                onClick={toggleMarked}
                aria-pressed={marked[index]}
              >
                {marked[index] ? "Marked for review" : "Mark for review"}
              </button>
            </div>

            <div className="question-nav">
              <button
                type="button"
                className="button ghost"
                onClick={() => goTo(index - 1)}
                disabled={index === 0}
              >
                <span aria-hidden="true">←</span> Previous
              </button>
              <div className="nav-status" aria-live="polite">
                {answers[index] == null
                  ? visited[index]
                    ? "Skipped / not answered"
                    : "Not visited"
                  : `Option ${LETTERS[answers[index]]} selected`}
                {marked[index] ? " · Marked for review" : ""}
              </div>
              {index === total - 1 ? (
                <button type="button" className="button primary" onClick={submit}>
                  Submit test
                </button>
              ) : (
                <button
                  type="button"
                  className="button primary"
                  onClick={() => goTo(index + 1)}
                >
                  Next <span aria-hidden="true">→</span>
                </button>
              )}
            </div>
          </div>
        </main>

        <aside className="quiz-aside">
          <div className="aside-card palette-card">
            <div className="aside-head">
              <strong>Question palette</strong>
              <span>
                {answered} / {total} answered
              </span>
            </div>
            <div className="palette-grid">
              {session.questions.map((item, itemIndex) => {
                const isAnswered = answers[itemIndex] != null;
                const isMarked = marked[itemIndex];
                const isSkipped = visited[itemIndex] && !isAnswered && !isMarked;
                return (
                  <button
                    type="button"
                    key={item.id}
                    className={`palette-button ${isAnswered ? "is-answered" : ""} ${
                      isSkipped ? "is-unanswered" : ""
                    } ${isMarked ? "is-marked" : ""} ${
                      itemIndex === index ? "is-current" : ""
                    }`}
                    aria-label={`Go to question ${itemIndex + 1}${
                      isAnswered ? ", answered" : isSkipped ? ", not answered" : ", not visited"
                    }${isMarked ? ", marked for review" : ""}`}
                    onClick={() => goTo(itemIndex)}
                    aria-current={itemIndex === index ? "true" : undefined}
                  >
                    {itemIndex + 1}
                  </button>
                );
              })}
            </div>
            <div className="palette-legend">
              <span>
                <span className="legend-dot is-answered" /> Answered
              </span>
              <span>
                <span className="legend-dot is-unanswered" /> Not answered
              </span>
              <span>
                <span className="legend-dot is-marked" /> Marked
              </span>
              <span>
                <span className="legend-dot" /> Not visited
              </span>
              <span>
                <span className="legend-dot is-current" /> Current
              </span>
            </div>
          </div>

          <div className="aside-card submit-card">
            <div className="aside-head">
              <strong>Finish the test</strong>
              <span>{formatClock(seconds)}</span>
            </div>
            <p className="submit-copy">
              {unanswered === 0
                ? "All questions answered. Submit to see your score and a full review."
                : `${unanswered} question${unanswered === 1 ? "" : "s"} unanswered. You can submit now or keep going.`}
            </p>
            <button type="button" className="button primary wide" onClick={submit}>
              {confirmSubmit ? "Submit anyway" : "Submit test"}
            </button>
            {confirmSubmit && (
              <p className="submit-warning" role="status">
                Unanswered questions will be marked incorrect. Press again to confirm.
              </p>
            )}
          </div>
        </aside>
      </div>

      {showExit && (
        <div className="modal-backdrop" role="presentation">
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="exit-title">
            <h2 id="exit-title">Leave this test?</h2>
            <p>
              Your answers and timer will be discarded. This attempt will not be saved.
            </p>
            <div className="modal-actions">
              <button type="button" className="button ghost" onClick={() => setShowExit(false)}>
                Keep going
              </button>
              <button type="button" className="button danger" onClick={onExit}>
                Leave test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
