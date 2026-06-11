export default function CompilerTypes() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(246,183,60,0.10),transparent_45%)]" />

      <div className="absolute top-[8vh] left-[6vw] right-[6vw]">
        <div className="font-mono text-accent text-[1.4vw] tracking-[0.25em]">
          // 04 — TASNIF
        </div>
        <h2 className="font-display font-bold text-text text-[5vw] leading-tight mt-[1.5vh]">
          Kompilyator turlari
        </h2>
      </div>

      <div className="absolute top-[35vh] left-[6vw] right-[6vw] grid grid-cols-2 grid-rows-2 gap-[2.2vw]">
        <div className="rounded-[1vw] border border-line bg-panel p-[2.2vw]">
          <div className="font-display text-primary text-[2.2vw] font-bold">AOT — Oldindan</div>
          <p className="font-body text-muted text-[1.5vw] mt-[1.2vh] leading-snug text-pretty">
            Ahead-of-Time: dastur ishga tushishidan oldin to'liq tarjima qilinadi. C++ shu turdan.
          </p>
        </div>
        <div className="rounded-[1vw] border border-line bg-panel p-[2.2vw]">
          <div className="font-display text-accent text-[2.2vw] font-bold">JIT — Bajarish vaqtida</div>
          <p className="font-body text-muted text-[1.5vw] mt-[1.2vh] leading-snug text-pretty">
            Just-in-Time: kod bajarilish paytida tarjima qilinadi. Java va C# da ishlatiladi.
          </p>
        </div>
        <div className="rounded-[1vw] border border-line bg-panel p-[2.2vw]">
          <div className="font-display text-primary text-[2.2vw] font-bold">Kross-kompilyator</div>
          <p className="font-body text-muted text-[1.5vw] mt-[1.2vh] leading-snug text-pretty">
            Bir platformada boshqa platforma uchun kod yaratadi — masalan, PC da Android uchun.
          </p>
        </div>
        <div className="rounded-[1vw] border border-line bg-panel p-[2.2vw]">
          <div className="font-display text-accent text-[2.2vw] font-bold">Bir / Ko'p o'tishli</div>
          <p className="font-body text-muted text-[1.5vw] mt-[1.2vh] leading-snug text-pretty">
            Manba kodni bir marta yoki bir necha marta o'qib tahlil qiladigan kompilyatorlar.
          </p>
        </div>
      </div>

      <div className="absolute bottom-[6vh] right-[6vw] font-mono text-muted text-[1.4vw]">
        07 / 11
      </div>
    </div>
  );
}
