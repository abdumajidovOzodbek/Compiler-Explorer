export default function HelloWorld() {
  return (
    <div className="w-screen h-screen overflow-hidden relative bg-bg font-body">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(91,155,255,0.12),transparent_45%)]" />

      <div className="absolute top-[7vh] left-[6vw] right-[6vw] flex items-end justify-between">
        <div>
          <div className="font-mono text-accent text-[1.4vw] tracking-[0.25em]">
            // AMALIY MISOL — 01
          </div>
          <h2 className="font-display font-bold text-text text-[4.4vw] leading-tight mt-[1vh]">
            Birinchi dastur: Salom, Dunyo!
          </h2>
        </div>
      </div>

      <div className="absolute top-[27vh] left-[6vw] w-[48vw] rounded-[1vw] border border-line bg-panel overflow-hidden">
        <div className="flex items-center gap-[0.8vw] px-[1.5vw] py-[1.4vh] border-b border-line bg-bg/40">
          <span className="w-[1vw] h-[1vw] rounded-full bg-red" />
          <span className="w-[1vw] h-[1vw] rounded-full bg-accent" />
          <span className="w-[1vw] h-[1vw] rounded-full bg-green" />
          <span className="font-mono text-muted text-[1.3vw] ml-[1vw]">salom.cpp</span>
        </div>
        <div className="p-[2vw] font-mono text-[1.55vw] leading-[2.1]">
          <div><span className="text-orange">#include</span> <span className="text-green">&lt;iostream&gt;</span></div>
          <div><span className="text-red">using namespace</span> std;</div>
          <div className="h-[1.4vh]" />
          <div><span className="text-red">int</span> <span className="text-primary">main</span>() {"{"}</div>
          <div className="pl-[2vw]">cout &lt;&lt; <span className="text-green">"Salom, Dunyo!"</span> &lt;&lt; endl;</div>
          <div className="pl-[2vw]"><span className="text-red">return</span> <span className="text-sky">0</span>;</div>
          <div>{"}"}</div>
        </div>
      </div>

      <div className="absolute top-[27vh] right-[6vw] w-[36vw] rounded-[1vw] border border-line bg-black/50 overflow-hidden">
        <div className="flex items-center gap-[0.8vw] px-[1.5vw] py-[1.4vh] border-b border-line bg-bg/40">
          <span className="font-mono text-green text-[1.3vw]">TERMINAL</span>
        </div>
        <div className="p-[2vw] font-mono text-[1.5vw] leading-[2.2]">
          <div><span className="text-green">$</span> <span className="text-text">g++ salom.cpp -o salom</span></div>
          <div><span className="text-green">$</span> <span className="text-text">./salom</span></div>
          <div className="text-accent font-semibold mt-[1vh]">Salom, Dunyo!</div>
          <div className="text-muted mt-[2vh]">[ tugadi, kod: 0 ]</div>
        </div>
      </div>

      <div className="absolute bottom-[5.5vh] left-[6vw] right-[6vw] flex items-center justify-between font-mono text-muted text-[1.4vw]">
        <span>g++ — manba kodni bajariladigan faylga aylantiradi</span>
        <span>04 / 11</span>
      </div>
    </div>
  );
}
