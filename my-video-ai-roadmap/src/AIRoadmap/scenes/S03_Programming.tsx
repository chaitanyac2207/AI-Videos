import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading, prog } from "../ui";

const CODE = ['name = "AI Engineer"', 'skills = ["Python", "SQL", "Git"]', "", "for s in skills:", '    print(f"Learning {s}")', "", "def build(model):", "    return model.deploy()"];
const FULL = CODE.join("\n");
const KW1 = ["variables", "data types", "loops", "functions", "lists", "dictionaries", "OOP"];
const KW2 = ["file handling", "exceptions", "problem solving"];

export const S03: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[2].lines, dur);
  const typed = Math.floor(prog(f, L[1], L[3] + 40) * FULL.length);
  const shown = FULL.slice(0, typed).split("\n");
  const focus = f >= L[7];
  const chip = (name: string, at: number, x: number, y: number, active: boolean) => (
    <Reveal key={name} at={at} dir="right" style={{ left: x, top: y }}>
      <div style={{ opacity: focus && name !== "Python" ? 0.4 : 1, transform: focus && name === "Python" ? "scale(1.12)" : "none", transformOrigin: "left center" }}><Chip name={name} glow={active} size={60} /></div>
    </Reveal>
  );
  const act = (a: number, b: number) => f >= a && f < b;
  return (
    <>
      <StageHeading no="STAGE 1" title="Programming Fundamentals" te="ప్రోగ్రామింగ్ ఫండమెంటల్స్" accent={C.blue} />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      <Reveal at={L[0] + 6} dir="left" style={{ left: 110, top: 210 }}>
        <Card w={900} h={460} pad={0} style={{ overflow: "hidden", background: "#0F2A5C" }}>
          <div style={{ display: "flex", gap: 10, padding: "16px 20px", background: "#0B2150" }}>{[C.rose, C.amber, C.green].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}<span style={{ marginLeft: 16, color: "#9CC1FF", fontFamily: MONO, fontSize: 20 }}>main.py</span></div>
          <pre style={{ margin: 0, padding: "22px 30px", fontFamily: MONO, fontSize: 30, lineHeight: 1.45, color: "#DDEBFF" }}>{shown.map((ln, i) => <div key={i}>{ln || " "}{i === shown.length - 1 && f % 30 < 18 ? <span style={{ color: C.cyan }}>▍</span> : null}</div>)}</pre>
        </Card>
      </Reveal>
      {/* keyword tags */}
      {KW1.map((k, i) => <Reveal key={k} at={L[2] + i * 7} dir="up" dist={24} style={{ left: 110 + (i % 4) * 225, top: 690 + Math.floor(i / 4) * 62 }}><Pill text={k} size={24} color={C.blue} /></Reveal>)}
      {KW2.map((k, i) => <Reveal key={k} at={L[3] + i * 8} dir="up" dist={24} style={{ left: 110 + i * 240, top: 815 }}><Pill text={k} size={24} color={C.cyan} solid /></Reveal>)}
      {/* chips */}
      {chip("Python", L[1], 1090, 205, act(L[1], L[4]) || focus)}
      {chip("SQL", L[4], 1090, 300, act(L[4], L[5]))}
      {chip("Git", L[5], 1090, 390, act(L[5], L[6]))}
      {chip("GitHub", L[5] + 8, 1380, 390, act(L[5], L[6]))}
      {chip("Linux", L[6], 1090, 480, act(L[6], L[7]))}
      {chip("VS Code", L[6] + 10, 1090, 570, false)}
      {chip("Jupyter Notebook", L[6] + 20, 1090, 660, false)}
      {["APIs", "JSON", "venv", "pip"].map((k, i) => <Reveal key={k} at={L[6] + 6 + i * 6} dir="up" dist={20} style={{ left: 1420 + (i % 2) * 150, top: 480 + Math.floor(i / 2) * 64 }}><Pill text={k} size={24} color={C.violet} /></Reveal>)}
      <Reveal at={L[7]} dir="scale" style={{ left: 1090, top: 780 }}><Pill text="Focus: PYTHON first" size={32} solid color={C.blue} /></Reveal>
      <Sfx name="pop" at={L[4]} /><Sfx name="pop" at={L[5]} /><Sfx name="pop" at={L[6]} /><Sfx name="click" at={L[7]} />
    </>
  );
};
