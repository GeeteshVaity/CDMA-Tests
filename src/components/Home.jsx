import { useMemo, useState } from "react";
import { QUESTIONS } from "../data/questions";
import { NEW_QUESTIONS } from "../data/newQuestions";
import { TOPICS, WEEKS } from "../data/topics";
import { bestKey, loadBests, shuffle } from "../utils/quiz";
import Brand from "./Brand";

function BestBadge({ best }) {
  if (!best) return <span className="best best-empty">No attempt yet</span>;
  if (best.points != null) {
    return (
      <span className="best">
        Best {best.points} marks · {best.correct}/{best.total} correct
      </span>
    );
  }
  return (
    <span className="best">
      Best {best.correct}/{best.total} · {best.percent}%
    </span>
  );
}

export default function Home({ onStart, settings, onToggleShuffle }) {
  const [selectedTopics, setSelectedTopics] = useState([]);
  const bests = loadBests();

  const topicCounts = useMemo(() => {
    const counts = {};
    TOPICS.forEach((topic) => {
      counts[topic.id] = QUESTIONS.filter((question) => question.topic === topic.id).length;
    });
    return counts;
  }, []);

  const selectedPool = useMemo(
    () => QUESTIONS.filter((question) => selectedTopics.includes(question.topic)),
    [selectedTopics]
  );

  const toggleTopic = (id) => {
    setSelectedTopics((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]
    );
  };

  const startWeek = (week) => {
    const meta = WEEKS.find((item) => item.week === week);
    onStart({
      mode: "week",
      title: `Week ${week} test`,
      subtitle: meta.title,
      pool: QUESTIONS.filter((question) => question.week === week),
      key: bestKey("week", week),
      shuffle: false,
    });
  };

  const startAll = () => {
    onStart({
      mode: "all",
      title: "Full question bank",
      subtitle: "All 90 questions · scrambled",
      pool: QUESTIONS,
      key: bestKey("all"),
      shuffle: true,
    });
  };

  const startNew = () => {
    onStart({
      mode: "new",
      title: "New questions",
      subtitle: "75 fresh questions · scrambled",
      pool: NEW_QUESTIONS,
      key: bestKey("new"),
      shuffle: true,
    });
  };

  const startMock = () => {
    onStart({
      mode: "mock",
      title: "Mock test",
      subtitle: "75 random questions · +1 correct · −1 wrong",
      pool: shuffle(QUESTIONS).slice(0, 75),
      key: bestKey("mock"),
      shuffle: true,
      marking: "negative",
    });
  };

  const startTopics = () => {
    if (!selectedPool.length) return;
    const names = TOPICS.filter((topic) => selectedTopics.includes(topic.id)).map(
      (topic) => topic.short
    );
    onStart({
      mode: "topic",
      title: "Topic test",
      subtitle: names.join(" · "),
      pool: selectedPool,
      key: bestKey("topic", [...selectedTopics].sort().join("+")),
      shuffle: false,
    });
  };

  const allSelected = selectedTopics.length === TOPICS.length;

  return (
    <div className="page home-page">
      <header className="topbar">
        <div className="container topbar-inner">
          <Brand />
          <div className="topbar-right">
            <span className="pill">Weeks 0–8</span>
            <span className="pill pill-soft">Frontend only</span>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Wireless Communications · Quiz practice</p>
            <h1>
              Learn the air interface,
              <br />
              <span className="gradient-text">one question at a time.</span>
            </h1>
            <p className="hero-lede">
              All 90 questions from the Week 0–8 quiz, plus 75 brand-new questions written from
              the CDMA · MIMO · OFDM notes. Take a single week, drill a topic, or scramble the
              whole bank.
            </p>
            <div className="hero-stats">
              <div>
                <strong>90</strong>
                <span>exam questions</span>
              </div>
              <div>
                <strong>75</strong>
                <span>new questions</span>
              </div>
              <div>
                <strong>10</strong>
                <span>topics</span>
              </div>
              <div>
                <strong>9</strong>
                <span>weeks</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="signal-card">
              <div className="signal-card-top">
                <span className="live-dot" />
                Question bank online
              </div>
              <div className="signal-big">165</div>
              <p className="signal-caption">questions ready to attempt</p>
              <div className="signal-bars">
                {[38, 62, 48, 84, 56, 96, 70, 44].map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="signal-card-foot">
                <span>90 exam</span>
                <span>75 new</span>
                <span>10 topics</span>
              </div>
            </div>
          </div>
        </section>

        <section className="feature-grid" aria-label="Quick start">
          <button type="button" className="feature-card feature-dark" onClick={startAll}>
            <span className="feature-kicker">Mode 01 · Quick start</span>
            <span className="feature-title">Full question bank</span>
            <span className="feature-desc">
              Every question from Week 0 to Week 8 pulled into one scrambled 90-question test.
            </span>
            <span className="feature-bottom">
              <BestBadge best={bests[bestKey("all")]} />
              <span className="feature-cta">
                Start full test <span aria-hidden="true">→</span>
              </span>
            </span>
          </button>

          <button type="button" className="feature-card feature-light" onClick={startNew}>
            <span className="feature-kicker">Mode 04 · Fresh set</span>
            <span className="feature-title">New questions</span>
            <span className="feature-desc">
              75 additional questions on the same syllabus, written from the notes and fully
              scrambled.
            </span>
            <span className="feature-bottom">
              <BestBadge best={bests[bestKey("new")]} />
              <span className="feature-cta">
                Start new test <span aria-hidden="true">→</span>
              </span>
            </span>
          </button>

          <button type="button" className="feature-card feature-mock" onClick={startMock}>
            <span className="feature-kicker">Mode 05 · Exam simulation</span>
            <span className="feature-title">Mock test</span>
            <span className="feature-desc">
              75 questions randomly selected from the 90-question exam bank. Score +1 for a
              correct answer and −1 for a wrong answer; unanswered questions score 0.
            </span>
            <span className="feature-bottom">
              <BestBadge best={bests[bestKey("mock")]} />
              <span className="feature-cta">
                Start mock test <span aria-hidden="true">→</span>
              </span>
            </span>
          </button>
        </section>

        <section className="settings-strip" aria-label="Test settings">
          <div className="settings-copy">
            <strong>Shuffle answer options</strong>
            <span>Randomise A–D on every test so you learn the answer, not the letter.</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.shuffleOptions}
            aria-label="Shuffle answer options"
            className={`switch ${settings.shuffleOptions ? "is-on" : ""}`}
            onClick={onToggleShuffle}
          >
            <span className="switch-knob" />
          </button>
        </section>

        <section className="panel" id="week-tests">
          <div className="section-head">
            <div>
              <p className="eyebrow">Mode 02 · By week</p>
              <h2>Week-wise test</h2>
              <p className="section-lede">
                Ten questions from one week, in the original order. Start with Week 0 or jump to
                the topic you are revising.
              </p>
            </div>
            <span className="section-count">9 tests</span>
          </div>

          <div className="week-grid">
            {WEEKS.map(({ week, title, blurb }) => {
              const best = bests[bestKey("week", week)];
              return (
                <button
                  type="button"
                  className="week-tile"
                  key={week}
                  onClick={() => startWeek(week)}
                >
                  <span className="week-top">
                    <span className="week-number">Week {week}</span>
                    <span className="week-total">10 Q</span>
                  </span>
                  <span className="week-title">{title}</span>
                  <span className="week-blurb">{blurb}</span>
                  <span className="week-foot">
                    {best ? (
                      <span className="week-best">
                        Best {best.correct}/{best.total} · {best.percent}%
                      </span>
                    ) : (
                      <span className="week-best is-empty">Not attempted</span>
                    )}
                    <span className="week-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="panel" id="topic-tests">
          <div className="section-head">
            <div>
              <p className="eyebrow">Mode 03 · By topic</p>
              <h2>Topic-wise test</h2>
              <p className="section-lede">
                Mix any topics into one custom paper. Questions come from the 90-question exam
                bank, grouped by concept rather than week.
              </p>
            </div>
            <span className="section-count">{TOPICS.length} topics</span>
          </div>

          <div className="topic-grid">
            {TOPICS.map((topic) => {
              const active = selectedTopics.includes(topic.id);
              return (
                <button
                  type="button"
                  key={topic.id}
                  className={`topic-row ${active ? "is-active" : ""}`}
                  style={{ "--topic-color": topic.color }}
                  aria-pressed={active}
                  onClick={() => toggleTopic(topic.id)}
                >
                  <span className="topic-check" aria-hidden="true">
                    {active ? "✓" : ""}
                  </span>
                  <span className="topic-info">
                    <span className="topic-name">{topic.name}</span>
                    <span className="topic-blurb">{topic.blurb}</span>
                  </span>
                  <span className="topic-count">{topicCounts[topic.id]} Q</span>
                </button>
              );
            })}
          </div>

          <div className="topic-actions">
            <div className="topic-summary">
              <strong>
                {selectedPool.length} question{selectedPool.length === 1 ? "" : "s"} selected
              </strong>
              <span>
                {selectedTopics.length
                  ? `${selectedTopics.length} topic${selectedTopics.length === 1 ? "" : "s"} chosen`
                  : "Pick one or more topics to build a test"}
              </span>
            </div>
            <div className="topic-buttons">
              <button
                type="button"
                className="button ghost"
                onClick={() => setSelectedTopics(allSelected ? [] : TOPICS.map((t) => t.id))}
              >
                {allSelected ? "Clear all" : "Select all"}
              </button>
              <button
                type="button"
                className="button primary"
                onClick={startTopics}
                disabled={!selectedPool.length}
              >
                Start topic test <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <p>
            Exam bank transcribed from <em>Wireless Communications Quiz Questions (Week 0–8)</em>.
            New questions written from the CDMA · MIMO · OFDM notes. No account, no backend —
            best scores stay in this browser.
          </p>
        </footer>
      </main>
    </div>
  );
}
