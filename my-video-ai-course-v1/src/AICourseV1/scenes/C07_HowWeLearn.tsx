import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse, prog } from "../ui";

const CODE = 'def greet(name):\n    return f"Hello, {name}!"\n\nprint(greet("AI Engineer"))';
const STEPS = ["Concept", "Explanation", "Code Editor", "Write Code", "Execute", "Output", "Practice"];

export const C07: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[6].lines, dur);
  const at = [L[4], L[4] + 10, L[5], L[6], L[7], L[7] + 12, L[13]];
  const typed = Math.floor(prog(f, L[9], L[10] + 20) * CODE.length);
  const runAt = L[10] + 26;
  const lines = CODE.slice(0, typed).split("\n");
  return (
    <>
      <StageHeading title="How Will We Learn?" te="ఎలా నేర్చుకుంటాం?" accent={C.blue} no="METHOD" />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      {/* L2-L3 contrast */}
      <Reveal at={L[2]} out={L[4] - 6} dir="right" style={{ left: 260, top: 400 }}><Card w={620} h={240} ring={C.rose} style={{ textAlign: "center" }}><div style={{ fontSize: 90 }}>📑</div><div style={{ fontSize: 36, fontWeight: 800, textDecoration: "line-through", color: C.rose }}>Slides + memorizing</div></Card></Reveal>
      <Reveal at={L[3]} out={L[4] - 6} dir="left" style={{ left: 1030, top: 400 }}><Card w={620} h={240} ring={C.green} style={{ textAlign: "center" }}><div style={{ fontSize: 90 }}>👨‍💻</div><div style={{ fontSize: 36, fontWeight: 800, color: C.green }}>Practical learning ✓</div></Card></Reveal>
      {/* flow */}
      {STEPS.map((s, i) => {
        const lit = f >= at[i];
        return (
          <React.Fragment key={s}>
            <Sfx name="pop" at={at[i]} vol={0.35} />
            <Reveal at={at[i]} dir="up" dist={30} style={{ left: 110 + i * 245, top: 205 }}>
              <div style={{ width: 215, height: 96, borderRadius: 24, background: lit ? `linear-gradient(135deg, ${C.blue}, ${C.cyan})` : "#fff", color: lit ? "#fff" : C.ink, border: `4px solid ${C.blue}`, boxShadow: "0 12px 30px rgba(20,70,160,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 29, fontWeight: 800, textAlign: "center" }}>{s}</div>
            </Reveal>
            {i < 6 && <Reveal at={at[i] + 8} dir="none" style={{ left: 328 + i * 245, top: 222 }}><div style={{ fontSize: 44, fontWeight: 900, color: C.cyan }}>›</div></Reveal>}
          </React.Fragment>
        );
      })}
      <Reveal at={L[8]} dir="up" style={{ left: 660, top: 320 }}><Pill text="↺ Change values · test · understand" size={28} color={C.violet} /></Reveal>
      {/* editor */}
      <Reveal at={L[5]} dir="right" style={{ left: 110, top: 385 }}>
        <Card w={900} h={460} pad={0} style={{ overflow: "hidden", background: "#0F2A5C" }}>
          <div style={{ display: "flex", gap: 10, padding: "14px 20px", background: "#0B2150", alignItems: "center" }}>{[C.rose, C.amber, C.green].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}<span style={{ marginLeft: 14, color: "#9CC1FF", fontFamily: MONO, fontSize: 20 }}>functions.py</span></div>
          <pre style={{ margin: 0, padding: "22px 30px", fontFamily: MONO, fontSize: 31, lineHeight: 1.5, color: "#DDEBFF" }}>{typed === 0 ? <span style={{ color: "#6E8FC9" }}># write code here…</span> : lines.map((ln, i) => <div key={i}>{ln || " "}{i === lines.length - 1 && f % 30 < 18 ? <span style={{ color: C.cyan }}>▍</span> : null}</div>)}</pre>
        </Card>
      </Reveal>
      {/* terminal */}
      <Reveal at={L[7]} dir="left" style={{ left: 1060, top: 385 }}>
        <Card w={750} h={460} pad={0} style={{ overflow: "hidden", background: "#0F2A5C" }}>
          <div style={{ padding: "14px 22px", background: "#0B2150", color: "#9CC1FF", fontFamily: MONO, fontSize: 22 }}>Terminal</div>
          <div style={{ padding: "22px 30px", fontFamily: MONO, fontSize: 30, color: "#DDEBFF", lineHeight: 1.7 }}>
            <div>$ python functions.py</div>
            {f >= runAt && <div style={{ color: C.green, fontWeight: 800 }}>Hello, AI Engineer!</div>}
            {f >= runAt && <div style={{ color: "#6E8FC9", fontSize: 24, marginTop: 14 }}>✔ output understood</div>}
          </div>
        </Card>
      </Reveal>
      <Sfx name="click" at={L[7]} vol={0.4} /><Sfx name="chime" at={runAt} vol={0.3} />
      {/* revision */}
      <Reveal at={L[11]} out={L[13] - 4} dir="scale" style={{ left: 1060, top: 385 }}>
        <Card w={750} h={460} ring={C.amber} style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><div style={{ fontSize: 110 }}>⏱️</div><div style={{ fontSize: 38, fontWeight: 800 }}>30–60 sec revision</div><div style={{ fontSize: 26, fontWeight: 600, color: C.sub, marginTop: 8 }}>at the start of every next video</div></Card>
      </Reveal>
      {/* practise */}
      <Sfx name="impact" at={L[13]} vol={0.4} />
      <Reveal at={L[13]} dir="scale" style={{ left: 260, top: 350 }}>
        <Card w={1400} h={470} ring={C.blue} style={{ textAlign: "center", boxShadow: `0 0 ${24 + 24 * pulse(f, 45)}px ${C.cyan}88` }}>
          <div style={{ fontSize: 100 }}>⌨️</div>
          <div style={{ fontSize: 66, fontWeight: 900 }}>Watching <span style={{ color: C.rose }}>≠</span> Writing</div>
          <div style={{ marginTop: 22 }}><Pill text="YOU MUST PRACTISE" size={44} solid color={C.blue} /></div>
        </Card>
      </Reveal>
    </>
  );
};
