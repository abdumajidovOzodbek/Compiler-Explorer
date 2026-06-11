export default function PopularCompilers() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(91,155,255,0.12),transparent_45%)]" />

      <div className="absolute top-[8vh] left-[6vw] right-[6vw]">
        <div className="font-mono text-accent text-[1.4vw] tracking-[0.25em]">
          // 05 — VOSITALAR
        </div>
        <h2 className="font-display font-bold text-text text-[5vw] leading-tight mt-[1.5vh]">
          Mashhur C++ kompilyatorlari
        </h2>
      </div>

      <div className="absolute top-[36vh] left-[6vw] right-[6vw] grid grid-cols-3 gap-[2.5vw]">
        <div className="rounded-[1.2vw] border border-primary/40 bg-panel p-[2.6vw]">
          <div className="font-display text-primary text-[3vw] font-bold">GCC</div>
          <div className="font-mono text-muted text-[1.3vw] mt-[0.5vh]">GNU Compiler Collection</div>
          <p className="font-body text-text text-[1.55vw] mt-[2.5vh] leading-snug text-pretty">
            Ochiq kodli, Linux'ning standarti. <span className="font-mono text-green">g++</span> buyrug'i orqali ishlatiladi.
          </p>
        </div>
        <div className="rounded-[1.2vw] border border-line bg-panel p-[2.6vw]">
          <div className="font-display text-accent text-[3vw] font-bold">Clang</div>
          <div className="font-mono text-muted text-[1.3vw] mt-[0.5vh]">LLVM loyihasi</div>
          <p className="font-body text-text text-[1.55vw] mt-[2.5vh] leading-snug text-pretty">
            Tezkor, aniq xato xabarlari. macOS'da asosiy kompilyator.
          </p>
        </div>
        <div className="rounded-[1.2vw] border border-line bg-panel p-[2.6vw]">
          <div className="font-display text-primary text-[3vw] font-bold">MSVC</div>
          <div className="font-mono text-muted text-[1.3vw] mt-[0.5vh]">Microsoft Visual C++</div>
          <p className="font-body text-text text-[1.55vw] mt-[2.5vh] leading-snug text-pretty">
            Windows va Visual Studio uchun rasmiy kompilyator.
          </p>
        </div>
      </div>

      <div className="absolute bottom-[6vh] left-[6vw] font-mono text-muted text-[1.4vw]">
        Bir til — ko'p kompilyator
      </div>
      <div className="absolute bottom-[6vh] right-[6vw] font-mono text-muted text-[1.4vw]">
        08 / 11
      </div>
    </div>
  );
}
