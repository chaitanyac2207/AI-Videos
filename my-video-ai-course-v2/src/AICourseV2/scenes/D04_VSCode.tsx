import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, easeOut, prog } from "../ui";
import { Bar, Browser, Btn, Check, Cursor, VSCode, Win, on } from "../mock";

const typedQ = (q: string, f: number, a: number) => q.slice(0, Math.floor(prog(f, a, a + 22) * q.length));
const ExtItem: React.FC<{ name: string; desc: string; at: number; done: number; e: string }> = ({ name, desc, at, done, e }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const inst = f >= done;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 8px", borderRadius: 10, background: "#14306B" }}>
      <div style={{ width: 54, height: 54, flex: "none", borderRadius: 12, background: C.blue, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>{e}</div>
      <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 22, fontWeight: 800, color: "#fff" }}>{name}</div><div style={{ fontSize: 15, color: "#9CC1FF" }}>{desc}</div><div style={{ fontSize: 15, color: "#9CC1FF" }}>Microsoft ✔</div></div>
      <div style={{ padding: "6px 12px", borderRadius: 6, fontSize: 17, fontWeight: 800, background: inst ? "#14532D" : C.blue, color: "#fff" }}>{inst ? "Installed ✓" : "Install"}</div>
    </div>
  );
};

export const D04: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[3].lines, dur);
  const p1End = L[4] - 4, p2End = L[9] - 4;
  const q = f < L[16] ? typedQ("Python", f, L[13]) : typedQ("Pylance", f, L[16]);
  const wiz = f >= L[8] ? 4 : f >= L[7] ? 3 : f >= L[6] ? 2 : 1;
  const ext = (
    <>
      <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: 2, color: "#9CC1FF", marginBottom: 10 }}>EXTENSIONS</div>
      <div style={{ padding: "8px 12px", borderRadius: 6, background: "#0F2A5C", border: `2px solid ${C.cyan}`, fontSize: 22, marginBottom: 14, minHeight: 28 }}>{q}{f % 30 < 16 && q.length > 0 && q.length < 7 ? "▍" : ""}{q.length === 0 ? <span style={{ color: "#6E8FC9" }}>Search Extensions…</span> : null}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {f < L[16] ? <ExtItem name="Python" desc="IntelliSense, linting, debugging" at={L[14]} done={L[15]} e="🐍" /> : <ExtItem name="Pylance" desc="Fast, feature-rich language support" at={L[17]} done={L[17] + 24} e="🧠" />}
      </div>
    </>
  );
  return (
    <>
      <StageHeading title="Installing Visual Studio Code" te="VS Code install చేద్దాం" accent={C.cyan} no="STEP 2" />
      {/* P1 website */}
      <Reveal at={L[1]} out={p1End} dir="up" style={{ left: 190, top: 205 }}>
        <Browser url="https://code.visualstudio.com/" at={L[2]} w={1540} h={670}>
          <div style={{ padding: "34px 50px" }}>
            <div style={{ fontSize: 56, fontWeight: 900 }}>Visual Studio Code</div>
            <div style={{ fontSize: 28, color: C.sub, fontWeight: 600, margin: "6px 0 30px" }}>Free code editor for Windows, macOS and Linux</div>
            {[["Windows — User Installer (64-bit)", true], ["Windows — System Installer (64-bit)", false], ["Windows — .zip (64-bit)", false]].map(([t, hot]) => <div key={t as string} style={{ display: "flex", alignItems: "center", padding: "18px 24px", marginBottom: 12, borderRadius: 14, background: hot && f >= L[3] ? `${C.cyan}22` : "#F3F8FF", border: `3px solid ${hot && f >= L[3] ? C.cyan : "transparent"}`, fontSize: 31, fontWeight: 700 }}><span style={{ flex: 1 }}>{t as string}</span>{hot && f >= L[3] && <Btn label="Download ⬇" primary hot f={f} />}</div>)}
          </div>
        </Browser>
      </Reveal>
      <Sfx name="whoosh" at={L[1]} vol={0.3} /><Sfx name="click" at={L[3]} />
      {/* P2 wizard */}
      <Reveal at={L[4]} out={p2End} dir="right" style={{ left: 110, top: 205 }}>
        <Win title="Setup — Microsoft Visual Studio Code (User)" w={1000} h={640}>
          <div style={{ padding: "30px 44px" }}>
            {wiz === 1 && <><div style={{ fontSize: 38, fontWeight: 900 }}>License Agreement</div><div style={{ fontSize: 24, color: C.sub, margin: "8px 0 20px" }}>Please read the following important information.</div><div style={{ height: 150, borderRadius: 12, background: "#F3F8FF", border: `2px solid ${C.line}`, marginBottom: 20 }} /><Check label="I accept the agreement" on={f >= L[5]} hot={on(f, L[5], L[6])} f={f} /></>}
            {wiz === 2 && <><div style={{ fontSize: 38, fontWeight: 900 }}>Select Destination Location</div><div style={{ fontSize: 24, color: C.sub, margin: "8px 0 20px" }}>Recommended settings — keep them as they are.</div><div style={{ padding: "16px 20px", borderRadius: 12, background: "#F3F8FF", border: `3px solid ${C.green}`, fontSize: 26, fontWeight: 700 }}>✓ Default folder (recommended)</div></>}
            {wiz >= 3 && <><div style={{ fontSize: 38, fontWeight: 900 }}>Select Additional Tasks</div><div style={{ height: 14 }} /><Check label="Add “Open with Code” action to context menu" on hot f={f} /><Check label="Add to PATH (requires shell restart)" on hot f={f} /></>}
            {wiz === 4 && <div style={{ marginTop: 22 }}><div style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>{f >= L[8] + 50 ? "Completed ✓" : "Installing…"}</div><Bar p={easeOut(prog(f, L[8], L[8] + 50))} w={880} /></div>}
            <div style={{ position: "absolute", right: 36, bottom: 24, display: "flex", gap: 14 }}><Btn label="Back" /><Btn label={wiz === 4 ? "Finish" : wiz === 3 ? "Install" : "Next"} primary hot f={f} /></div>
          </div>
        </Win>
      </Reveal>
      {["Accept", "Next", "Recommended", "Add options", "Install"].map((s, i) => <Reveal key={s} at={L[4] + i * 6} out={p2End} dir="left" dist={30} style={{ left: 1170, top: 250 + i * 100 }}><Pill text={`${i + 1}. ${s}`} size={30} solid={f >= [L[5], L[5] + 10, L[6], L[7], L[8]][i]} color={C.cyan} /></Reveal>)}
      {on(f, L[4], p2End) && <Cursor x={820 + 30 * Math.sin(f / 14)} y={740} click={on(f, L[5], L[5] + 8) || on(f, L[8], L[8] + 8)} />}
      <Sfx name="click" at={L[5]} vol={0.4} /><Sfx name="click" at={L[7]} vol={0.4} /><Sfx name="click" at={L[8]} vol={0.4} /><Sfx name="chime" at={L[8] + 50} vol={0.3} />
      {/* P3 VS Code */}
      <Reveal at={L[9]} dir="scale" style={{ left: 110, top: 200 }}>
        <VSCode w={1700} h={660} activity={f >= L[12] ? 4 : 0} sidebar={f >= L[12] ? ext : undefined} tab={f < L[12] ? "Welcome" : undefined}
          editor={<div style={{ textAlign: "center", paddingTop: 70, fontFamily: "inherit" }}><div style={{ fontSize: 64, fontWeight: 900, color: "#fff" }}>Visual Studio Code</div><div style={{ fontSize: 30, color: "#9CC1FF", marginTop: 10 }}>Editing evolved</div>{f >= L[19] && <div style={{ marginTop: 50 }}><Pill text="✔ Python  ·  ✔ Pylance — Editor ready" size={36} solid color={C.green} /></div>}</div>} />
      </Reveal>
      <Reveal at={L[11]} out={L[12]} dir="scale" style={{ left: 600, top: 380 }}><Card w={760} h={200} ring={C.violet} style={{ textAlign: "center" }}><div style={{ fontSize: 40, fontWeight: 900, color: C.violet }}>🧩 Extension</div><div style={{ fontSize: 32, fontWeight: 700 }}>= extra features for VS Code</div></Card></Reveal>
      <Reveal at={L[15]} out={L[16]} dir="left" style={{ left: 760, top: 760 }}><Pill text="Helps VS Code understand & run Python" size={30} solid color={C.blue} /></Reveal>
      {["Code suggestions", "Error checking", "Code navigation"].map((t, i) => <Reveal key={t} at={L[18] + i * 10} out={L[19]} dir="left" dist={30} style={{ left: 1130, top: 330 + i * 80 }}><Pill text={t} size={30} solid color={[C.cyan, C.violet, C.green][i]} /></Reveal>)}
      <Sfx name="whoosh" at={L[9]} vol={0.3} /><Sfx name="pop" at={L[11]} /><Sfx name="click" at={L[12]} vol={0.4} /><Sfx name="click" at={L[14]} vol={0.4} /><Sfx name="chime" at={L[15]} vol={0.3} /><Sfx name="click" at={L[17]} vol={0.4} /><Sfx name="chime" at={L[19]} vol={0.4} />
    </>
  );
};
