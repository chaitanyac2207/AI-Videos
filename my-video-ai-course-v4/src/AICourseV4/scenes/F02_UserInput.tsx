import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { Term, TL } from "../mock";

export const F02: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[1].lines, dur);
  const demo: TL[] = [{ t: "Enter your name: ", at: L[4], kind: "ask", ans: "Chaitanya", ansAt: L[5] }, { t: "Welcome Chaitanya!", at: L[5] + 46, kind: "ok" }];
  return (
    <>
      <StageHeading title="What is User Input?" te="User Input అంటే ఏమిటి?" accent={C.cyan} no="INPUT" />
      <Sfx name="whoosh" at={L[0]} vol={0.3} />
      {/* hard-coded value */}
      <Reveal at={L[1]} dir="right" style={{ left: 110, top: 210 }}>
        <Card w={800} h={200} pad={0} ring={C.blue} style={{ overflow: "hidden", background: "#0F2A5C" }}><div style={{ padding: "12px 22px", background: "#0B2150", color: "#9CC1FF", fontFamily: MONO, fontSize: 22 }}>Before: value written inside the program</div><div style={{ padding: "26px 34px", fontFamily: MONO, fontSize: 44, color: "#DDEBFF" }}>name <span style={{ color: "#F9A8D4" }}>=</span> <span style={{ color: "#86EFAC" }}>"Chaitanya"</span></div></Card>
      </Reveal>
      {[["🤔  What if the USER enters their own name?", L[2], 440], ["🎓  Their age? their marks? other information?", L[3], 570]].map(([t, at, y]) => (
        <Reveal key={t as string} at={at as number} dir="left" style={{ left: 110, top: y as number }}><Card w={800} h={105} ring={C.amber} style={{ display: "flex", alignItems: "center", fontSize: 33, fontWeight: 800 }}>{t as string}</Card></Reveal>
      ))}
      <Sfx name="pop" at={L[2]} /><Sfx name="pop" at={L[3]} />
      {/* input() */}
      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 720 }}><div style={{ padding: "16px 42px", borderRadius: 24, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontFamily: MONO, fontSize: 56, fontWeight: 900, boxShadow: `0 0 ${16 + 20 * pulse(f, 40)}px ${C.cyan}` }}>input()</div></Reveal>
      <Reveal at={L[5]} dir="up" style={{ left: 470, top: 740 }}><Pill text="built-in function · takes information from the user" size={28} color={C.sub} /></Reveal>
      <Reveal at={L[4]} dir="left" style={{ left: 990, top: 210 }}>
        <div><Pill text="DEMO" size={26} solid color={C.green} /><div style={{ height: 14 }} /><Term lines={demo} w={820} h={290} prompt="" title="Program running" size={34} /></div>
      </Reveal>
      <Reveal at={L[5] + 46} dir="scale" style={{ left: 990, top: 580 }}><Card w={820} h={120} ring={C.green} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 800 }}><span style={{ fontSize: 56 }}>👋</span>The program used the name typed by the user!</Card></Reveal>
      <Reveal at={L[6]} dir="up" style={{ left: 990, top: 740 }}><Pill text="Let’s understand it practically ➜" size={32} solid color={C.blue} /></Reveal>
      <Sfx name="click" at={L[5]} vol={0.4} /><Sfx name="chime" at={L[5] + 46} vol={0.35} />
    </>
  );
};
