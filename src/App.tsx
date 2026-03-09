import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import StatsPanel from "./components/StatsPanel";
import SettingsPanel from "./components/SettingsPanel";
import PassageDisplay from "./components/PassageDisplay";
import TypingInput from "./components/TypingInput";
import ResultModal from "./components/ResultModal";
import { passages } from "./data/passages";

type Difficulty = "easy" | "medium" | "hard";
type Mode = "timed" | "passage";

function countCorrectChars(input: string, text: string) {
  let count = 0;

  for (let i = 0; i < input.length; i++) {
    if (input[i] === text[i]) {
      count++;
    }
  }

  return count;
}

function getRandomPassage(level: Difficulty) {
  const list = passages[level];
  const randomIndex = Math.floor(Math.random() * list.length);
  return list[randomIndex];
}

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [mode, setMode] = useState<Mode>("timed");
  const [text, setText] = useState(passages.easy[0]);
  const [input, setInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [personalBest, setPersonalBest] = useState(0);

  const correctChars = useMemo(() => {
    return countCorrectChars(input, text);
  }, [input, text]);

  const accuracy = useMemo(() => {
    if (input.length === 0) return 100;
    return Math.round((correctChars / input.length) * 100);
  }, [correctChars, input.length]);

  const wpm = useMemo(() => {
    if (input.length === 0 || elapsedSeconds === 0) return 0;

    const elapsedMinutes = elapsedSeconds / 60;
    if (elapsedMinutes <= 0) return 0;

    return Math.round(correctChars / 5 / elapsedMinutes);
  }, [correctChars, input.length, elapsedSeconds]);

  const resetTest = (
    newDifficulty: Difficulty = difficulty,
    newMode: Mode = mode
  ) => {
    setText(getRandomPassage(newDifficulty));
    setInput("");
    setTimeLeft(newMode === "timed" ? 60 : 0);
    setElapsedSeconds(0);
    setIsStarted(false);
    setIsFinished(false);
  };

  const handleDifficultyChange = (value: Difficulty) => {
    setDifficulty(value);
    resetTest(value, mode);
  };

  const handleModeChange = (value: Mode) => {
    setMode(value);
    resetTest(difficulty, value);
  };

  const handleRestart = () => {
    resetTest();
  };

const handleInputChange = (value: string) => {
  if (isFinished) return;

  if (!isStarted && value.length > 0) {
    setIsStarted(true);
  }

  const limitedValue = value.slice(0, text.length);
  setInput(limitedValue);

  if (limitedValue.length >= text.length) {
    const finalCorrectChars = countCorrectChars(limitedValue, text);
    const safeElapsedSeconds = Math.max(1, elapsedSeconds);
    const finalWpm = Math.round(
      finalCorrectChars / 5 / (safeElapsedSeconds / 60)
    );

    setIsFinished(true);
    setPersonalBest((prev) => Math.max(prev, finalWpm));
  }
};

  useEffect(() => {
    if (!isStarted || isFinished) return;

    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isStarted, isFinished]);

  useEffect(() => {
    if (mode !== "timed" || !isStarted || isFinished) return;

    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const finalCorrectChars = countCorrectChars(input, text);
          const safeElapsedSeconds = Math.max(1, elapsedSeconds);
          const finalWpm = Math.round(
            finalCorrectChars / 5 / (safeElapsedSeconds / 60)
          );

          setIsFinished(true);
          setPersonalBest((currentBest) => Math.max(currentBest, finalWpm));
          window.clearInterval(interval);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [mode, isStarted, isFinished, input, text, elapsedSeconds]);

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-8 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <Header />

        <StatsPanel
          personalBest={personalBest}
          wpm={wpm}
          accuracy={accuracy}
          timeLeft={mode === "timed" ? timeLeft : 0}
          mode={mode}
        />

        <SettingsPanel
          difficulty={difficulty}
          mode={mode}
          setDifficulty={(value) => handleDifficultyChange(value as Difficulty)}
          setMode={(value) => handleModeChange(value as Mode)}
        />

        <PassageDisplay text={text} input={input} />

        <TypingInput
          input={input}
          setInput={handleInputChange}
          disabled={isFinished}
        />

        <ResultModal
          isOpen={isFinished}
          wpm={wpm}
          accuracy={accuracy}
          onRestart={handleRestart}
        />
      </div>
    </main>
  );
}

export default App;