export default function Optimization() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_85%,rgba(246,183,60,0.10),transparent_45%)]" />

      <div className="absolute top-[8vh] left-[6vw] right-[6vw]">
        <div className="font-mono text-accent text-[1.4vw] tracking-[0.25em]">
          // 06 — OPTIMIZATSIYA
        </div>
        <h2 className="font-display font-bold text-text text-[5vw] leading-tight mt-[1.5vh]">
          Optimizatsiya darajalari
        </h2>
      </div>

      <div className="absolute top-[35vh] left-[6vw] w-[40vw]">
        <p className="font-body text-text text-[1.9vw] leading-relaxed text-pretty">
          Kompilyatorga maxsus bayroqlar berib, kodni{" "}
          <span className="text-accent font-semibold">tezroq</span> yoki{" "}
          <span className="text-primary font-semibold">ixchamroq</span> qilishni
          so'rash mumkin.
        </p>
        <div className="mt-[3vh] rounded-[1vw] border border-line bg-black/50 p-[1.8vw] font-mono text-[1.5vw] leading-[2.1]">
          <div><span className="text-green">$</span> g++ -O2 dastur.cpp -o dastur</div>
        </div>
      </div>

      <div className="absolute top-[35vh] right-[6vw] w-[42vw] flex flex-col gap-[1.6vh]">
        <div className="flex items-center gap-[1.5vw] rounded-[0.8vw] border border-line bg-panel px-[1.8vw] py-[1.6vh]">
          <span className="font-mono text-primary text-[2vw] font-bold w-[6vw]">-O0</span>
          <span className="font-body text-muted text-[1.5vw]">Optimizatsiyasiz — tezkor kompilyatsiya, sozlash uchun</span>
        </div>
        <div className="flex items-center gap-[1.5vw] rounded-[0.8vw] border border-line bg-panel px-[1.8vw] py-[1.6vh]">
          <span className="font-mono text-primary text-[2vw] font-bold w-[6vw]">-O1</span>
          <span className="font-body text-muted text-[1.5vw]">Asosiy optimizatsiya — muvozanat</span>
        </div>
        <div className="flex items-center gap-[1.5vw] rounded-[0.8vw] border border-accent/50 bg-panel px-[1.8vw] py-[1.6vh]">
          <span className="font-mono text-accent text-[2vw] font-bold w-[6vw]">-O2</span>
          <span className="font-body text-text text-[1.5vw]">Kuchli optimizatsiya — eng ko'p ishlatiladigan</span>
        </div>
        <div className="flex items-center gap-[1.5vw] rounded-[0.8vw] border border-line bg-panel px-[1.8vw] py-[1.6vh]">
          <span className="font-mono text-primary text-[2vw] font-bold w-[6vw]">-O3</span>
          <span className="font-body text-muted text-[1.5vw]">Maksimal tezlik — hajm kattalashishi mumkin</span>
        </div>
      </div>

      <div className="absolute bottom-[6vh] right-[6vw] font-mono text-muted text-[1.4vw]">
        10 / 11
      </div>
    </div>
  );
}
