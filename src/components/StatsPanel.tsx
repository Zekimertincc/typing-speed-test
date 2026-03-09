interface StatsPanelProps {
  personalBest: number;
  wpm: number;
  accuracy: number;
  timeLeft: number;
  mode: string;
}

function StatsCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900/80 p-4">
      <p className="text-sm text-zinc-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-white md:text-3xl">{value}</p>
    </div>
  );
}

function StatsPanel({
  personalBest,
  wpm,
  accuracy,
  timeLeft,
  mode,
}: StatsPanelProps) {
  return (
    <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <StatsCard label="PB" value={personalBest} />
      <StatsCard label="WPM" value={wpm} />
      <StatsCard label="Accuracy" value={`${accuracy}%`} />
      <StatsCard label="Time" value={mode === "timed" ? `${timeLeft}s` : "--"} />
    </section>
  );
}

export default StatsPanel;