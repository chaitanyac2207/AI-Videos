import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading, prog, pulse } from "../ui";

const ITEMS = [
  { t: "Python installed", chip: "Python", line: 1, d: 0 }, { t: "VS Code installed", chip: "VS Code", line: 2, d: 0 }, { t: "Python extension installed", chip: "", line: 2, d: 14 },
  { t: "Pylance installed", chip: "", line: 2, d: 28 }, { t: "Git installed", chip: "Git", line: 3, d: 0 }, { t: "Project folder created", chip: "", line: 4, d: 0 }, { t: "First Python program executed", chip: "", line: 5, d: 0 },
];

export const D09: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[8].lines, dur);
  const fade = 1 - prog(f, L[10] - 6, L[10] + 8);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <StageHeading title="Final Verification" te="Final check" accent={C.blue} no="CHECKLIST" />
        <Sfx name="whoosh" at={L[0]} vol={0.3} />
        <Reveal at={L[0] + 6} dir="right" style={{ left: 110, top: 190 }}>
          <Card w={1110} h={680} pad={18} ring={C.blue}>
            {ITEMS.map((it, i) => {
              const at = L[it.line] + it.d;
              return (
                <div key={it.t} style={{ display: "flex", alignItems: "center", gap: 20, height: 90, padding: "0 14px", borderBottom: i < 6 ? `2px solid ${C.mist}` : "none" }}>
                  <div style={{ width: 54, height: 54, borderRadius: 27, flex: "none", border: `4px solid ${f >= at ? C.green : C.line}`, background: f >= at ? C.green : "#fff", color: "#fff", fontSize: 36, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${f >= at ? 1 + 0.25 * Math.max(0, 1 - (f - at) / 8) : 1})` }}>{f >= at ? "✓" : ""}</div>
                  <div style={{ fontSize: 36, fontWeight: 800, flex: 1, color: f >= at ? C.ink : C.sub }}>{it.t}</div>
                  {it.chip && f >= at && <Chip name={it.chip} size={44} />}
                </div>
              );
            })}
          </Card>
        </Reveal>
        {ITEMS.map((it) => <Sfx key={it.t} name="click" at={L[it.line] + it.d} vol={0.35} />)}
        <Reveal at={L[6]} dir="left" style={{ left: 1260, top: 200 }}><Card w={550} h={190} ring={C.cyan} style={{ textAlign: "center" }}><div style={{ fontSize: 66 }}>💻</div><div style={{ fontSize: 31, fontWeight: 900 }}>Do all steps on <span style={{ color: C.blue }}>your own</span> computer</div></Card></Reveal>
        <Reveal at={L[7]} dir="left" style={{ left: 1260, top: 420 }}><Card w={550} h={190} ring={C.amber} style={{ textAlign: "center" }}><div style={{ fontSize: 66 }}>⏸️ 🔧</div><div style={{ fontSize: 31, fontWeight: 900 }}>Error? Pause the video & solve it first</div></Card></Reveal>
        <Reveal at={L[8]} dir="left" style={{ left: 1260, top: 640 }}>
          <Card w={550} h={230} ring={C.green} style={{ boxShadow: `0 0 ${14 + 18 * pulse(f, 45)}px ${C.green}55` }}><div style={{ fontSize: 22, fontWeight: 900, color: C.green, letterSpacing: 3 }}>NEXT · VIDEO 3</div><div style={{ fontSize: 34, fontWeight: 900, lineHeight: 1.15, margin: "6px 0 12px" }}>Python Basics</div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{["Variables", "Data types", "Operators"].map((t, i) => <Reveal key={t} at={L[9] + i * 8} dir="scale" style={{ position: "relative" as const }}><Pill text={t} size={24} solid color={[C.blue, C.cyan, C.violet][i]} /></Reveal>)}</div></Card>
        </Reveal>
        <Sfx name="pop" at={L[6]} /><Sfx name="pop" at={L[7]} /><Sfx name="chime" at={L[8]} vol={0.35} />
      </div>
      <Sfx name="impact" at={L[10]} vol={0.45} /><Sfx name="chime" at={L[10] + 6} vol={0.4} />
      <Reveal at={L[10]} dir="scale" style={{ left: 0, top: 330, width: 1920 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 120, fontWeight: 900, color: C.blue, textShadow: `0 0 ${30 + 24 * pulse(f, 60)}px ${C.cyan}` }}>Thank you for watching! 🙏</div>
          <Reveal at={L[11]} dir="up" style={{ position: "relative" as const, marginTop: 30 }}><div style={{ fontSize: 52, fontWeight: 800, color: C.sub }}>See you in the next video 👋</div></Reveal>
        </div>
      </Reveal>
    </>
  );
};
