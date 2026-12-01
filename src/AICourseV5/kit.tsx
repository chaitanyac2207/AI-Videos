import React from "react";
import { C } from "./theme";
import { Pill, Reveal } from "./ui";
import { CodeStage } from "./lesson";
import { TL } from "./mock";

type Item = [number, string, string?];
/** callout pills that follow the narration: each shows from its line until the next one */
export const Seq: React.FC<{ L: number[]; items: Item[]; end: number; y?: number; x?: number; size?: number }> = ({ L, items, end, y = 800, x = 110, size = 32 }) => (
  <>
    {items.map(([ln, t, c], i) => {
      const nextLn = items[i + 1]?.[0];
      const nextAt = nextLn !== undefined && Number.isFinite(L[nextLn]) ? L[nextLn] : undefined;
      const safeEnd = Number.isFinite(end) ? end : undefined;
      const rawOut = nextAt !== undefined ? nextAt : safeEnd;
      const out = rawOut !== undefined ? rawOut - 4 : undefined;
      const at = Number.isFinite(L[ln]) ? L[ln] : 0;
      return (
        <Reveal key={ln + t} at={at} out={out} dir="up" style={{ left: x, top: y }}>
          <Pill text={t} size={size} solid color={c ?? C.blue} />
        </Reveal>
      );
    })}
  </>
);

/** code stage wrapper */
export const Stage: React.FC<{ at: number; out?: number; file: string; code: string[]; typeFrom: number; typeTo: number; hl?: { line: number; from: number; to: number; color?: string; trace?: string }[]; term?: { at: number; lines: TL[] }[]; h?: number; fs?: number; lh?: number }> = ({ at, out, file, code, typeFrom, typeTo, hl, term, h, fs, lh }) => (
  <Reveal at={at} out={out} dir="scale" style={{ left: 110, top: 200 }}>
    <CodeStage file={file} code={code} typing={[{ from: typeFrom, to: typeTo, upto: code.length }]} hl={hl} term={term} h={h} fs={fs} lh={lh} />
  </Reveal>
);

export const T = (cmd: string, at: number): TL => ({ t: cmd, at, kind: "cmd" });
