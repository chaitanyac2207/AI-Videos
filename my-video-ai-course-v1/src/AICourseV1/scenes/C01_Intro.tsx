import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, easeOut, prog } from "../ui";
import { ClipChat, ClipData, ClipLaptop, ClipRobot, ClipSystems, NeuralNet } from "../viz";

const CLIPS = [
  { name: "AI NETWORKS", Comp: ClipSystems }, { name: "AI ROBOT", Comp: ClipRobot }, { name: "LAPTOP + CODE", Comp: ClipLaptop },
  { name: "AI CHATBOT", Comp: ClipChat }, { name: "WORKING WITH DATA", Comp: ClipData },
];
const BIG = (
  <div style={{ textAlign: "center" }}>
    <div style={{ fontSize: 118, fontWeight: 900, letterSpacing: -2, lineHeight: 1.04 }}>COMPLETE <span style={{ color: C.blue, textShadow: `0 0 40px ${C.cyan}88` }}>AI ENGINEER</span><br />ROADMAP</div>
    <div style={{ marginTop: 30, fontSize: 46, fontWeight: 800, color: C.sub, letterSpacing: 2 }}>From Zero to Advanced – Learn Step by Step</div>
  </div>
);

export const C01: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[0].lines, dur);
  const span = (L[7] - L[2]) / CLIPS.length;
  const ci = Math.min(CLIPS.length - 1, Math.max(0, Math.floor((f - L[2]) / span)));
  const ct = f - (L[2] + ci * span);
  const zoom = 1 + 0.06 * prog(ct, 0, span);
  const net = easeOut(prog(f, 0, 40));
  return (
    <>
      <Sfx name="rise" at={0} vol={0.3} /><Sfx name="impact" at={34} vol={0.55} />
      <Reveal at={0} out={L[2] - 6} dir="none" style={{ left: 210, top: 120, opacity: 0.22 * net }}><NeuralNet w={1500} h={800} layers={[4, 7, 7, 4]} t={f} r={20} /></Reveal>
      <Reveal at={8} out={L[2] - 6} dir="scale" style={{ left: 0, top: 360, width: 1920 }}>{BIG}</Reveal>
      {/* compact title + clips */}
      <Reveal at={L[2]} dir="right" style={{ left: 110, top: 48 }}>
        <div style={{ fontSize: 54, fontWeight: 900, lineHeight: 1.05 }}>COMPLETE <span style={{ color: C.blue }}>AI ENGINEER</span> ROADMAP</div>
        <div style={{ fontSize: 28, fontWeight: 700, color: C.sub, marginTop: 4 }}>From Zero to Advanced – Learn Step by Step</div>
      </Reveal>
      <Reveal at={L[2]} out={L[8] - 8} dir="scale" style={{ left: 110, top: 190 }}>
        <Card w={1100} h={680} pad={18} ring={C.blue}>
          <div style={{ width: "100%", height: 580, borderRadius: 20, overflow: "hidden", transform: `scale(${zoom})` }}>{React.createElement(CLIPS[ci].Comp, { t: ct })}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 10 }}><div style={{ width: 16, height: 16, borderRadius: 8, background: C.rose, opacity: 0.5 + 0.5 * Math.sin(f / 5) }} /><div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 3 }}>{CLIPS[ci].name}</div></div>
        </Card>
      </Reveal>
      {CLIPS.map((_, i) => <Sfx key={i} name="swipe" at={L[2] + i * span} vol={0.22} />)}
      {/* right side points */}
      <Reveal at={L[3]} out={L[5] - 4} dir="left" style={{ left: 1280, top: 260 }}><Card w={530} h={230} ring={C.green}><div style={{ fontSize: 34, fontWeight: 800, color: C.green }}>No programming?</div><div style={{ fontSize: 34, fontWeight: 800 }}>No problem ✓</div><div style={{ fontSize: 26, color: C.sub, fontWeight: 600, marginTop: 8 }}>Math · AI · Coding — from zero</div></Card></Reveal>
      <Reveal at={L[5]} out={L[6] - 4} dir="left" style={{ left: 1280, top: 300 }}><Pill text="✗ Not just theory" size={40} color={C.rose} solid /></Reveal>
      {["Write code", "Execute programs", "Understand outputs", "Real-world projects"].map((k, i) => <Reveal key={k} at={L[6] + i * 9} out={L[8] - 8} dir="left" dist={30} style={{ left: 1280, top: 240 + i * 100 }}><Pill text={`▶ ${k}`} size={34} color={[C.blue, C.cyan, C.violet, C.green][i]} solid /></Reveal>)}
      <Reveal at={L[7]} out={L[8] - 8} dir="up" style={{ left: 1280, top: 670 }}><Pill text="🎯 AI Engineer — job ready" size={32} color={C.amber} /></Reveal>
      <Sfx name="pop" at={L[3]} /><Sfx name="pop" at={L[5]} /><Sfx name="pop" at={L[6]} vol={0.3} /><Sfx name="pop" at={L[7]} />
      {/* ending */}
      <Sfx name="chime" at={L[8]} vol={0.4} />
      <Reveal at={L[8]} dir="scale" style={{ left: 0, top: 330, width: 1920 }}>{BIG}</Reveal>
      <Reveal at={L[8] + 16} dir="up" style={{ left: 0, top: 760, width: 1920 }}><div style={{ textAlign: "center" }}><Pill text="Let’s get started! 🚀" size={46} solid color={C.blue} /></div></Reveal>
    </>
  );
};
