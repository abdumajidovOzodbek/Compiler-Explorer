export default function Conclusion() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(91,155,255,0.16),transparent_45%),radial-gradient(circle_at_20%_85%,rgba(246,183,60,0.12),transparent_45%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-[0.5vh] bg-gradient-to-r from-transparent via-accent to-primary" />

      <div className="absolute top-[10vh] left-[6vw] right-[6vw]">
        <div className="font-mono text-accent text-[1.4vw] tracking-[0.25em]">
          // XULOSA
        </div>
        <h2 className="font-display font-bold text-text text-[5.6vw] leading-tight mt-[1.5vh]">
          Asosiy fikrlar
        </h2>
      </div>

      <div className="absolute top-[38vh] left-[6vw] right-[6vw] grid grid-cols-3 gap-[2.5vw]">
        <div className="rounded-[1vw] border border-line bg-panel p-[2.4vw]">
          <div className="font-mono text-primary text-[2.4vw] font-bold">01</div>
          <p className="font-body text-text text-[1.7vw] mt-[1.5vh] leading-snug text-pretty">
            Kompilyatsiya manba kodni mashina kodiga aylantiradi.
          </p>
        </div>
        <div className="rounded-[1vw] border border-line bg-panel p-[2.4vw]">
          <div className="font-mono text-primary text-[2.4vw] font-bold">02</div>
          <p className="font-body text-text text-[1.7vw] mt-[1.5vh] leading-snug text-pretty">
            To'rt bosqich: preprotsessor, kompilyatsiya, assembler, bog'lash.
          </p>
        </div>
        <div className="rounded-[1vw] border border-line bg-panel p-[2.4vw]">
          <div className="font-mono text-primary text-[2.4vw] font-bold">03</div>
          <p className="font-body text-text text-[1.7vw] mt-[1.5vh] leading-snug text-pretty">
            GCC, Clang, MSVC — bir til uchun turli kompilyatorlar.
          </p>
        </div>
      </div>

      <div className="absolute bottom-[8vh] left-[6vw] right-[6vw] flex items-center justify-between">
        <div className="font-mono text-[1.6vw]">
          <span className="text-green">~/cpp</span>
          <span className="text-muted"> $ </span>
          <span className="text-text">echo "Rahmat!"</span>
        </div>
        <span className="font-mono text-muted text-[1.4vw]">11 / 11</span>
      </div>
    </div>
  );
}
