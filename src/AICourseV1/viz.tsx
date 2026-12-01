import React from "react";
import { C, MONO } from "./theme";
import { Pill } from "./ui";

const IPO_DATA: Record<string, { badge: string; items: [string, string, string] }> = {
  ipo_def: {
    badge: "HOW EVERY PROGRAM WORKS",
    items: ["What goes IN", "Work done IN BETWEEN", "What comes OUT"],
  },
  ipo_calc: {
    badge: "CALCULATOR",
    items: ["5 and 3", "Add them (5 + 3)", "8 on screen"],
  },
  ipo_atm: {
    badge: "ATM MACHINE",
    items: ["Card, PIN & amount", "Check account balance", "Cash & printed slip"],
  },
  ipo_cam: {
    badge: "PHONE CAMERA",
    items: ["Light through lens", "Turn light into pixels", "Photo on screen"],
  },
  ipo_pay: {
    badge: "PAYMENT APP",
    items: ["Receiver, amount & PIN", "Check balance, send money", "Confirmation message"],
  },
  ipo_chain: {
    badge: "OUTPUT ➔ NEXT INPUT",
    items: ["Camera saves photo file", "Photo editor opens file", "Camera output = Editor input"],
  },
  ipo_files: {
    badge: "PROGRAMS + FILES",
    items: ["Reads a file", "Works on the data", "Saves a new file"],
  },
  ipo_photo: {
    badge: "PHOTO EDITOR",
    items: ["Reads photo.jpg", "Makes picture brighter", "Saves photo-new.jpg"],
  },
};

