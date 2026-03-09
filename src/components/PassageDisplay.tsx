interface PassageDisplayProps {
  text: string;
  input: string;
}

function PassageDisplay({ text, input }: PassageDisplayProps) {
  return (
    <section className="rounded-3xl border border-zinc-800 bg-zinc-900/80 p-6 shadow-lg shadow-black/20">
      <p className="text-lg leading-9 md:text-xl">
        {text.split("").map((char, index) => {
          let className = "text-zinc-500";

          if (index < input.length) {
            className =
              input[index] === char
                ? "text-emerald-400"
                : "text-rose-400";
          } else if (index === input.length) {
            className = "rounded bg-zinc-700 text-white";
          }

          return (
            <span key={index} className={className}>
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </p>
    </section>
  );
}

export default PassageDisplay;