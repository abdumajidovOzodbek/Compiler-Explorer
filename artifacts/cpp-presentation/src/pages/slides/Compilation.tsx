export default function Compilation() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(91,155,255,0.12),transparent_45%)]" />

      <div className="absolute top-[8vh] left-[6vw] right-[6vw]">
        <div className="font-mono text-accent text-[1.4vw] tracking-[0.25em]">
          // 01 — TUSHUNCHA
        </div>
        <h2 className="font-display font-bold text-text text-[5vw] leading-tight mt-[1.5vh]">
          Kompilyatsiya nima?
        </h2>
      </div>

      <div className="absolute top-[34vh] left-[6vw] w-[44vw]">
        <p className="font-body text-text text-[2.1vw] leading-relaxed text-pretty">
          Kompilyatsiya — bu inson tushunadigan{" "}
          <span className="text-primary font-semibold">manba kodini</span>{" "}
          kompyuter bevosita bajara oladigan{" "}
          <span className="text-accent font-semibold">mashina kodiga</span>{" "}
          aylantirish jarayoni.
        </p>
        <p className="font-body text-muted text-[1.7vw] leading-relaxed mt-[3vh] text-pretty">
          Bu vazifani bajaradigan dastur kompilyator deb ataladi. C++ —
          kompilyatsiyalanadigan til: dastur ishga tushishidan oldin to'liq
          tarjima qilinadi.
        </p>
      </div>

      <div className="absolute top-[34vh] right-[6vw] w-[40vw] rounded-[1.2vw] border border-line bg-panel p-[3vw]">
        <div className="flex items-center justify-between font-mono text-[1.4vw]">
          <span className="text-sky">main.cpp</span>
          <span className="text-muted">inson tili</span>
        </div>
        <div className="font-mono text-text text-[1.6vw] mt-[2vh] leading-relaxed">
          <span className="text-primary">cout</span> &lt;&lt;{" "}
          <span className="text-green">"Salom"</span>;
        </div>
        <div className="flex justify-center my-[2.5vh] text-accent text-[2.6vw] font-display">
          ↓
        </div>
        <div className="flex items-center justify-between font-mono text-[1.4vw]">
          <span className="text-accent">a.out</span>
          <span className="text-muted">mashina tili</span>
        </div>
        <div className="font-mono text-muted text-[1.5vw] mt-[2vh] leading-relaxed tracking-wide">
          01010011 01100001
        </div>
      </div>

      <div className="absolute bottom-[6vh] right-[6vw] font-mono text-muted text-[1.4vw]">
        02 / 11
      </div>
    </div>
  );
}
