interface SettingsPanelProps {
  difficulty: string;
  mode: string;
  setDifficulty: (value: string) => void;
  setMode: (value: string) => void;
}

function SettingsButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={
        active
          ? "rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition"
          : "rounded-full bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
      }
    >
      {children}
    </button>
  );
}

function SettingsPanel({
  difficulty,
  mode,
  setDifficulty,
  setMode,
}: SettingsPanelProps) {
  return (
    <section className="flex flex-col gap-4 rounded-3xl border border-zinc-800 bg-zinc-900/80 p-5 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-3">
        <p className="text-sm text-zinc-500">Difficulty</p>
        <div className="flex flex-wrap gap-2">
          <SettingsButton active={difficulty === "easy"} onClick={() => setDifficulty("easy")}>
            Easy
          </SettingsButton>
          <SettingsButton active={difficulty === "medium"} onClick={() => setDifficulty("medium")}>
            Medium
          </SettingsButton>
          <SettingsButton active={difficulty === "hard"} onClick={() => setDifficulty("hard")}>
            Hard
          </SettingsButton>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm text-zinc-500">Mode</p>
        <div className="flex flex-wrap gap-2">
          <SettingsButton active={mode === "timed"} onClick={() => setMode("timed")}>
            Timed
          </SettingsButton>
          <SettingsButton active={mode === "passage"} onClick={() => setMode("passage")}>
            Passage
          </SettingsButton>
        </div>
      </div>
    </section>
  );
}

export default SettingsPanel;