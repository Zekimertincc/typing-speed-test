interface TypingInputProps {
  input: string;
  setInput: (value: string) => void;
  disabled: boolean;
}

function TypingInput({ input, setInput, disabled }: TypingInputProps) {
  return (
    <section>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={disabled}
        placeholder="Start typing here..."
        rows={5}
        className="min-h-[160px] w-full rounded-3xl border border-zinc-800 bg-zinc-900/80 p-5 text-lg text-white outline-none placeholder:text-zinc-500 focus:border-zinc-600 disabled:opacity-60"
      />
    </section>
  );
}

export default TypingInput;