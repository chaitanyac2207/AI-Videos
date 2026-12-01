import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, easeOut, prog } from "../ui";
import { ClipCar, ClipChat, ClipImage, ClipRobot, ClipSystems } from "../viz";

const CLIPS = [
  { name: "AI ROBOTS", Comp: ClipRobot }, { name: "AI ASSISTANTS", Comp: ClipChat }, { name: "SELF-DRIVING CARS", Comp: ClipCar },
  { name: "IMAGE GENERATION", Comp: ClipImage }, { name: "INTELLIGENT SYSTEMS", Comp: ClipSystems },
];
const QUESTIONS = ["How to become an AI Engineer?", "Which programming languages?", "Which technologies matter?", "ML → DL → GenAI : which first?", "Which jobs after learning?"];

export const S01: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[0].lines, dur);
  const wordP = easeOut(prog(f, 0, 50));
  const clipSpan = (L[3] - L[1]) / CLIPS.length;
  const ci = Math.min(CLIPS.length - 1, Math.max(0, Math.floor((f - L[1]) / clipSpan)));
  const ct = f - (L[1] + ci * clipSpan);
  const clipZoom = 1 + 0.06 * prog(ct, 0, clipSpan);
  return (
    <>
      <Sfx name="rise" at={0} vol={0.35} />
      <Sfx name="impact" at={46} vol={0.6} />
      {/* L0 – big reveal */}
      <Reveal at={4} out={L[1] - 6} dir="none" style={{ left: 0, top: 330, width: 1920 }}>
        <div style={{ textAlign: "center", fontSize: 150, fontWeight: 900, letterSpacing: 40 - 32 * wordP, color: C.blue, textShadow: `0 0 ${20 + 40 * wordP}px ${C.cyan}, 0 0 90px ${C.blue}66`, opacity: wordP, lineHeight: 1.05 }}>
          ARTIFICIAL<br />INTELLIGENCE
        </div>
      </Reveal>
      {/* L1–L2 – clips */}
      <Reveal at={L[1]} out={L[3] - 8} dir="scale" style={{ left: 110, top: 130 }}>
        <Card w={1100} h={720} pad={18} ring={C.blue}>
          <div style={{ width: "100%", height: 610, borderRadius: 20, overflow: "hidden", transform: `scale(${clipZoom})`, transformOrigin: "50% 50%" }}>{React.createElement(CLIPS[ci].Comp, { t: ct })}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 12 }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: C.rose, opacity: 0.5 + 0.5 * Math.sin(f / 5) }} />
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 3 }}>{CLIPS[ci].name}</div>
          </div>
        </Card>
      </Reveal>
      {CLIPS.map((_, i) => <Sfx key={i} name="swipe" at={L[1] + i * clipSpan} vol={0.25} />)}
      {/* L2 – demand */}
      <Reveal at={L[2]} out={L[3] - 6} dir="left" style={{ left: 1290, top: 330 }}>
        <Card w={520} h={300}><div style={{ fontSize: 30, fontWeight: 800, color: C.sub }}>AI JOBS ↗</div>
          <svg width={470} height={200}><polyline points="0,180 90,145 180,150 270,85 360,60 460,12" fill="none" stroke={C.green} strokeWidth={8} strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 - 600 * easeOut(prog(f, L[2] + 4, L[2] + 50))} /></svg></Card>
      </Reveal>
      {/* L3–L7 – questions */}
      {QUESTIONS.map((q, i) => (
        <React.Fragment key={q}>
          <Sfx name="pop" at={L[3 + i]} />
          <Reveal at={L[3 + i]} out={L[8] - 6} dir="up" style={{ left: 140 + (i % 2) * 780 + (i === 4 ? 390 : 0), top: 250 + Math.floor(i / 2) * 230 }}>
            <Card w={720} h={170} ring={i === 0 ? C.blue : undefined} style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 84, height: 84, flex: "none", borderRadius: 42, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontSize: 58, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>?</div>
              <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.2 }}>{q}</div>
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      {/* L8 – title */}
      <Sfx name="whoosh" at={L[8]} />
      <Sfx name="chime" at={L[8] + 18} vol={0.35} />
      <Reveal at={L[8]} dir="scale" style={{ left: 0, top: 250, width: 1920 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 112, fontWeight: 900, letterSpacing: -2, lineHeight: 1.04, color: C.ink }}>THE COMPLETE<br /><span style={{ color: C.blue, textShadow: `0 0 40px ${C.cyan}88` }}>AI ENGINEER</span> ROADMAP</div>
          <div style={{ marginTop: 34, fontSize: 48, fontWeight: 800, letterSpacing: 8, color: C.sub }}>ZERO TO ADVANCED | 2026–2027</div>
        </div>
      </Reveal>
      {/* L9 – promise chips */}
      <Reveal at={L[9]} dir="up" style={{ left: 0, top: 700, width: 1920 }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 28 }}>{["Projects", "Job Opportunities", "Salaries (India)"].map((t, i) => <Pill key={t} text={t} size={34} color={[C.blue, C.cyan, C.violet][i]} solid />)}</div>
      </Reveal>
    </>
  );
};
