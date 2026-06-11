import { useState, useRef } from "react";

type Mode = "compiler" | "interpreter";

interface Stage {
  key: string;
  label: string;
  desc: string;
}

const COMPILER_STAGES: Stage[] = [
  { key: "pre", label: "Preprotsessor", desc: "#include va #define qayta ishlanadi" },
  { key: "comp", label: "Kompilyatsiya", desc: "Kod assembler tiliga aylanadi" },
  { key: "asm", label: "Assembler", desc: "Obyekt (.o) fayli yaratiladi" },
  { key: "link", label: "Bog'lash", desc: "Kutubxonalar ulanadi, .exe tayyor" },
  { key: "run", label: "Ishga tushirish", desc: "Mashina kodi protsessorda bajariladi" },
];

const INTERPRETER_STAGES: Stage[] = [
  { key: "parse", label: "Tahlil (Parsing)", desc: "Kod tokenlarga ajratiladi" },
  { key: "bytecode", label: "Oraliq kod", desc: "Bytecode'ga aylantiriladi" },
  { key: "exec", label: "Qatorma-qator", desc: "Har bir qator darhol bajariladi" },
];

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface Props {
  title: string;
  label: string;
  initialCode: string;
  slideNo: number;
  fileName?: string;
}

export default function CppPlayground({
  title,
  label,
  initialCode,
  slideNo,
  fileName = "dastur.cpp",
}: Props) {
  const [code, setCode] = useState(initialCode);
  const [mode, setMode] = useState<Mode>("compiler");
  const [running, setRunning] = useState(false);
  const [activeStage, setActiveStage] = useState(-1);
  const [output, setOutput] = useState("");
  const [isError, setIsError] = useState(false);
  const [done, setDone] = useState(false);
  const runId = useRef(0);

  const stages = mode === "compiler" ? COMPILER_STAGES : INTERPRETER_STAGES;

  async function compile(): Promise<{ text: string; error: boolean }> {
    try {
      const res = await fetch("https://wandbox.org/api/compile.json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          compiler: "gcc-head",
          options: "gnu++17",
        }),
      });
      const data = await res.json();
      if (data.status !== "0") {
        return {
          text:
            (data.compiler_error || data.program_error || "Xatolik yuz berdi").trim(),
          error: true,
        };
      }
      const out = (data.program_output ?? "").trim();
      return { text: out || "(dastur hech narsa chiqarmadi)", error: false };
    } catch (e) {
      return {
        text: "Tarmoq xatosi: kompilyatorga ulanib bo'lmadi. Internetni tekshiring.",
        error: true,
      };
    }
  }

  async function run() {
    if (running) return;
    const myRun = ++runId.current;
    setRunning(true);
    setDone(false);
    setOutput("");
    setIsError(false);
    setActiveStage(-1);

    const compilePromise = compile();

    for (let i = 0; i < stages.length; i++) {
      if (runId.current !== myRun) return;
      setActiveStage(i);
      await delay(mode === "compiler" ? 650 : 520);
    }

    const result = await compilePromise;
    if (runId.current !== myRun) return;
    setOutput(result.text);
    setIsError(result.error);
    setDone(true);
    setRunning(false);
  }

  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(91,155,255,0.12),transparent_45%)]" />

      <div className="absolute top-[5vh] left-[5vw] right-[5vw] flex items-end justify-between">
        <div>
          <div className="font-mono text-accent text-[1.25vw] tracking-[0.25em]">
            {label}
          </div>
          <h2 className="font-display font-bold text-text text-[3.6vw] leading-tight mt-[1vh]">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-[0.6vw] bg-panel border border-line rounded-full p-[0.4vw]">
          <button
            onClick={() => !running && setMode("compiler")}
            className={
              "font-mono text-[1.15vw] px-[1.4vw] py-[0.8vh] rounded-full transition-colors " +
              (mode === "compiler"
                ? "bg-primary text-bg font-bold"
                : "text-muted hover:text-text")
            }
          >
            Kompilyator
          </button>
          <button
            onClick={() => !running && setMode("interpreter")}
            className={
              "font-mono text-[1.15vw] px-[1.4vw] py-[0.8vh] rounded-full transition-colors " +
              (mode === "interpreter"
                ? "bg-accent text-bg font-bold"
                : "text-muted hover:text-text")
            }
          >
            Interpretator
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="absolute top-[22vh] left-[5vw] w-[45vw] h-[66vh] rounded-[1vw] border border-line bg-panel overflow-hidden flex flex-col">
        <div className="flex items-center gap-[0.7vw] px-[1.4vw] py-[1.4vh] border-b border-line bg-black/30">
          <span className="w-[0.9vw] h-[0.9vw] rounded-full bg-red" />
          <span className="w-[0.9vw] h-[0.9vw] rounded-full bg-accent" />
          <span className="w-[0.9vw] h-[0.9vw] rounded-full bg-green" />
          <span className="font-mono text-muted text-[1.1vw] ml-[0.8vw]">
            {fileName}
          </span>
          <span className="ml-auto font-mono text-muted/60 text-[0.95vw]">
            tahrirlash mumkin
          </span>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="flex-1 w-full bg-transparent text-text font-mono text-[1.15vw] leading-[1.7] p-[1.4vw] resize-none outline-none caret-primary"
        />
        <div className="px-[1.4vw] py-[1.6vh] border-t border-line bg-black/30 flex items-center gap-[1.2vw]">
          <button
            onClick={run}
            disabled={running}
            className={
              "font-mono font-bold text-[1.3vw] px-[2.2vw] py-[1.1vh] rounded-[0.6vw] transition-all " +
              (running
                ? "bg-line text-muted cursor-not-allowed"
                : "bg-green text-bg hover:brightness-110 active:scale-95")
            }
          >
            {running ? "Bajarilmoqda..." : "Kompilyatsiya va Ishga tushirish"}
          </button>
          <span className="font-mono text-muted text-[1vw]">
            {mode === "compiler"
              ? "g++ orqali to'liq kompilyatsiya"
              : "qatorma-qator bajarish (tushuncha)"}
          </span>
        </div>
      </div>

      {/* Pipeline + output */}
      <div className="absolute top-[22vh] right-[5vw] w-[40vw] h-[66vh] flex flex-col gap-[1.4vh]">
        <div className="rounded-[1vw] border border-line bg-panel p-[1.2vw] shrink-0">
          <div className="font-mono text-muted text-[1vw] tracking-[0.2em] mb-[1vh]">
            {mode === "compiler" ? "KOMPILYATSIYA QUVURI" : "INTERPRETATSIYA OQIMI"}
          </div>
          <div className="flex flex-col gap-[0.7vh]">
            {stages.map((s, i) => {
              const state =
                activeStage > i || (done && activeStage >= i)
                  ? "done"
                  : activeStage === i
                  ? "active"
                  : "idle";
              return (
                <div
                  key={s.key}
                  className={
                    "flex items-center gap-[1vw] rounded-[0.6vw] px-[1.1vw] py-[0.7vh] border transition-all duration-300 " +
                    (state === "active"
                      ? "border-primary bg-primary/10 scale-[1.02]"
                      : state === "done"
                      ? "border-green/40 bg-green/5"
                      : "border-line bg-black/20")
                  }
                >
                  <span
                    className={
                      "w-[1.8vw] h-[1.8vw] shrink-0 rounded-full flex items-center justify-center font-mono text-[0.95vw] font-bold transition-colors " +
                      (state === "active"
                        ? "bg-primary text-bg animate-pulse"
                        : state === "done"
                        ? "bg-green text-bg"
                        : "bg-line text-muted")
                    }
                  >
                    {state === "done" ? "✓" : i + 1}
                  </span>
                  <div className="min-w-0">
                    <div
                      className={
                        "font-mono text-[1.2vw] " +
                        (state === "idle" ? "text-muted" : "text-text")
                      }
                    >
                      {s.label}
                    </div>
                    <div className="font-body text-muted text-[0.95vw] truncate">
                      {s.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex-1 rounded-[1vw] border border-line bg-black/60 overflow-hidden flex flex-col">
          <div className="px-[1.4vw] py-[1.2vh] border-b border-line flex items-center gap-[0.8vw]">
            <span className="font-mono text-green text-[1vw]">TERMINAL</span>
            <span className="font-mono text-muted/60 text-[0.9vw]">— natija</span>
          </div>
          <div className="flex-1 p-[1.4vw] font-mono text-[1.2vw] leading-[1.7] overflow-auto">
            <div className="text-muted">
              <span className="text-green">~/cpp</span> $ g++ {fileName} -o dastur
              {" && "}./dastur
            </div>
            {running && !done && (
              <div className="text-accent mt-[1vh] animate-pulse">
                {mode === "compiler" ? "kompilyatsiya..." : "bajarilmoqda..."}
              </div>
            )}
            {done && (
              <pre
                className={
                  "mt-[1vh] whitespace-pre-wrap font-mono " +
                  (isError ? "text-red" : "text-accent")
                }
              >
                {output}
              </pre>
            )}
            {!running && !done && (
              <div className="text-muted/50 mt-[1vh]">
                Kodni tahrirlang va tugmani bosing...
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-[3vh] right-[5vw] font-mono text-muted text-[1.2vw]">
        {slideNo} / 11
      </div>
    </div>
  );
}
