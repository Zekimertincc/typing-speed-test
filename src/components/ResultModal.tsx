interface ResultModalProps {
  isOpen: boolean;
  wpm: number;
  accuracy: number;
  onRestart: () => void;
}

function ResultModal({ isOpen, wpm, accuracy, onRestart }: ResultModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900 p-6 text-center shadow-2xl">
        <h2 className="text-2xl font-bold text-white">Test Complete</h2>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-zinc-800 p-4">
            <p className="text-sm text-zinc-400">WPM</p>
            <p className="mt-2 text-3xl font-bold">{wpm}</p>
          </div>
          <div className="rounded-2xl bg-zinc-800 p-4">
            <p className="text-sm text-zinc-400">Accuracy</p>
            <p className="mt-2 text-3xl font-bold">{accuracy}%</p>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="mt-6 rounded-full bg-white px-5 py-3 font-medium text-black transition hover:scale-[1.02]"
        >
          Restart
        </button>
      </div>
    </div>
  );
}

export default ResultModal;