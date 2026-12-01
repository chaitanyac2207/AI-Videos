import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";

const USES = [{ t: "Artificial Intelligence", e: "🤖", c: C.blue }, { t: "Machine Learning", e: "🧠", c: C.violet }, { t: "Web Development", e: "🌐", c: C.cyan }, { t: "Data Science", e: "📊", c: C.green }, { t: "Automation", e: "⚙️", c: C.amber }];

export const E02: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[1].lines, dur);
  return (
    <>
      <StageHeading title="What is Python?" te="Python అంటే ఏమిటి?" accent={C.cyan} no="PYTHON" />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      <Reveal at={L[1]} dir="right" style={{ left: 110, top: 200 }}>
        <Card w={820} h={330} ring={C.blue}><div style={{ display: "flex", alignItems: "center", gap: 20 }}><Chip name="Python" size={90} glow /></div>
          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}><Pill text="Popular" size={30} solid color={C.blue} /><Pill text="High-level" size={30} solid color={C.cyan} /><Reveal at={L[2]} dir="scale" style={{ position: "relative" as const }}><Pill text="Simple & readable syntax" size={30} solid color={C.green} /></Reveal></div>
        </Card>
      </Reveal>
      <Reveal at={L[2]} dir="left" style={{ left: 980, top: 200 }}>
        <Card w={830} h={330} pad={0} style={{ overflow: "hidden", background: "#0F2A5C" }}><div style={{ padding: "12px 20px", background: "#0B2150", color: "#9CC1FF", fontFamily: MONO, fontSize: 20 }}>Easy to read</div>
          <div style={{ padding: "22px 30px", fontFamily: MONO, fontSize: 34, lineHeight: 1.6, color: "#DDEBFF" }}><span style={{ color: "#F9A8D4" }}>if</span> age &gt; <span style={{ color: "#93C5FD" }}>18</span>:<br />&nbsp;&nbsp;<span style={{ color: "#FCD34D" }}>print</span>(<span style={{ color: "#86EFAC" }}>"Adult"</span>)</div></Card>
      </Reveal>
      {USES.map((u, i) => (
        <React.Fragment key={u.t}>
          <Sfx name="pop" at={L[3] + i * 10} vol={0.4} />
          <Reveal at={L[3] + i * 10} dir="up" style={{ left: 110 + i * 346, top: 570 }}><Card w={320} h={190} ring={f >= L[4] && i < 3 ? u.c : undefined} style={{ textAlign: "center", padding: 14 }}><div style={{ fontSize: 66 }}>{u.e}</div><div style={{ fontSize: 28, fontWeight: 800, color: u.c, lineHeight: 1.1 }}>{u.t}</div></Card></Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[4]} dir="up" style={{ left: 110, top: 790 }}><div style={{ display: "flex", gap: 14 }}>{["Process data", "Train ML models", "Connect AI models to apps"].map((t, i) => <Reveal key={t} at={L[4] + i * 12} dir="scale" style={{ position: "relative" as const }}><Pill text={`🐍 ${t}`} size={28} color={[C.blue, C.violet, C.green][i]} /></Reveal>)}</div></Reveal>
      <Reveal at={L[5]} dir="scale" style={{ left: 1200, top: 790 }}><div style={{ padding: "12px 34px", borderRadius: 40, background: C.blue, color: "#fff", fontSize: 32, fontWeight: 900, boxShadow: `0 0 ${14 + 18 * pulse(f, 40)}px ${C.cyan}` }}>Key language for AI Engineers ★</div></Reveal>
      <Sfx name="chime" at={L[5]} vol={0.3} />
    </>
  );
};
