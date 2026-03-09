function Header() {
  return (
    <header className="flex flex-col gap-2">
      <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
        React Typing App
      </p>
      <h1 className="text-3xl font-bold md:text-5xl">Typing Speed Test</h1>
      <p className="max-w-2xl text-zinc-400">
        Practice your typing speed with live feedback, accuracy tracking, and a clean dark interface.
      </p>
    </header>
  );
}

export default Header;