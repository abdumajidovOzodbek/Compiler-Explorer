export default function Factorial() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_85%,rgba(91,155,255,0.12),transparent_45%)]" />

      <div className="absolute top-[7vh] left-[6vw] right-[6vw]">
        <div className="font-mono text-accent text-[1.4vw] tracking-[0.25em]">
          // AMALIY MISOL — 03
        </div>
        <h2 className="font-display font-bold text-text text-[4.4vw] leading-tight mt-[1vh]">
          Hisoblash: Faktorial (rekursiya)
        </h2>
      </div>

      <div className="absolute top-[27vh] left-[6vw] w-[48vw] rounded-[1vw] border border-line bg-panel overflow-hidden">
        <div className="flex items-center gap-[0.8vw] px-[1.5vw] py-[1.4vh] border-b border-line bg-bg/40">
          <span className="w-[1vw] h-[1vw] rounded-full bg-red" />
          <span className="w-[1vw] h-[1vw] rounded-full bg-accent" />
          <span className="w-[1vw] h-[1vw] rounded-full bg-green" />
          <span className="font-mono text-muted text-[1.3vw] ml-[1vw]">faktorial.cpp</span>
        </div>
        <div className="p-[1.8vw] font-mono text-[1.4vw] leading-[1.95]">
          <div><span className="text-orange">#include</span> <span className="text-green">&lt;iostream&gt;</span></div>
          <div><span className="text-red">using namespace</span> std;</div>
          <div className="h-[1vh]" />
          <div><span className="text-red">int</span> <span className="text-primary">faktorial</span>(<span className="text-red">int</span> n) {"{"}</div>
          <div className="pl-[2vw]"><span className="text-red">if</span> (n &lt;= <span className="text-sky">1</span>) <span className="text-red">return</span> <span className="text-sky">1</span>;</div>
          <div className="pl-[2vw]"><span className="text-red">return</span> n * <span className="text-primary">faktorial</span>(n - <span className="text-sky">1</span>);</div>
          <div>{"}"}</div>
          <div className="h-[1vh]" />
          <div><span className="text-red">int</span> <span className="text-primary">main</span>() {"{"}</div>
          <div className="pl-[2vw]">cout &lt;&lt; <span className="text-green">"5! = "</span> &lt;&lt; <span className="text-primary">faktorial</span>(<span className="text-sky">5</span>);</div>
          <div>{"}"}</div>
        </div>
      </div>

      <div className="absolute top-[27vh] right-[6vw] w-[36vw] flex flex-col gap-[2.5vh]">
        <div className="rounded-[1vw] border border-line bg-black/50 overflow-hidden">
          <div className="px-[1.5vw] py-[1.2vh] border-b border-line bg-bg/40">
            <span className="font-mono text-green text-[1.3vw]">TERMINAL</span>
          </div>
          <div className="p-[1.8vw] font-mono text-[1.5vw] leading-[2.1]">
            <div><span className="text-green">$</span> g++ faktorial.cpp -o f</div>
            <div><span className="text-green">$</span> ./f</div>
            <div className="text-accent font-semibold mt-[1vh]">5! = 120</div>
          </div>
        </div>
        <div className="rounded-[1vw] border border-line bg-panel p-[1.8vw]">
          <p className="font-body text-muted text-[1.5vw] leading-snug text-pretty">
            5 × 4 × 3 × 2 × 1 = <span className="text-accent font-mono">120</span>. Funksiya
            o'zini chaqiradi — bu rekursiya deyiladi.
          </p>
        </div>
      </div>

      <div className="absolute bottom-[5.5vh] right-[6vw] font-mono text-muted text-[1.4vw]">
        09 / 11
      </div>
    </div>
  );
}
