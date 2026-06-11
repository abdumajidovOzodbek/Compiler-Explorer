export default function Title() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(91,155,255,0.18),transparent_42%),radial-gradient(circle_at_85%_80%,rgba(246,183,60,0.12),transparent_45%)]" />
      <div className="absolute top-0 left-0 right-0 h-[0.5vh] bg-gradient-to-r from-primary via-accent to-transparent" />

      <div className="absolute top-[7vh] left-[6vw] flex items-center gap-[1vw] text-muted font-mono text-[1.5vw]">
        <span className="text-green">~/cpp</span>
        <span className="text-muted">$</span>
        <span className="text-text">g++ taqdimot.cpp -o taqdimot</span>
      </div>

      <div className="absolute inset-0 flex flex-col justify-center px-[6vw]">
        <div className="font-mono text-accent text-[1.6vw] tracking-[0.3em] mb-[2vh]">
          // DASTURLASH ASOSLARI
        </div>
        <h1 className="font-display font-bold text-text text-[8.5vw] leading-[0.95] tracking-tight">
          C++ Kompilyatsiya
        </h1>
        <h1 className="font-display font-bold text-[8.5vw] leading-[0.95] tracking-tight">
          <span className="text-primary">va</span>{" "}
          <span className="text-accent">Kompilyatorlar</span>
        </h1>
        <p className="font-body text-muted text-[2.2vw] mt-[4vh] max-w-[62vw] leading-relaxed text-pretty">
          Manba kodi qanday qilib bajariladigan dasturga aylanadi — jarayon,
          bosqichlar va kompilyator turlari amaliy misollar bilan.
        </p>
      </div>

      <div className="absolute bottom-[6vh] left-[6vw] right-[6vw] flex items-center justify-between font-mono text-[1.4vw]">
        <span className="text-muted">Salom, Dunyo! → 0 va 1 lar tilida</span>
        <span className="text-muted">01 / 11</span>
      </div>
    </div>
  );
}
