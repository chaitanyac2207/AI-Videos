import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, easeOut, prog, pulse } from "../ui";
import { Bar, Browser, Btn, Cursor, Term, TL, Win, on } from "../mock";

export const D05: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[4].lines, dur);
  const p1End = L[6] - 4, p2End = L[8] - 4, p3End = L[12] - 4;
  const back = easeOut(prog(f, L[5], L[5] + 30));
  const nodes = [{ x: 330, t: "v1", d: "Today", c: C.blue, at: L[3] }, { x: 760, t: "v2", d: "Tomorrow", c: C.cyan, at: L[3] + 20 }, { x: 1190, t: "v3", d: "New change", c: C.rose, at: L[4] }];
  const term: TL[] = [{ t: "git --version", at: L[13], kind: "cmd" }, { t: "git version 2.x.x.windows.1", at: L[14], kind: "out" }, { t: "✔ Git is ready!", at: L[15], kind: "ok" }];
  const page = f >= L[11] ? 3 : f >= L[10] ? 2 : 1;
  return (
    <>
      <StageHeading title="Installing Git" te="Git install చేద్దాం" accent={C.blue} no="STEP 3" />
      {/* P1 why Git */}
      <Reveal at={L[1]} out={p1End} dir="right" style={{ left: 110, top: 215 }}><Card w={1700} h={120} ring={C.amber} style={{ display: "flex", alignItems: "center", gap: 24 }}><div style={{ fontSize: 66 }}>🕘</div><div style={{ fontSize: 42, fontWeight: 800 }}>Git = track changes & go back to older versions</div></Card></Reveal>
      <Reveal at={L[2]} out={p1End} dir="up" style={{ left: 110, top: 380 }}><Card w={150} h={150} style={{ textAlign: "center", padding: 10 }}><div style={{ fontSize: 76 }}>💻</div></Card></Reveal>
      <Reveal at={L[2]} out={p1End} dir="up" style={{ left: 280, top: 430 }}><Pill text="AI application" size={28} solid color={C.violet} /></Reveal>
      {f < p1End && <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
        {f >= L[3] && <line x1={330} y1={620} x2={Math.min(1190, 330 + (f - L[3]) * 22)} y2={620} stroke={C.line} strokeWidth={10} strokeLinecap="round" />}
        {f >= L[5] && <path d={`M1190 560 Q975 430 ${1190 - 430 * back} 560`} stroke={C.green} strokeWidth={8} fill="none" strokeDasharray="14 10" />}
      </svg>}
      {nodes.map((n) => <Reveal key={n.t} at={n.at} out={p1End} dir="scale" style={{ left: n.x - 70, top: 550 }}>
        <div style={{ textAlign: "center" }}><div style={{ width: 140, height: 140, borderRadius: 70, background: "#fff", border: `7px solid ${n.c}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: n.t === "v3" ? 62 : 48, fontWeight: 900, color: n.c, boxShadow: `0 10px 26px ${n.c}44` }}>{n.t === "v3" ? "❌" : n.t}</div><div style={{ fontSize: 28, fontWeight: 800, marginTop: 10 }}>{n.d}</div></div>
      </Reveal>)}
      <Reveal at={L[4]} out={p1End} dir="up" style={{ left: 1030, top: 770 }}><Pill text="New change → error!" size={30} solid color={C.rose} /></Reveal>
      <Reveal at={L[5] + 20} out={p1End} dir="scale" style={{ left: 440, top: 770 }}><Pill text="↩ Back to the working version ✓" size={32} solid color={C.green} /></Reveal>
      <Sfx name="pop" at={L[2]} /><Sfx name="pop" at={L[3]} /><Sfx name="impact" at={L[4]} vol={0.3} /><Sfx name="swipe" at={L[5]} vol={0.35} /><Sfx name="chime" at={L[5] + 24} vol={0.3} />
      {/* P2 website */}
      <Reveal at={L[6]} out={p2End} dir="up" style={{ left: 190, top: 205 }}>
        <Browser url="https://git-scm.com/install/windows" at={L[6]} w={1540} h={670}>
          <div style={{ padding: "40px 54px" }}>
            <div style={{ fontSize: 58, fontWeight: 900 }}>Git for Windows</div>
            <div style={{ fontSize: 28, color: C.sub, fontWeight: 600, margin: "8px 0 40px" }}>Download the latest Git installer</div>
            <div style={{ padding: "24px 30px", borderRadius: 16, background: f >= L[7] ? `${C.cyan}22` : "#F3F8FF", border: `3px solid ${f >= L[7] ? C.cyan : "transparent"}`, display: "flex", alignItems: "center", fontSize: 34, fontWeight: 800 }}><span style={{ flex: 1 }}>Git for Windows Setup — 64-bit</span><Btn label="Download ⬇" primary hot={f >= L[7]} f={f} /></div>
          </div>
        </Browser>
      </Reveal>
      <Sfx name="whoosh" at={L[6]} vol={0.3} /><Sfx name="click" at={L[7]} />
      {/* P3 installer */}
      <Reveal at={L[8]} out={p3End} dir="right" style={{ left: 110, top: 205 }}>
        <Win title="Git Setup" w={1000} h={640}>
          <div style={{ padding: "30px 44px" }}>
            <div style={{ fontSize: 38, fontWeight: 900 }}>{["", "Information", "Select Components", "Ready to Install"][page]}</div>
            <div style={{ fontSize: 26, color: C.sub, margin: "10px 0 24px", fontWeight: 600 }}>{page === 3 ? "Setup is ready to begin installing Git." : "Recommended default options — just keep them."}</div>
            {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12, opacity: 0.4 + 0.6 * prog(f, L[8] + i * 4, L[8] + 10 + i * 4) }}><div style={{ width: 30, height: 30, borderRadius: 6, background: C.blue, color: "#fff", fontWeight: 900, fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div><div style={{ height: 14, borderRadius: 7, background: C.line, width: 260 + (i % 3) * 120 }} /></div>)}
            {f >= L[11] + 8 && <div style={{ marginTop: 16 }}><Bar p={easeOut(prog(f, L[11] + 8, L[11] + 60))} w={880} /></div>}
            <div style={{ position: "absolute", right: 36, bottom: 24, display: "flex", gap: 14 }}><Btn label="Back" /><Btn label={page === 3 ? "Install" : "Next"} primary hot f={f} /></div>
          </div>
        </Win>
      </Reveal>
      <Reveal at={L[10]} out={p3End} dir="left" style={{ left: 1150, top: 300 }}><Card w={660} h={220} ring={C.green}><div style={{ fontSize: 34, fontWeight: 900, color: C.green }}>For beginners</div><div style={{ fontSize: 34, fontWeight: 800, marginTop: 6 }}>Default options are enough ✓</div></Card></Reveal>
      {on(f, L[8], p3End) && <Cursor x={880 + 30 * Math.sin(f / 14)} y={740} click={on(f, L[9], L[9] + 6) || on(f, L[11], L[11] + 6)} />}
      <Sfx name="click" at={L[9]} vol={0.4} /><Sfx name="click" at={L[10]} vol={0.4} /><Sfx name="click" at={L[11]} vol={0.4} />
      {/* P4 verify */}
      <Reveal at={L[12]} dir="right" style={{ left: 110, top: 210 }}><Term lines={term} w={1100} h={380} prompt="PS C:\Users\You>" size={32} /></Reveal>
      <Reveal at={L[15]} dir="scale" style={{ left: 1270, top: 240 }}><Card w={540} h={300} ring={C.green} style={{ textAlign: "center", boxShadow: `0 0 ${16 + 24 * pulse(f, 40)}px ${C.green}66` }}><div style={{ fontSize: 110 }}>✅</div><div style={{ fontSize: 44, fontWeight: 900, color: C.green }}>Git is ready</div></Card></Reveal>
      {["Git commands", "GitHub repositories", "Branches", "Collaboration"].map((t, i) => <Reveal key={t} at={L[16] + i * 9} dir="up" dist={26} style={{ left: 110 + i * 440, top: 680 }}><Card w={410} h={110} style={{ display: "flex", alignItems: "center", justifyContent: "center", fontSize: 31, fontWeight: 800 }}>{t}</Card></Reveal>)}
      <Reveal at={L[16]} dir="down" style={{ left: 110, top: 625 }}><Pill text="Coming later in this course" size={26} color={C.sub} /></Reveal>
      <Sfx name="click" at={L[13]} vol={0.4} /><Sfx name="chime" at={L[15]} vol={0.4} /><Sfx name="pop" at={L[16]} />
    </>
  );
};
