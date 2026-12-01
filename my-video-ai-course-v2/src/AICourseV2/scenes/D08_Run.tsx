import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Reveal, Sfx, StageHeading, easeOut, prog, pulse } from "../ui";
import { Cursor, HELLO, KeyCap, PyLine, Term, TL, VSCode, on } from "../mock";

export const D08: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[7].lines, dur);
  const term: TL[] = [
    { t: "python hello.py", at: L[5], kind: "cmd" },
    { t: "Hello, World!", at: L[7], kind: "ok" }, { t: "Welcome to AI Engineering!", at: L[7] + 12, kind: "ok" }, { t: "This is my first Python program.", at: L[7] + 24, kind: "ok" },
  ];
  const menu = ["File", "Edit", "Selection", "View", "Go", "Run", "Terminal", "Help"];
  const termOn = f >= L[3];
  const burst = easeOut(prog(f, L[9], L[9] + 40));
  return (
    <>
      <StageHeading title="Running Our First Program" te="First program run చేద్దాం" accent={C.blue} no="STEP 6" />
      <Reveal at={L[0] + 4} dir="scale" style={{ left: 110, top: 200 }}>
        <VSCode w={1180} h={670} activity={0} tab="hello.py" saved termH={termOn ? 300 : 0}
          sidebar={<><div style={{ fontSize: 17, fontWeight: 800, letterSpacing: 2, color: "#9CC1FF", marginBottom: 12 }}>AI-ENGINEER-COURSE</div><div style={{ fontSize: 24, fontFamily: MONO, padding: "6px 10px", background: "#14306B", borderRadius: 6 }}>🐍 hello.py</div></>}
          editor={<div>{HELLO.map((ln, i) => <PyLine key={i} text={ln} />)}</div>}
          terminal={termOn ? <Term bare lines={term} w={880} h={300} prompt="PS C:\AI-Engineer-Course>" size={26} /> : undefined}
          menu={<div style={{ height: 46, flex: "none", background: "#0B2150", display: "flex", gap: 26, alignItems: "center", padding: "0 22px", fontSize: 24, fontWeight: 600, borderBottom: "2px solid #14306B" }}>{menu.map((m) => { const hot = m === "Terminal" && on(f, L[1], L[3]); return <span key={m} style={{ padding: "4px 12px", borderRadius: 8, background: hot ? C.blue : "transparent", border: `2px solid ${hot ? C.cyan : "transparent"}`, color: hot ? "#fff" : "#DDEBFF" }}>{m}</span>; })}</div>} />
      </Reveal>
      {on(f, L[2], L[3]) && <div style={{ position: "absolute", left: 800, top: 335, width: 340, borderRadius: 12, background: "#fff", border: `3px solid ${C.blue}`, boxShadow: "0 18px 50px rgba(20,70,160,0.35)", padding: 8, fontSize: 26, fontWeight: 700 }}>{["New Terminal", "Split Terminal", "Run Task…"].map((m) => <div key={m} style={{ padding: "10px 16px", borderRadius: 8, background: m === "New Terminal" ? C.blue : "transparent", color: m === "New Terminal" ? "#fff" : C.ink }}>{m}</div>)}</div>}
      {on(f, L[1], L[3]) && <Cursor x={840} y={on(f, L[1], L[2]) ? 250 : 345} click={on(f, L[2], L[2] + 6)} />}
      {/* right column */}
      <Reveal at={L[4]} out={L[8]} dir="left" style={{ left: 1330, top: 260 }}><Card w={480} h={260} ring={C.cyan}><div style={{ fontSize: 30, fontWeight: 900, color: C.cyan }}>⌨️ Terminal</div><div style={{ fontSize: 31, fontWeight: 700, marginTop: 10, lineHeight: 1.3 }}>The place where we give <span style={{ color: C.blue }}>commands</span> to our computer</div></Card></Reveal>
      <Reveal at={L[6]} out={L[8]} dir="scale" style={{ left: 1330, top: 600 }}><Card w={480} h={140} style={{ textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Press</div><KeyCap k="Enter ↵" /></Card></Reveal>
      <Reveal at={L[8]} dir="left" style={{ left: 1330, top: 240 }}><Card w={480} h={160} ring={C.green} style={{ textAlign: "center" }}><div style={{ fontSize: 56 }}>✅</div><div style={{ fontSize: 30, fontWeight: 900, color: C.green }}>3 messages displayed!</div></Card></Reveal>
      <Reveal at={L[10]} dir="left" style={{ left: 1330, top: 430 }}>
        <Card w={480} h={290} ring={C.blue}>{["Python installed", "VS Code configured", "First program executed"].map((t, i) => <Reveal key={t} at={L[10] + i * 14} dir="left" dist={30} style={{ position: "relative" as const, marginBottom: 16 }}><div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 29, fontWeight: 800 }}><span style={{ width: 40, height: 40, borderRadius: 20, background: C.green, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>✓</span>{t}</div></Reveal>)}</Card>
      </Reveal>
      <Reveal at={L[11]} dir="up" style={{ left: 1330, top: 750 }}><Card w={480} h={120} ring={C.amber} style={{ fontFamily: MONO, fontSize: 27, fontWeight: 800 }}><div style={{ color: C.amber, fontFamily: "inherit" }}>If it doesn’t work, try:</div><div>py hello.py</div></Card></Reveal>
      {/* congratulations burst */}
      {f >= L[9] && f < L[10] + 20 && <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", opacity: 1 - prog(f, L[10] + 6, L[10] + 20) }}>
        <div style={{ fontSize: 120, fontWeight: 900, color: C.blue, textShadow: `0 0 ${20 + 24 * pulse(f, 30)}px ${C.cyan}`, transform: `scale(${0.7 + 0.3 * burst})` }}>🎉 Congratulations! 🎉</div>
        {Array.from({ length: 16 }, (_, i) => <div key={i} style={{ position: "absolute", left: 960 + Math.cos(i * 0.4) * 520 * burst, top: 60 + Math.sin(i * 1.7) * 220 * burst, fontSize: 44 }}>{["✨", "🎊", "⭐"][i % 3]}</div>)}
      </div>}
      <Sfx name="click" at={L[2]} vol={0.4} /><Sfx name="whoosh" at={L[3]} vol={0.3} /><Sfx name="click" at={L[5]} vol={0.4} /><Sfx name="click" at={L[6]} vol={0.5} />
      <Sfx name="pop" at={L[7]} vol={0.3} /><Sfx name="pop" at={L[7] + 12} vol={0.3} /><Sfx name="pop" at={L[7] + 24} vol={0.3} /><Sfx name="rise" at={L[8]} vol={0.25} /><Sfx name="chime" at={L[9]} vol={0.5} /><Sfx name="pop" at={L[11]} />
    </>
  );
};
