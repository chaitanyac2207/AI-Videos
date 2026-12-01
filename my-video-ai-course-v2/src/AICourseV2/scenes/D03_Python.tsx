import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading, easeOut, prog, pulse } from "../ui";
import { Bar, Browser, Btn, Check, Cursor, Term, TL, Win, on } from "../mock";

const URL = "https://www.python.org/downloads/windows/";
const ROWS = ["Python 3.13.x — Windows installer (64-bit)", "Python 3.13.x — Windows installer (32-bit)", "Python 3.13.x — Windows embeddable package", "Python 3.13.x — Windows installer (ARM64)"];

export const D03: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[2].lines, dur);
  const p1End = L[6] - 4, p2End = L[16] - 4;
  const dl = easeOut(prog(f, L[5] + 6, L[5] + 50));
  const term: TL[] = [
    { t: "python --version", at: L[18], kind: "cmd" }, { t: "Python 3.13.x", at: L[19], kind: "out" },
    { t: "py --version", at: L[20], kind: "cmd" }, { t: "Python 3.13.x", at: L[21] + 10, kind: "out" },
    { t: "pip --version", at: L[22], kind: "cmd" }, { t: "pip 25.x (python 3.13)", at: L[23] + 10, kind: "out" },
    { t: "✔ Python is installed!", at: L[26], kind: "ok" },
  ];
  return (
    <>
      <StageHeading title="Installing Python" te="Python install చేద్దాం" accent={C.blue} no="STEP 1" />
      {/* ---------- P1 : download ---------- */}
      <Reveal at={L[1]} out={p1End} dir="up" style={{ left: 190, top: 205 }}>
        <Browser url={URL} at={L[2]} w={1540} h={670}>
          <div style={{ padding: "26px 44px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}><Chip name="Python" size={56} /><div style={{ display: "flex", gap: 12, marginLeft: 30 }}>{["Downloads", "Documentation", "Community"].map((n) => <Pill key={n} text={n} size={22} color={C.sub} />)}</div></div>
            <div style={{ fontSize: 44, fontWeight: 900, margin: "24px 0 14px" }}>Python Releases for Windows</div>
            {ROWS.map((r, i) => {
              const hot = i === 0 && f >= L[4];
              return <div key={r} style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 22px", marginBottom: 10, borderRadius: 14, background: hot ? `${C.cyan}22` : "#F3F8FF", border: `3px solid ${hot ? C.cyan : "transparent"}`, boxShadow: hot ? `0 0 ${12 + 14 * pulse(f, 30)}px ${C.cyan}88` : "none", fontSize: 29, fontWeight: 700 }}><span style={{ flex: 1 }}>{r}</span>{hot && <Btn label="Download ⬇" primary hot f={f} />}</div>;
            })}
          </div>
          {f >= L[5] + 4 && <div style={{ position: "absolute", left: 40, right: 40, bottom: 18, padding: "14px 24px", borderRadius: 16, background: "#fff", border: `3px solid ${C.line}`, boxShadow: "0 10px 30px rgba(20,70,160,0.2)", display: "flex", alignItems: "center", gap: 20, fontSize: 26, fontWeight: 700 }}>⬇ python-3.13.x-amd64.exe <Bar p={dl} w={560} /> {dl >= 1 ? <span style={{ color: C.green }}>Downloaded ✓</span> : <span style={{ color: C.sub }}>{Math.round(dl * 100)}%</span>}</div>}
        </Browser>
      </Reveal>
      <Reveal at={L[3]} out={p1End} dir="down" style={{ left: 1230, top: 78 }}><Pill text="🔒 Official website — trusted source" size={28} solid color={C.green} /></Reveal>
      <Reveal at={L[4]} out={p1End} dir="scale" style={{ left: 1290, top: 140 }}><Pill text="Python 3.13 · 64-bit" size={36} solid color={C.blue} /></Reveal>
      <Sfx name="whoosh" at={L[1]} vol={0.3} /><Sfx name="chime" at={L[3]} vol={0.3} /><Sfx name="pop" at={L[4]} /><Sfx name="click" at={L[5]} />
      {/* ---------- P2 : installer ---------- */}
      <Reveal at={L[6]} out={p2End} dir="right" style={{ left: 110, top: 205 }}>
        <Win title="Python 3.13.x (64-bit) Setup" w={930} h={640}>
          <div style={{ padding: "34px 44px" }}>
            <div style={{ fontSize: 44, fontWeight: 900 }}>Install Python 3.13 (64-bit)</div>
            <div style={{ fontSize: 24, color: C.sub, fontWeight: 600, margin: "8px 0 26px" }}>Select Install Now to install Python with default settings.</div>
            <div style={{ display: "flex", justifyContent: "center", margin: "6px 0 24px" }}><div style={{ position: "relative" }}><Btn label="⬇  Install Now" primary hot={on(f, L[13], L[14])} f={f} /></div></div>
            <Check label="Use admin privileges when installing py.exe" on f={f} />
            <div style={{ height: 8 }} />
            <Check label="Add python.exe to PATH" on={f >= L[9]} hot={on(f, L[7], L[13])} f={f} />
            {f >= L[14] && <div style={{ marginTop: 26 }}><div style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>{f >= L[14] + 60 ? "Setup was successful ✓" : "Installing…"}</div><Bar p={easeOut(prog(f, L[14], L[14] + 60))} w={800} /></div>}
          </div>
          {on(f, L[15], p2End) && <div style={{ position: "absolute", inset: 0, background: "rgba(10,31,68,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 640, padding: 30, borderRadius: 18, background: "#fff", border: `3px solid ${C.blue}` }}><div style={{ fontSize: 28, fontWeight: 800 }}>🛡️ Do you want to allow this app to make changes?</div><div style={{ display: "flex", gap: 16, marginTop: 20 }}><Btn label="Yes — Allow" primary hot f={f} /><Btn label="No" /></div></div></div>}
        </Win>
      </Reveal>
      <Reveal at={L[8]} out={L[10]} dir="scale" style={{ left: 1130, top: 330 }}><Pill text="✔ Add python.exe to PATH" size={46} solid color={C.rose} /></Reveal>
      <Reveal at={L[10]} out={p2End} dir="left" style={{ left: 1090, top: 230 }}>
        <Card w={720} h={560} ring={C.cyan}>
          <div style={{ fontSize: 30, fontWeight: 900, color: C.cyan, letterSpacing: 2 }}>WHAT IS PATH?</div>
          <div style={{ fontSize: 28, fontWeight: 700, margin: "6px 0 20px", lineHeight: 1.25 }}>Windows setting that helps the computer <span style={{ color: C.blue }}>find programs</span></div>
          {[["⌨️ type  python", C.blue], ["🧭 PATH setting", C.cyan], ["🐍 python.exe", C.green]].map(([t, c], i) => <Reveal key={t} at={L[11] + i * 14} dir="up" dist={26} style={{ position: "relative" as const, marginBottom: 14 }}><div style={{ padding: "16px 24px", borderRadius: 18, background: `${c}16`, border: `3px solid ${c}`, fontSize: 31, fontWeight: 800 }}>{i > 0 ? "↓  " : ""}{t}</div></Reveal>)}
          <Reveal at={L[12]} dir="scale" style={{ position: "relative" as const, marginTop: 16 }}><Pill text="Run Python from ANY folder ✓" size={30} solid color={C.green} /></Reveal>
        </Card>
      </Reveal>
      {on(f, L[6], p2End) && <Cursor x={720 + 40 * Math.sin(f / 15)} y={on(f, L[13], L[14]) ? 330 : 560} click={on(f, L[13], L[13] + 8)} />}
      <Sfx name="click" at={L[9]} vol={0.4} /><Sfx name="pop" at={L[10]} /><Sfx name="click" at={L[13]} vol={0.5} /><Sfx name="chime" at={L[14] + 60} vol={0.3} />
      {/* ---------- P3 : verify ---------- */}
      <Reveal at={L[16]} dir="right" style={{ left: 110, top: 210 }}><Term lines={term} w={1000} h={520} prompt="PS C:\Users\You>" size={29} /></Reveal>
      <Reveal at={L[21]} out={L[22]} dir="left" style={{ left: 1160, top: 260 }}><Card w={650} h={200} ring={C.blue}><div style={{ fontSize: 34, fontWeight: 900, color: C.blue }}>py</div><div style={{ fontSize: 30, fontWeight: 700, marginTop: 6 }}>Another command to launch Python on Windows</div></Card></Reveal>
      <Reveal at={L[23]} out={L[26]} dir="left" style={{ left: 1160, top: 260 }}>
        <Card w={650} h={480} ring={C.violet}><div style={{ fontSize: 34, fontWeight: 900, color: C.violet }}>pip = package installer</div><div style={{ fontSize: 28, fontWeight: 600, margin: "8px 0 16px", color: C.sub }}>Install extra libraries & tools</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>{["numpy", "pandas", "scikit-learn", "torch", "langchain"].map((p, i) => <Reveal key={p} at={L[24] + i * 8} dir="scale" style={{ position: "relative" as const }}><Pill text={`pip install ${p}`} size={24} color={C.violet} /></Reveal>)}</div>
          <Reveal at={L[25]} dir="up" style={{ position: "relative" as const, marginTop: 24 }}><Pill text="Used all through this course" size={28} solid color={C.blue} /></Reveal></Card>
      </Reveal>
      <Reveal at={L[26]} out={L[27] - 4} dir="scale" style={{ left: 1160, top: 300 }}><Card w={650} h={360} ring={C.green} style={{ textAlign: "center" }}><div style={{ fontSize: 120 }}>✅</div><div style={{ fontSize: 46, fontWeight: 900, color: C.green }}>Python installed!</div><div style={{ fontSize: 26, fontWeight: 600, color: C.sub, marginTop: 8 }}>All 3 commands show a version</div></Card></Reveal>
      <Reveal at={L[27]} dir="left" style={{ left: 1160, top: 240 }}>
        <Card w={650} h={560} ring={C.amber}><div style={{ fontSize: 32, fontWeight: 900, color: C.amber }}>⚠️ Command not recognized?</div>
          {["Close & reopen the terminal", "Check the PATH setting", "Repair the Python installation"].map((t, i) => <Reveal key={t} at={L[27] + 10 + i * 18} dir="up" dist={26} style={{ position: "relative" as const, marginTop: 22 }}><div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 22px", borderRadius: 18, background: `${C.amber}18`, border: `3px solid ${C.amber}`, fontSize: 30, fontWeight: 800 }}><span style={{ width: 46, height: 46, borderRadius: 23, background: C.amber, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>{i + 1}</span>{t}</div></Reveal>)}
        </Card>
      </Reveal>
      <Sfx name="click" at={L[18]} vol={0.4} /><Sfx name="click" at={L[20]} vol={0.4} /><Sfx name="click" at={L[22]} vol={0.4} /><Sfx name="chime" at={L[26]} vol={0.4} /><Sfx name="pop" at={L[27]} />
    </>
  );
};
