import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, prog, pulse } from "../ui";

export const G11: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[10].lines, dur);
  const fade = 1 - prog(f, L[5] - 6, L[5] + 8);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 200 }}><Card w={820} h={250} ring={C.green} style={{ textAlign: "center" }}><div style={{ fontSize: 90 }}>👏</div><div style={{ fontSize: 56, fontWeight: 900, color: C.green }}>Great job!</div></Card></Reveal>
        <Reveal at={L[1]} dir="right" style={{ left: 110, top: 490 }}><Card w={820} h={190} ring={C.blue} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32, fontWeight: 800, lineHeight: 1.25 }}><span style={{ fontSize: 60 }}>🔀</span>Python now makes decisions with conditional statements</Card></Reveal>
        <Reveal at={L[1] + 20} dir="right" style={{ left: 110, top: 720 }}><div style={{ display: "flex", gap: 12 }}>{["if", "elif", "else", "nested if"].map((t, i) => <Pill key={t} text={t} size={28} solid color={[C.blue, C.cyan, C.violet, C.amber][i]} />)}</div></Reveal>
        <Reveal at={L[2]} dir="left" style={{ left: 1000, top: 200 }}>
          <Card w={810} h={600} ring={C.cyan} style={{ boxShadow: `0 0 ${16 + 20 * pulse(f, 50)}px ${C.cyan}66` }}><div style={{ fontSize: 24, fontWeight: 900, color: C.cyan, letterSpacing: 3 }}>NEXT · VIDEO 6</div><div style={{ fontSize: 60, fontWeight: 900, margin: "10px 0 22px" }}>Python Loops 🔁</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>{["for loops", "while loops", "break", "continue", "range()"].map((t, i) => <Reveal key={t} at={L[3] + i * 9} dir="scale" style={{ position: "relative" as const }}><Pill text={t} size={30} solid color={[C.blue, C.cyan, C.rose, C.amber, C.green][i]} /></Reveal>)}</div>
            <Reveal at={L[4]} dir="up" style={{ position: "relative" as const, marginTop: 34 }}><div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 900, color: C.sub, lineHeight: 1.5 }}><span style={{ color: "#F9A8D4" }}>for</span> i <span style={{ color: "#F9A8D4" }}>in</span> range(<span style={{ color: C.blue }}>5</span>):<br />{"    "}print(i)</div><Pill text="+ practical programs with loops" size={28} color={C.green} /></Reveal>
          </Card>
        </Reveal>
        <Sfx name="pop" at={L[0]} /><Sfx name="pop" at={L[1]} /><Sfx name="chime" at={L[2]} vol={0.35} />
      </div>
      <Sfx name="impact" at={L[5]} vol={0.45} /><Sfx name="chime" at={L[5] + 6} vol={0.4} />
      <Reveal at={L[5]} dir="scale" style={{ left: 0, top: 330, width: 1920 }}>
        <div style={{ textAlign: "center" }}><div style={{ fontSize: 112, fontWeight: 900, color: C.blue, textShadow: `0 0 ${30 + 24 * pulse(f, 60)}px ${C.cyan}` }}>See you in the next video! 👋</div>
          <Reveal at={L[6]} dir="up" style={{ position: "relative" as const, marginTop: 30 }}><div style={{ fontSize: 56, fontWeight: 800, color: C.sub }}>Keep practising, keep learning! 💪</div></Reveal></div>
      </Reveal>
    </>
  );
};
