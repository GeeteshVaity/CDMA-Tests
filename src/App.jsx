import { useState } from "react";
import Home from "./components/Home";
import Quiz from "./components/Quiz";
import Results from "./components/Results";
import {
  loadSettings,
  prepareQuiz,
  saveBest,
  saveSettings,
  scoreAnswers,
} from "./utils/quiz";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [session, setSession] = useState(null);
  const [result, setResult] = useState(null);
  const [settings, setSettings] = useState(loadSettings);

  const startQuiz = (config) => {
    const questions = prepareQuiz(config.pool, {
      shuffleQuestions: Boolean(config.shuffle),
      shuffleOptions: settings.shuffleOptions,
    });
    setSession({
      mode: config.mode,
      title: config.title,
      subtitle: config.subtitle,
      pool: config.pool,
      key: config.key,
      shuffle: Boolean(config.shuffle),
      marking: config.marking,
      questions,
      id: `${config.key}-${Date.now()}`,
    });
    setResult(null);
    setScreen("quiz");
    window.scrollTo({ top: 0 });
  };

  const finishQuiz = ({ answers, seconds }) => {
    if (!session) return;
    const score = scoreAnswers(session.questions, answers, {
      negativeMarking: session.marking === "negative",
    });
    saveBest(session.key, score);
    setResult({ answers, seconds, score });
    setScreen("results");
    window.scrollTo({ top: 0 });
  };

  const goHome = () => {
    setScreen("home");
    setSession(null);
    setResult(null);
    window.scrollTo({ top: 0 });
  };

  const toggleShuffle = () => {
    const next = { ...settings, shuffleOptions: !settings.shuffleOptions };
    setSettings(next);
    saveSettings(next);
  };

  return (
    <div className="app">
      {screen === "home" && (
        <Home onStart={startQuiz} settings={settings} onToggleShuffle={toggleShuffle} />
      )}

      {screen === "quiz" && session && (
        <Quiz
          key={session.id}
          session={session}
          onExit={goHome}
          onFinish={finishQuiz}
        />
      )}

      {screen === "results" && session && result && (
        <Results
          session={session}
          result={result}
          onRetake={() => startQuiz(session)}
          onHome={goHome}
        />
      )}
    </div>
  );
}