export const IpoFlowViz: React.FC<{ kind: string; step: number }> = ({ kind, step }) => {
  const spec = IPO_DATA[kind] ?? IPO_DATA.ipo_def;
  const cols = [C.blue, C.violet, C.green];
  const titles = ["INPUT", "PROCESS", "OUTPUT"];

  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "1fr 60px 1fr 60px 1fr", alignItems: "center", gap: 12 }}>
      {[0, 1, 2].map((idx) => {
        const shown = step >= idx;
        const isCur = step === idx;
        const c = cols[idx];
        return (
          <React.Fragment key={idx}>
            <div
              style={{
                minHeight: 165,
                padding: "20px 24px",
                borderRadius: 18,
                boxSizing: "border-box",
                background: !shown ? C.surface : isCur ? C.hlBg : C.white,
                border: `3px solid ${!shown ? C.border : isCur ? C.amber : c}`,
                opacity: !shown ? 0.28 : isCur ? 1 : 0.78,
                display: "grid",
                alignContent: "space-between",
                gap: 12,
              }}
            >
              <Pill text={`${idx + 1}. ${titles[idx]}`} color={isCur ? C.amber : c} size={22} solid={shown} />
              <div style={{ fontSize: 30, fontWeight: 900, color: C.ink, lineHeight: 1.25 }}>
                {shown ? spec.items[idx] : "..."}
              </div>
            </div>
            {idx < 2 && (
              <div style={{ textAlign: "center", fontSize: 42, fontWeight: 900, color: step > idx ? C.blue : C.border }}>
                ➔
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const FilePartsViz: React.FC<{ step: number }> = ({ step }) => (
  <div
    style={{
      width: 1728,
      padding: "26px 32px",
      borderRadius: 18,
      background: C.white,
      border: `3px solid ${C.violet}`,
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: MONO }}>
      <div
        style={{
          padding: "14px 26px",
          borderRadius: 14,
          background: step >= 1 ? C.tintInfoBg : C.surface,
          border: `3px solid ${C.blue}`,
          fontSize: 46,
          fontWeight: 900,
          color: C.tintInfoInk,
        }}
      >
        notes
      </div>
      <div style={{ fontSize: 52, fontWeight: 900, color: C.ink }}>.</div>
      <div
        style={{
          padding: "14px 26px",
          borderRadius: 14,
          background: step >= 2 ? C.hlBg : C.surface,
          border: `3px solid ${step >= 2 ? C.amber : C.border}`,
          fontSize: 46,
          fontWeight: 900,
          color: C.tintWarnInk,
        }}
      >
        txt
      </div>
    </div>
    <div style={{ display: "flex", gap: 18 }}>
      <Pill text="Name = notes" color={C.blue} size={26} />
      <Pill text="Extension = .txt (Plain Text)" color={C.amber} size={26} solid={step >= 2} />
    </div>
  </div>
);

export const FolderTreeViz: React.FC<{ step: number; showPath: boolean }> = ({ step, showPath }) => (
  <div
    style={{
      width: 1728,
      padding: "24px 32px",
      borderRadius: 18,
      background: C.white,
      border: `3px solid ${C.amber}`,
      boxSizing: "border-box",
      display: "grid",
      gap: 14,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: MONO, fontSize: 34, fontWeight: 900 }}>
        <span style={{ padding: "8px 18px", borderRadius: 12, background: C.tintInfoBg, color: C.tintInfoInk }}>
          📁 Documents
        </span>
        {step >= 1 && (
          <>
            <span style={{ color: C.sub }}>➔</span>
            <span style={{ padding: "8px 18px", borderRadius: 12, background: C.hlBg, color: C.tintWarnInk, border: `2px solid ${C.amber}` }}>
              📁 AI-Course
            </span>
          </>
        )}
        {step >= 2 && (
          <>
            <span style={{ color: C.sub }}>➔</span>
            <span style={{ padding: "8px 18px", borderRadius: 12, background: C.tintOkBg, color: C.tintOkInk, border: `2px solid ${C.green}` }}>
              📄 notes.txt
            </span>
          </>
        )}
      </div>
      {showPath && <Pill text="PATH ADDRESS" color={C.amber} size={24} solid />}
    </div>
    {showPath && step >= 2 && (
      <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.ink }}>
        Path: Documents &gt; AI-Course &gt; notes.txt
      </div>
    )}
  </div>
);

const EXT_SETS: Record<string, Array<{ ext: string; kind: string; ex: string; color: string }>> = {
  ext_1: [
    { ext: ".txt", kind: "Plain text", ex: "notes.txt", color: C.blue },
    { ext: ".jpg", kind: "A photo", ex: "photo.jpg", color: C.amber },
    { ext: ".py", kind: "Python code (later)", ex: "code.py", color: C.violet },
  ],
  ext_2: [
    { ext: ".pdf", kind: "A document", ex: "report.pdf", color: C.blue },
    { ext: ".mp3", kind: "Music or sound", ex: "song.mp3", color: C.violet },
    { ext: ".mp4", kind: "A video", ex: "lesson.mp4", color: C.green },
  ],
};

export const ExtCardsViz: React.FC<{ variant: string; step: number }> = ({ variant, step }) => {
  const rows = EXT_SETS[variant] ?? EXT_SETS.ext_1;
  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
      {rows.map((r, idx) => {
        const shown = step >= idx;
        const isCur = step === idx;
        return (
          <div
            key={r.ext}
            style={{
              minHeight: 160,
              padding: "20px 24px",
              borderRadius: 18,
              boxSizing: "border-box",
              background: !shown ? C.surface : isCur ? C.hlBg : C.white,
              border: `3px solid ${!shown ? C.border : isCur ? C.amber : r.color}`,
              opacity: !shown ? 0.28 : isCur ? 1 : 0.82,
              display: "grid",
              alignContent: "space-between",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: r.color }}>{r.ext}</span>
              <Pill text={r.ex} color={isCur ? C.amber : r.color} size={20} solid={shown} />
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.ink }}>
              {shown ? r.kind : "..."}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const PathSlashesViz: React.FC<{ step: number }> = ({ step }) => (
  <div style={{ width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
    <div
      style={{
        padding: "22px 28px",
        borderRadius: 18,
        background: step === 1 ? C.hlBg : C.white,
        border: `3px solid ${step === 1 ? C.amber : step > 1 ? C.blue : C.border}`,
        opacity: step >= 1 ? 1 : 0.35,
        display: "grid",
        gap: 12,
      }}
    >
      <Pill text="WINDOWS (Backslash \)" color={step === 1 ? C.amber : C.blue} size={22} solid={step >= 1} />
      <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink }}>
        {step >= 1 ? "Documents\\AI-Course\\notes.txt" : "..."}
      </div>
    </div>
    <div
      style={{
        padding: "22px 28px",
        borderRadius: 18,
        background: step >= 2 ? C.hlBg : C.white,
        border: `3px solid ${step >= 2 ? C.amber : C.border}`,
        opacity: step >= 2 ? 1 : 0.35,
        display: "grid",
        gap: 12,
      }}
    >
      <Pill text="MAC & LINUX (Forward slash /)" color={step >= 2 ? C.amber : C.green} size={22} solid={step >= 2} />
      <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink }}>
        {step >= 2 ? "Documents/AI-Course/notes.txt" : "..."}
      </div>
    </div>
  </div>
);
