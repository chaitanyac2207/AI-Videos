import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { Btn, Cursor, VSCode, Win, on, typed } from "../mock";

const FOLDERS = ["Program Files", "Users", "Windows"];
const NAME = "AI-Engineer-Course";

export const D06: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[5].lines, dur);
  const p1End = L[6] - 4;
  const menuItems = ["File", "Edit", "Selection", "View", "Go", "Run", "Terminal", "Help"];
  const opened = f >= L[10] + 6;
  const sidebar = (
    <>
      <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: 2, color: "#9CC1FF", marginBottom: 12 }}>EXPLORER</div>
      {opened ? <><div style={{ fontSize: 22, fontWeight: 800, color: "#fff", background: "#14306B", padding: "8px 10px", borderRadius: 6 }}>⌄ AI-ENGINEER-COURSE</div><div style={{ fontSize: 20, color: "#6E8FC9", padding: "14px 10px" }}>(empty — files will appear here)</div></> : <div style={{ fontSize: 22, color: "#6E8FC9" }}>No folder opened</div>}
    </>
  );
  return (
    <>
      <StageHeading title="Creating Our Project Folder" te="Project folder create చేద్దాం" accent={C.cyan} no="STEP 4" />
      {/* P1 File Explorer */}
      <Reveal at={L[1]} out={p1End} dir="up" style={{ left: 190, top: 205 }}>
        <Win title="File Explorer" w={1540} h={650}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 330, background: "#F3F8FF", borderRight: `2px solid ${C.line}`, padding: 18, fontSize: 26, fontWeight: 700 }}>
            <div style={{ padding: "8px 12px" }}>🖥️ This PC</div>
            <div style={{ padding: "8px 12px 8px 36px", borderRadius: 10, background: f >= L[3] ? `${C.cyan}33` : "transparent", border: `3px solid ${f >= L[3] ? C.cyan : "transparent"}` }}>💾 Local Disk (C:)</div>
            <div style={{ padding: "8px 12px 8px 36px", color: C.sub }}>💾 Data (D:)</div>
          </div>
          <div style={{ position: "absolute", left: 330, right: 0, top: 0, bottom: 0, padding: 26 }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 22 }}><div style={{ flex: 1, padding: "10px 18px", borderRadius: 10, border: `2px solid ${C.line}`, fontSize: 26, fontWeight: 700 }}>This PC › Local Disk (C:)</div><Btn label="➕ New folder" hot={on(f, L[4], L[4] + 20)} f={f} /></div>
            {FOLDERS.map((n) => <div key={n} style={{ fontSize: 30, fontWeight: 600, padding: "10px 14px", color: C.sub }}>📁 {n}</div>)}
            {f >= L[4] + 16 && <div style={{ fontSize: 32, fontWeight: 900, padding: "12px 16px", borderRadius: 12, background: f < L[4] + 70 ? "#EAF4FF" : `${C.green}22`, border: `3px solid ${C.green}`, marginTop: 8 }}>📁 {typed(NAME, f, L[4] + 16, 44)}{f % 30 < 16 && f < L[4] + 64 ? "▍" : ""}</div>}
          </div>
        </Win>
      </Reveal>
      <Reveal at={L[3]} out={p1End} dir="scale" style={{ left: 1230, top: 78 }}><Pill text="Example: C drive" size={28} solid color={C.blue} /></Reveal>
      <Reveal at={L[5]} out={p1End} dir="up" style={{ left: 690, top: 700 }}><Card w={830} h={150} ring={C.green}><div style={{ fontSize: 30, fontWeight: 900, fontFamily: "Consolas, monospace", color: C.blue }}>C:\AI-Engineer-Course</div><div style={{ display: "flex", gap: 12, marginTop: 12 }}><Pill text="Practice programs" size={24} color={C.cyan} /><Pill text="Projects" size={24} color={C.violet} /></div></Card></Reveal>
      {on(f, L[1], p1End) && <Cursor x={560 + 40 * Math.sin(f / 18)} y={on(f, L[4], L[5]) ? 330 : 520} click={on(f, L[4], L[4] + 8)} />}
      <Sfx name="whoosh" at={L[1]} vol={0.3} /><Sfx name="pop" at={L[3]} /><Sfx name="click" at={L[4]} /><Sfx name="chime" at={L[5]} vol={0.35} />
      {/* P2 VS Code → Open Folder */}
      <Reveal at={L[6]} dir="scale" style={{ left: 110, top: 200 }}>
        <VSCode w={1700} h={660} activity={0} sidebar={sidebar}
          editor={<div style={{ textAlign: "center", paddingTop: 90, color: "#9CC1FF", fontSize: 34, fontFamily: "inherit" }}>{opened ? "Select a file to start coding" : "Welcome"}</div>}
          menu={<div style={{ height: 46, flex: "none", background: "#0B2150", display: "flex", gap: 26, alignItems: "center", padding: "0 22px", fontSize: 24, color: "#DDEBFF", fontWeight: 600, borderBottom: "2px solid #14306B" }}>{menuItems.map((m) => <span key={m} style={{ padding: "4px 12px", borderRadius: 8, background: m === "File" && on(f, L[7], L[9]) ? C.blue : "transparent", border: m === "File" && on(f, L[7], L[9]) ? `2px solid ${C.cyan}` : "2px solid transparent", color: m === "File" && on(f, L[7], L[9]) ? "#fff" : "#DDEBFF" }}>{m}</span>)}</div>} />
      </Reveal>
      {on(f, L[7], L[9]) && <div style={{ position: "absolute", left: 190, top: 330, width: 420, borderRadius: 12, background: "#fff", border: `3px solid ${C.blue}`, boxShadow: "0 18px 50px rgba(20,70,160,0.35)", padding: 8, fontSize: 26, fontWeight: 700 }}>{["New File", "Open File…", "Open Folder…", "Save"].map((m) => <div key={m} style={{ padding: "10px 16px", borderRadius: 8, background: m === "Open Folder…" && f >= L[8] ? C.blue : "transparent", color: m === "Open Folder…" && f >= L[8] ? "#fff" : C.ink }}>{m}</div>)}</div>}
      {on(f, L[9], L[10] + 6) && <div style={{ position: "absolute", left: 560, top: 300, width: 820, height: 470, borderRadius: 16, background: "#fff", border: `3px solid ${C.blue}`, boxShadow: "0 24px 70px rgba(20,70,160,0.4)", overflow: "hidden" }}>
        <div style={{ padding: "14px 22px", background: C.mist, fontSize: 24, fontWeight: 800 }}>Open Folder</div>
        <div style={{ padding: "18px 26px", fontSize: 28, fontWeight: 600 }}>{["Program Files", "Users", "Windows"].map((n) => <div key={n} style={{ padding: "6px 10px", color: C.sub }}>📁 {n}</div>)}<div style={{ padding: "10px 12px", borderRadius: 10, background: f >= L[9] ? `${C.cyan}33` : "transparent", border: `3px solid ${C.cyan}`, fontWeight: 900, margin: "6px 0" }}>📁 {NAME}</div></div>
        <div style={{ position: "absolute", right: 26, bottom: 22 }}><Btn label="Select Folder" primary hot={f >= L[10]} f={f} /></div>
      </div>}
      {on(f, L[7], L[11] + 8) && <Cursor x={on(f, L[7], L[9]) ? 330 : 1100} y={on(f, L[7], L[9]) ? 400 : 700} click={on(f, L[8], L[8] + 6) || on(f, L[10], L[10] + 6)} />}
      <Reveal at={L[12]} dir="up" style={{ left: 0, top: 640, width: 1920 }}><div style={{ textAlign: "center" }}><Pill text="Create & manage our .py files right here 🐍" size={30} solid color={C.green} /></div></Reveal>
      <Sfx name="click" at={L[7]} vol={0.4} /><Sfx name="click" at={L[8]} vol={0.4} /><Sfx name="click" at={L[10]} vol={0.4} /><Sfx name="chime" at={L[11]} vol={0.35} />
    </>
  );
};
