import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse, prog } from "../ui";
import { Cursor, HELLO, KeyCap, PyLine, VSCode, on, typed } from "../mock";

const OUT = ["Hello, World!", "Welcome to AI Engineering!", "This is my first Python program."];

export const D07: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[6].lines, dur);
  const full = HELLO.join("\n");
  const n = Math.floor(prog(f, L[6], L[7] + 40) * full.length);
  const lines = full.slice(0, n).split("\n");
  const hlAt = [on(f, L[8], L[11]), on(f, L[11], L[12]), on(f, L[12], L[13])];
  const fileTyped = typed("hello.py", f, L[3], 26);
  const created = f >= L[3] + 30;
  const saved = f >= L[16] + 8;
  const sidebar = (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: 2, color: "#9CC1FF", flex: 1 }}>AI-ENGINEER-COURSE</div>
        <div style={{ fontSize: 26, padding: "2px 8px", borderRadius: 8, background: on(f, L[2], L[3]) ? C.blue : "transparent", border: `2px solid ${on(f, L[2], L[3]) ? C.cyan : "transparent"}`, boxShadow: on(f, L[2], L[3]) ? `0 0 ${10 + 12 * pulse(f, 24)}px ${C.cyan}` : "none" }}>📄＋</div>
      </div>
      {f >= L[3] && !created && <div style={{ padding: "6px 10px", border: `2px solid ${C.cyan}`, borderRadius: 6, fontSize: 24, fontFamily: MONO, background: "#0F2A5C" }}>{fileTyped}<span style={{ color: C.cyan }}>▍</span></div>}
      {created && <div style={{ padding: "6px 10px", borderRadius: 6, fontSize: 24, fontFamily: MONO, background: "#14306B" }}>🐍 hello<span style={{ color: on(f, L[4], L[6]) ? C.amber : "#fff", fontWeight: 900, background: on(f, L[4], L[6]) ? "#78350F" : "transparent", borderRadius: 4 }}>.py</span></div>}
    </>
  );
  return (
    <>
      <StageHeading title="Our First Python File" te="First Python file create చేద్దాం" accent={C.blue} no="STEP 5" />
      <Reveal at={L[0] + 4} dir="scale" style={{ left: 110, top: 205 }}>
        <VSCode w={1150} h={660} activity={0} sidebar={sidebar} tab={created ? "hello.py" : undefined} saved={saved || n === 0}
          editor={n === 0 ? <span style={{ color: "#6E8FC9" }}>{created ? "# write your first program here…" : ""}</span> : <div>{lines.map((ln, i) => <PyLine key={i} text={ln} hl={hlAt[i]} />)}{f % 30 < 18 && n < full.length ? <span style={{ color: C.cyan }}>▍</span> : null}</div>} />
      </Reveal>
      <Reveal at={L[4]} out={L[7]} dir="left" style={{ left: 1310, top: 330 }}><Card w={500} h={190} ring={C.amber} style={{ textAlign: "center" }}><div style={{ fontSize: 56, fontWeight: 900, fontFamily: MONO, color: C.amber }}>.py</div><div style={{ fontSize: 28, fontWeight: 800 }}>= Python file extension</div></Card></Reveal>
      <Reveal at={L[7]} dir="left" style={{ left: 1310, top: 215 }}><Pill text="Understand the code" size={30} solid color={C.blue} /></Reveal>
      <Reveal at={L[9]} out={L[13]} dir="left" style={{ left: 1310, top: 290 }}><Card w={500} h={120} ring={C.blue} style={{ display: "flex", alignItems: "center", gap: 16 }}><div style={{ fontSize: 50 }}>🖥️</div><div style={{ fontSize: 29, fontWeight: 800 }}><span style={{ fontFamily: MONO, color: C.blue }}>print()</span> → display on screen</div></Card></Reveal>
      <Reveal at={L[10]} dir="left" style={{ left: 1310, top: 430 }}>
        <Card w={500} h={290} ring={C.green} pad={20}><div style={{ fontSize: 22, fontWeight: 900, color: C.green, letterSpacing: 2, marginBottom: 12 }}>OUTPUT (preview)</div>
          {OUT.map((o, i) => f >= [L[10], L[11], L[12]][i] && <div key={o} style={{ fontFamily: MONO, fontSize: 25, fontWeight: 700, padding: "8px 12px", marginBottom: 8, borderRadius: 10, background: "#EAF4FF" }}>{o}</div>)}</Card>
      </Reveal>
      <Reveal at={L[13]} dir="up" style={{ left: 1310, top: 760 }}><Pill text="print = display output" size={30} solid color={C.cyan} /></Reveal>
      <Reveal at={L[16]} out={L[17]} dir="scale" style={{ left: 480, top: 590 }}><Card w={700} h={210} ring={C.blue} style={{ textAlign: "center" }}><div style={{ fontSize: 28, fontWeight: 800, marginBottom: 14 }}>Save the file</div><div style={{ display: "flex", gap: 20, justifyContent: "center", alignItems: "center", fontSize: 40, fontWeight: 900 }}><KeyCap k="Ctrl" />+<KeyCap k="S" /></div></Card></Reveal>
      <Reveal at={L[17]} dir="scale" style={{ left: 560, top: 780 }}><Pill text="✔ Our Python program is ready" size={36} solid color={C.green} /></Reveal>
      {on(f, L[2], L[3] + 4) && <Cursor x={420} y={300} click={on(f, L[2] + 20, L[2] + 28)} />}
      <Sfx name="click" at={L[2] + 20} vol={0.4} /><Sfx name="pop" at={L[4]} /><Sfx name="whoosh" at={L[6]} vol={0.25} /><Sfx name="pop" at={L[10]} vol={0.3} /><Sfx name="pop" at={L[11]} vol={0.3} /><Sfx name="pop" at={L[12]} vol={0.3} /><Sfx name="click" at={L[16]} /><Sfx name="chime" at={L[17]} vol={0.4} />
    </>
  );
};
