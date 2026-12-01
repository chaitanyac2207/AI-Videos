import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, easeOut, prog, pulse } from "../ui";

const STEPS = ["Beginner", "Programmer", "ML Developer", "AI Developer", "AI Engineer"];
const REM = [{ t: "You don’t need to know everything first", te: "అన్నీ తెలిసి ఉండాల్సిన అవసరం లేదు", line: 1 }, { t: "Don’t skip practical exercises", te: "Practicals skip చేయకండి", line: 3 }, { t: "Be consistent", te: "Consistent గా ఉండండి", line: 5 }];

export const C09: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[8].lines, dur);
  const mark = [L[0], L[2], L[5], L[8], L[11]];
  const idx = mark.reduce((m, a, i) => (f >= a ? i : m), 0);
  const prev = Math.max(0, idx - 1);
  const mv = easeOut(prog(f, mark[idx], mark[idx] + 24));
  const stepX = (i: number) => 900 + i * 182;
  const stepTop = (i: number) => 860 - (110 + i * 90);
  const mx = (idx === 0 ? 0 : stepX(prev) + (stepX(idx) - stepX(prev)) * mv) + 85;
  const my = (idx === 0 ? stepTop(0) : stepTop(prev) + (stepTop(idx) - stepTop(prev)) * mv) - 96;
  const fade = 1 - prog(f, L[15] - 6, L[15] + 8);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <StageHeading title="Final Motivation" te="చివరి మాట" accent={C.blue} no="CONCLUSION" />
        {REM.map((r, i) => (
          <React.Fragment key={r.t}>
            <Sfx name="pop" at={L[r.line]} />
            <Reveal at={L[r.line]} out={L[12] - 4} dir="right" style={{ left: 110, top: 200 + i * 190 }}>
              <Card w={720} h={165} pad={20} ring={f >= L[r.line] && f < L[r.line + 2] ? C.blue : undefined} style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div style={{ width: 84, height: 84, flex: "none", borderRadius: 42, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontSize: 50, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
                <div><div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.15 }}>{r.t}</div><div style={{ fontSize: 23, fontWeight: 600, color: C.sub }}>{r.te}</div></div>
              </Card>
            </Reveal>
          </React.Fragment>
        ))}
        {[[7, 8, "Difficult at first? That’s completely normal", C.amber], [8, 9, "Don’t rush to finish all 45 videos", C.rose], [9, 10, "Focus on concepts + building projects", C.green], [10, 12, "Goal: real AI applications + AI Engineer opportunities", C.blue]].map(([a, b, t, c], i) => (
          <Reveal key={i} at={L[a as number]} out={L[b as number] - 4} dir="up" style={{ left: 110, top: 790 }}><Pill text={t as string} size={30} solid color={c as string} /></Reveal>
        ))}
        {/* next video */}
        <Reveal at={L[12]} dir="right" style={{ left: 110, top: 250 }}>
          <Card w={720} h={300} ring={C.cyan}><div style={{ fontSize: 24, fontWeight: 900, color: C.cyan, letterSpacing: 3 }}>NEXT · VIDEO 2</div><div style={{ fontSize: 40, fontWeight: 800, marginTop: 10, lineHeight: 1.15 }}>Installing Required Software & Setting Up the Development Environment</div><div style={{ marginTop: 16 }}><Pill text="Python programming setup 🐍" size={26} color={C.blue} /></div></Card>
        </Reveal>
        {/* staircase */}
        {STEPS.map((s, i) => (
          <Reveal key={s} at={L[0] + 10 + i * 8} dir="up" dist={60} style={{ left: stepX(i), top: stepTop(i) }}>
            <div style={{ width: 172, height: 110 + i * 90, borderRadius: "22px 22px 0 0", background: `linear-gradient(180deg, ${i === idx ? C.cyan : "#fff"}, ${i <= idx ? C.blue + "33" : "#EAF4FF"})`, border: `4px solid ${i <= idx ? C.blue : C.line}`, boxSizing: "border-box", padding: "14px 8px", textAlign: "center", fontSize: 27, fontWeight: 900, color: i === idx ? "#fff" : C.ink }}>{s}</div>
          </Reveal>
        ))}
        <div style={{ position: "absolute", left: mx - 40, top: my - Math.sin(mv * Math.PI) * 30, fontSize: 76 }}>🚀</div>
        <Sfx name="swipe" at={L[2]} vol={0.3} /><Sfx name="swipe" at={L[5]} vol={0.3} /><Sfx name="swipe" at={L[8]} vol={0.3} /><Sfx name="chime" at={L[11]} vol={0.3} />
        <Reveal at={L[14]} dir="up" style={{ left: 110, top: 640 }}><Pill text="Thank you for watching 🙏" size={34} color={C.blue} /></Reveal>
      </div>
      <Sfx name="impact" at={L[15]} vol={0.5} /><Sfx name="chime" at={L[15] + 6} vol={0.4} />
      <Reveal at={L[15]} dir="scale" style={{ left: 0, top: 300, width: 1920 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 120, fontWeight: 900, letterSpacing: -1, color: C.blue, textShadow: `0 0 ${30 + 26 * pulse(f, 60)}px ${C.cyan}` }}>LEARN. PRACTISE.<br />BUILD. GROW.</div>
          <div style={{ marginTop: 40, fontSize: 48, fontWeight: 800, color: C.sub }}>Let’s begin our AI Engineering journey! 🚀</div>
        </div>
      </Reveal>
    </>
  );
};
