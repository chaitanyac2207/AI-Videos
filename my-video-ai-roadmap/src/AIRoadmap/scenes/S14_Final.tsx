import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Reveal, Sfx, easeOut, prog, pulse } from "../ui";

const NODES = [
  { t: "Programming", e: "🐍", at: 1 }, { t: "Math & Stats", e: "➗", at: 2 }, { t: "Data Science", e: "📊", at: 3 }, { t: "Machine Learning", e: "🤖", at: 4 }, { t: "Deep Learning", e: "🧠", at: 4 },
  { t: "Specializations", e: "🎯", at: 5 }, { t: "Generative AI", e: "✨", at: 6 }, { t: "AI Agents", e: "🕹️", at: 7 }, { t: "Deploy & MLOps", e: "☁️", at: 8 }, { t: "Projects & Jobs", e: "💼", at: 9 },
];
const pos = (i: number) => (i < 5 ? { x: 250 + i * 350, y: 330 } : { x: 250 + (9 - i) * 350, y: 640 });
const MSG: [number, string][] = [[11, "No need to master everything"], [12, "Foundation first"], [13, "Then choose your specialization"], [14, "Write code · Build projects · Solve problems"], [15, "Consistency beats cramming"], [16, "Step by step"]];

export const S14: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[13].lines, dur);
  const dim = prog(f, L[10], L[10] + 14);
  const zoom = 1.22 - 0.22 * easeOut(prog(f, L[17], dur - 12));
  const path = NODES.map((_, i) => pos(i)).map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
  const dists = [0, 350, 700, 1050, 1400, 1710, 2060, 2410, 2760, 3110];
  const litIdx = NODES.reduce((m, n, i) => (f >= L[n.at] ? i : m), -1);
  const drawn = litIdx < 0 ? 0 : dists[litIdx];
  return (
    <>
      {/* roadmap nodes */}
      <div style={{ position: "absolute", inset: 0, opacity: (1 - dim * 0.72) * (1 - prog(f, L[17], L[17] + 14)), transform: `scale(${1 - dim * 0.12})` }}>
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <path d={path} stroke={C.line} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={path} stroke={C.blue} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={3200} strokeDashoffset={3200 - drawn} />
        </svg>
        {NODES.map((n, i) => {
          const p = pos(i);
          const lit = f >= L[n.at];
          const g = lit ? 0.5 + 0.5 * pulse(f - L[n.at], 50) : 0;
          return (
            <React.Fragment key={n.t}>
              {lit && <Sfx name="pop" at={L[n.at] + (i === 4 ? 6 : 0)} vol={0.35} />}
              <div style={{ position: "absolute", left: p.x - 62, top: p.y - 62 }}>
                <div style={{ width: 124, height: 124, borderRadius: 62, background: lit ? `linear-gradient(135deg, ${C.blue}, ${C.cyan})` : "#fff", border: `6px solid ${lit ? "#fff" : C.line}`, boxShadow: lit ? `0 0 ${20 + g * 30}px ${C.cyan}` : "0 8px 20px rgba(20,70,160,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 58, transform: `scale(${lit ? 1 : 0.88})` }}>{n.e}</div>
                <div style={{ position: "absolute", top: 136, left: -50, width: 224, textAlign: "center", fontSize: 28, fontWeight: 800, color: lit ? C.ink : C.sub }}>{i + 1}. {n.t}</div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      {/* heading for revision */}
      <Reveal at={2} out={L[10]} dir="down" style={{ left: 0, top: 70, width: 1920 }}><div style={{ textAlign: "center", fontSize: 70, fontWeight: 900 }}>Complete <span style={{ color: C.blue }}>Roadmap</span> Revision</div></Reveal>
      {/* key messages */}
      {MSG.map(([li, text], i) => (
        <Reveal key={text} at={L[li]} out={(MSG[i + 1] ? L[MSG[i + 1][0]] : L[17]) - 4} dir="scale" style={{ left: 0, top: 440, width: 1920 }}>
          <div style={{ textAlign: "center" }}><span style={{ display: "inline-block", padding: "26px 70px", borderRadius: 50, background: "#fff", border: `4px solid ${C.blue}`, boxShadow: `0 20px 60px ${C.blue}33`, fontSize: 64, fontWeight: 900, color: C.ink }}>{text}</span></div>
        </Reveal>
      ))}
      <Sfx name="chime" at={L[17]} vol={0.45} /><Sfx name="impact" at={L[17]} vol={0.5} /><Sfx name="rise" at={L[16]} vol={0.25} />
      {/* title + ending */}
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})` }}>
        <Reveal at={L[17]} out={L[20] - 6} dir="scale" style={{ left: 0, top: 330, width: 1920 }}>
          <div style={{ textAlign: "center", fontSize: 150, fontWeight: 900, letterSpacing: -2, color: C.blue, textShadow: `0 0 ${30 + 25 * pulse(f, 60)}px ${C.cyan}` }}>BECOME AN<br />AI ENGINEER</div>
        </Reveal>
        <Reveal at={L[18]} out={L[20] - 6} dir="up" style={{ left: 0, top: 760, width: 1920 }}><div style={{ textAlign: "center", fontSize: 46, fontWeight: 800, color: C.sub }}>Don’t just <span style={{ color: C.ink }}>use</span> Artificial Intelligence.</div></Reveal>
        <Reveal at={L[19]} out={L[20] - 6} dir="up" style={{ left: 0, top: 830, width: 1920 }}><div style={{ textAlign: "center", fontSize: 54, fontWeight: 900, color: C.blue }}>Learn how to build it.</div></Reveal>
        <Reveal at={L[20]} dir="scale" style={{ left: 0, top: 300, width: 1920 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 100, fontWeight: 900, lineHeight: 1.05, textShadow: `0 0 ${24 + 20 * pulse(f, 70)}px ${C.cyan}88` }}>THE COMPLETE<br /><span style={{ color: C.blue }}>AI ENGINEER</span> ROADMAP</div>
            <div style={{ marginTop: 50, fontSize: 60, fontWeight: 900, letterSpacing: 6, color: C.sub }}>LEARN → BUILD → DEPLOY → GET HIRED</div>
          </div>
        </Reveal>
      </div>
    </>
  );
};
