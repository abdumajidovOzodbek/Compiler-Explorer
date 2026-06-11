export default function CompilerVsInterpreter() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(91,155,255,0.12),transparent_50%)]" />

      <div className="absolute top-[8vh] left-[6vw] right-[6vw]">
        <div className="font-mono text-accent text-[1.4vw] tracking-[0.25em]">
          // 03 — TAQQOSLASH
        </div>
        <h2 className="font-display font-bold text-text text-[5vw] leading-tight mt-[1.5vh]">
          Kompilyator va Interpretator
        </h2>
      </div>

      <div className="absolute top-[34vh] left-[6vw] right-[6vw] grid grid-cols-2 gap-[3vw]">
        <div className="rounded-[1.2vw] border border-primary/50 bg-panel p-[2.6vw]">
          <div className="font-display text-primary text-[2.6vw] font-bold">
            Kompilyator
          </div>
          <div className="font-mono text-muted text-[1.4vw] mt-[0.5vh]">C++, C, Rust, Go</div>
          <div className="h-[0.2vh] bg-line my-[2.5vh]" />
          <div className="font-body text-text text-[1.7vw] leading-relaxed">
            <div className="flex gap-[1vw] mb-[1.6vh]"><span className="text-primary">→</span> Butun kodni bir martada tarjima qiladi</div>
            <div className="flex gap-[1vw] mb-[1.6vh]"><span className="text-primary">→</span> Tez ishlaydi — to'g'ridan-to'g'ri mashina kodi</div>
            <div className="flex gap-[1vw]"><span className="text-primary">→</span> Xatolar ishga tushishdan oldin aniqlanadi</div>
          </div>
        </div>

        <div className="rounded-[1.2vw] border border-line bg-panel p-[2.6vw]">
          <div className="font-display text-accent text-[2.6vw] font-bold">
            Interpretator
          </div>
          <div className="font-mono text-muted text-[1.4vw] mt-[0.5vh]">Python, JavaScript, Ruby</div>
          <div className="h-[0.2vh] bg-line my-[2.5vh]" />
          <div className="font-body text-text text-[1.7vw] leading-relaxed">
            <div className="flex gap-[1vw] mb-[1.6vh]"><span className="text-accent">→</span> Kodni qator-qator bajaradi</div>
            <div className="flex gap-[1vw] mb-[1.6vh]"><span className="text-accent">→</span> Sekinroq — har safar qayta o'qiydi</div>
            <div className="flex gap-[1vw]"><span className="text-accent">→</span> Xatolar bajarish vaqtida chiqadi</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[6vh] right-[6vw] font-mono text-muted text-[1.4vw]">
        06 / 11
      </div>
    </div>
  );
}
