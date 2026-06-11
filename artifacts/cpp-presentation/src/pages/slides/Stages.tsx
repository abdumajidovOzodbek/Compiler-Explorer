export default function Stages() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_85%,rgba(246,183,60,0.10),transparent_45%)]" />

      <div className="absolute top-[8vh] left-[6vw] right-[6vw]">
        <div className="font-mono text-accent text-[1.4vw] tracking-[0.25em]">
          // 02 — JARAYON
        </div>
        <h2 className="font-display font-bold text-text text-[5vw] leading-tight mt-[1.5vh]">
          Kompilyatsiya bosqichlari
        </h2>
      </div>

      <div className="absolute top-[36vh] left-[6vw] right-[6vw] grid grid-cols-4 gap-[2vw]">
        <div className="rounded-[1vw] border border-line bg-panel p-[2vw]">
          <div className="font-mono text-primary text-[2.6vw] font-bold">01</div>
          <div className="font-display text-text text-[2vw] font-semibold mt-[1.5vh]">
            Preprotsessor
          </div>
          <div className="font-mono text-accent text-[1.3vw] mt-[1vh]">
            .cpp → .i
          </div>
          <p className="font-body text-muted text-[1.4vw] mt-[1.5vh] leading-snug text-pretty">
            #include va #define direktivalari qayta ishlanadi.
          </p>
        </div>

        <div className="rounded-[1vw] border border-line bg-panel p-[2vw]">
          <div className="font-mono text-primary text-[2.6vw] font-bold">02</div>
          <div className="font-display text-text text-[2vw] font-semibold mt-[1.5vh]">
            Kompilyatsiya
          </div>
          <div className="font-mono text-accent text-[1.3vw] mt-[1vh]">
            .i → .s
          </div>
          <p className="font-body text-muted text-[1.4vw] mt-[1.5vh] leading-snug text-pretty">
            Kod assembler tiliga tarjima qilinadi.
          </p>
        </div>

        <div className="rounded-[1vw] border border-line bg-panel p-[2vw]">
          <div className="font-mono text-primary text-[2.6vw] font-bold">03</div>
          <div className="font-display text-text text-[2vw] font-semibold mt-[1.5vh]">
            Assembler
          </div>
          <div className="font-mono text-accent text-[1.3vw] mt-[1vh]">
            .s → .o
          </div>
          <p className="font-body text-muted text-[1.4vw] mt-[1.5vh] leading-snug text-pretty">
            Assembler kod obyekt fayliga aylanadi.
          </p>
        </div>

        <div className="rounded-[1vw] border border-accent/50 bg-panel p-[2vw]">
          <div className="font-mono text-accent text-[2.6vw] font-bold">04</div>
          <div className="font-display text-text text-[2vw] font-semibold mt-[1.5vh]">
            Bog'lash
          </div>
          <div className="font-mono text-accent text-[1.3vw] mt-[1vh]">
            .o → a.out
          </div>
          <p className="font-body text-muted text-[1.4vw] mt-[1.5vh] leading-snug text-pretty">
            Obyekt fayllar bajariladigan dasturga birlashtiriladi.
          </p>
        </div>
      </div>

      <div className="absolute bottom-[6vh] left-[6vw] font-mono text-muted text-[1.4vw]">
        Manba kod → Bajariladigan fayl
      </div>
      <div className="absolute bottom-[6vh] right-[6vw] font-mono text-muted text-[1.4vw]">
        03 / 11
      </div>
    </div>
  );
}
