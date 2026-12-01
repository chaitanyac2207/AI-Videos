import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";

const SYM = [["+", C.blue], ["-", C.cyan], ["*", C.violet], ["/", C.green], ["%", C.amber]] as const;
const CATS = [{ t: "Arithmetic", s: "+  -  *  /", c: C.blue }, { t: "Comparison", s: "==  !=  >  <", c: C.violet }, { t: "Logical", s: "and  or  not", c: C.green }];

export const E05: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[4].lines, dur);
  return (
    <>
      <StageHeading title="What are Operators?" te="Operators అంటే ఏమిటి?" accent={C.blue} no="OPERATORS" />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      {SYM.map(([s, c], i) => (
        <Reveal key={s} at={L[1] + i * 7} out={L[4] - 4} dir="down" dist={120} style={{ left: 160 + i * 340, top: 240 }}>
          <div style={{ width: 260, height: 260, borderRadius: 60, background: "#fff", border: `8px solid ${c}`, boxShadow: `0 18px 40px ${c}44`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 150, fontWeight: 900, color: c, transform: `translateY(${Math.sin(f / 18 + i) * 10}px)` }}>{s}</div>
        </Reveal>
      ))}
      <Reveal at={L[2]} out={L[4] - 4} dir="up" style={{ left: 110, top: 590 }}>
        <div style={{ display: "flex", gap: 26 }}>{[["10 + 5 = 15", "add", C.blue], ["10 * 5 = 50", "multiply", C.violet]].map(([t, d, c]) => <Card key={t} w={560} h={150} ring={c} style={{ display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" }}><div style={{ fontFamily: MONO, fontSize: 56, fontWeight: 900 }}>{t}</div><div style={{ fontSize: 26, fontWeight: 700, color: C.sub }}>{d}</div></Card>)}</div>
      </Reveal>
      <Reveal at={L[1]} out={L[4] - 4} dir="up" style={{ left: 1000, top: 800 }}><Pill text="Operators = symbols that perform operations" size={30} solid color={C.cyan} /></Reveal>
      {/* categories */}
      <Reveal at={L[4]} dir="down" style={{ left: 110, top: 200 }}><Pill text="3 important categories today" size={34} solid color={C.blue} /></Reveal>
      {CATS.map((c, i) => (
        <React.Fragment key={c.t}>
          <Sfx name="pop" at={L[5] + i * 14} />
          <Reveal at={L[5] + i * 14} dir="up" style={{ left: 110 + i * 590, top: 330 }}>
            <Card w={550} h={330} ring={i === 0 && f >= L[6] ? c.c : undefined} style={{ textAlign: "center", boxShadow: i === 0 && f >= L[6] ? `0 0 ${14 + 20 * pulse(f, 36)}px ${c.c}88` : undefined }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: c.c, letterSpacing: 3 }}>CATEGORY {i + 1}</div>
              <div style={{ fontSize: 60, fontWeight: 900, margin: "10px 0" }}>{c.t}</div>
              <div style={{ fontFamily: MONO, fontSize: 48, fontWeight: 900, color: c.c }}>{c.s}</div>
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      <Reveal at={L[6]} dir="scale" style={{ left: 110, top: 700 }}><Pill text="Let’s start with Arithmetic operators ➜" size={36} solid color={C.green} /></Reveal>
      <Sfx name="chime" at={L[6]} vol={0.3} />
    </>
  );
};
