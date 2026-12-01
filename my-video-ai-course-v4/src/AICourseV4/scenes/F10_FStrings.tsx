import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, easeOut, prog } from "../ui";
import { CodeStage } from "../lesson";
import { TL } from "../mock";

const A = ['first = "Hello"', 'second = "Python"', "", 'print(first + " " + second)'];
const B = ['name = "Chaitanya"', "age = 20", "", 'print(f"My name is {name} and my age is {age}.")'];

export const F10: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[9].lines, dur);
  const join = easeOut(prog(f, L[1] + 6, L[1] + 40));
  const aTypeEnd = L[3] + Math.round((L[4] - L[3]) * 0.7), aRun = aTypeEnd + 2;
  const tA: TL[] = [{ t: "python concat.py", at: aRun, kind: "cmd" }, { t: "Hello Python", at: Math.max(L[4], aRun + 40), kind: "ok" }];
  const bTypeEnd = L[8] + Math.round((L[9] - L[8]) * 0.7), bRun = bTypeEnd + 2;
  const tB: TL[] = [{ t: "python fstring.py", at: bRun, kind: "cmd" }, { t: "My name is Chaitanya and my age is 20.", at: Math.max(L[9], bRun + 40), kind: "ok" }];
  const fill = easeOut(prog(f, L[7], L[7] + 40));
  return (
    <>
      <StageHeading title="Concatenation & f-strings" te="Strings కలపడం, f-strings" accent={C.blue} no="STRINGS" />
      {/* concatenation animation */}
      <Reveal at={L[0]} out={L[3] - 4} dir="right" style={{ left: 110, top: 200 }}><Pill text="String concatenation = joining strings with  +" size={34} solid color={C.blue} /></Reveal>
      <Reveal at={L[1]} out={L[3] - 4} dir="none" style={{ left: 0, top: 380, width: 1920 }}>
        <div style={{ position: "relative", height: 240 }}>
          <div style={{ position: "absolute", left: 960 - 700 + join * 330, top: 20, padding: "22px 40px", borderRadius: 24, background: "#fff", border: `6px solid ${C.blue}`, fontFamily: MONO, fontSize: 80, fontWeight: 900, color: C.blue }}>"Hello"</div>
          <div style={{ position: "absolute", left: 960 - 40, top: 40, fontFamily: MONO, fontSize: 90, fontWeight: 900, color: C.green, opacity: 1 - join }}>+</div>
          <div style={{ position: "absolute", left: 960 + 700 - 400 - join * 330, top: 20, padding: "22px 40px", borderRadius: 24, background: "#fff", border: `6px solid ${C.cyan}`, fontFamily: MONO, fontSize: 80, fontWeight: 900, color: C.cyan }}>"Python"</div>
          {join > 0.95 && <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontFamily: MONO, fontSize: 62, fontWeight: 900, color: C.green }}>= "HelloPython"</div>}
        </div>
      </Reveal>
      <Reveal at={L[2]} out={L[3] - 4} dir="up" style={{ left: 110, top: 700 }}><Pill text="Use the + operator to join two strings" size={32} solid color={C.violet} /></Reveal>
      <Sfx name="swipe" at={L[1] + 6} vol={0.35} /><Sfx name="chime" at={L[1] + 40} vol={0.3} />
      <Sfx name="whoosh" at={L[3]} vol={0.3} />
      <Reveal at={L[3]} out={L[5] - 4} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="concat.py" code={A} typing={[{ from: L[3] + 6, to: aTypeEnd, upto: 4 }]} term={[{ at: aRun, lines: tA }]} h={460} />
      </Reveal>
      <Reveal at={L[3]} out={L[5] - 4} dir="up" style={{ left: 110, top: 790 }}><Pill text='" "  adds a space between the two words' size={30} color={C.sub} /></Reveal>
      <Sfx name="click" at={aRun} vol={0.4} />
      {/* f-string explanation */}
      <Reveal at={L[5]} out={L[8] - 4} dir="down" style={{ left: 110, top: 200 }}><Pill text="f-string  —  put variables directly inside a string" size={34} solid color={C.violet} /></Reveal>
      <Reveal at={L[6]} out={L[8] - 4} dir="up" style={{ left: 110, top: 300 }}>
        <Card w={1700} h={330} ring={C.violet} style={{ textAlign: "center" }}>
          <div style={{ fontFamily: MONO, fontSize: 70, fontWeight: 900, marginTop: 30 }}><span style={{ color: C.rose, fontSize: 84 }}>f</span>"My name is <span style={{ color: C.blue, background: `${C.blue}18`, borderRadius: 12, padding: "0 10px" }}>{"{name}"}</span>"</div>
          <div style={{ marginTop: 22, display: "flex", justifyContent: "center", gap: 20, opacity: fill }}><Pill text='{name}  →  "Chaitanya"' size={30} solid color={C.blue} /><span style={{ fontSize: 40, fontWeight: 900 }}>➜</span><span style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: C.green }}>My name is Chaitanya</span></div>
        </Card>
      </Reveal>
      <Reveal at={L[7]} out={L[8] - 4} dir="up" style={{ left: 110, top: 670 }}><div style={{ display: "flex", gap: 16 }}><Pill text="① write the letter  f  before the quotes" size={28} solid color={C.rose} /><Pill text="② put variables inside  { }  curly brackets" size={28} solid color={C.blue} /></div></Reveal>
      <Sfx name="pop" at={L[6]} /><Sfx name="pop" at={L[7]} />
      <Sfx name="whoosh" at={L[8]} vol={0.3} />
      <Reveal at={L[8]} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="fstring.py" code={B} typing={[{ from: L[8] + 6, to: bTypeEnd, upto: 4 }]} hl={[{ line: 3, from: L[9], to: L[10] }]} term={[{ at: bRun, lines: tB }]} h={460} />
      </Reveal>
      <Reveal at={L[10]} out={L[11] - 4} dir="up" style={{ left: 110, top: 790 }}><Pill text="Simple & readable way to show sentences with variables" size={32} solid color={C.green} /></Reveal>
      <Reveal at={L[11]} dir="scale" style={{ left: 110, top: 790 }}><Pill text="We will use f-strings in many upcoming programs ★" size={32} solid color={C.blue} /></Reveal>
      <Sfx name="click" at={bRun} vol={0.4} /><Sfx name="chime" at={L[10]} vol={0.35} />
    </>
  );
};
