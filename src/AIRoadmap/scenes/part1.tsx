import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import {
  BuildList,
  Callout,
  PauseCard,
  Pill,
  Reveal,
  Sfx,
  StageHeading,
  easeOut,
  prog,
} from "../ui";
import { PhaseMeta, PhaseSpotlightViz, SixStepLessonViz } from "../viz";

/* ==================== S01: Welcome & 3 Honest Promises ==================== */
export const S01: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[0].lines, dur);
  const heroScale = easeOut(prog(f, 0, 32));

  return (
    <>
      <Sfx name="rise" at={0} vol={0.35} />
      <Sfx name="impact" at={24} vol={0.45} />

      {/* L0-L3: Hero Title */}
      <Reveal at={0} out={L[4] - 6} dir="scale" style={{ left: 96, top: 200, width: 1728 }}>
        <div style={{ textAlign: "center", transform: `scale(${0.92 + 0.08 * heroScale})` }}>
          <Pill text="COURSE ROADMAP · MASTER PROMPT PACK v4" size={28} color={C.blue} solid />
          <div style={{ fontSize: 94, fontWeight: 900, lineHeight: 1.08, marginTop: 28, color: C.ink }}>
            <span style={{ color: C.blue }}>AI ENGINEER COURSE</span>
            <br />
            SLOW, CLEAR, ONE IDEA AT A TIME
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 22, marginTop: 36 }}>
            <Pill text="📚 161 Videos · 10 Phases" size={28} color={C.violet} />
            <Pill text="⏱ ~133 Hours of Video" size={28} color={C.green} />
            <Pill text="🚫 No Code · Zero Timers" size={28} color={C.cyan} />
          </div>
        </div>
      </Reveal>

      {/* L4-L8: 3 Honest Promises revealed one by one */}
      <Reveal at={L[4]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading no="WELCOME" title="Three Honest Course Promises" accent={C.blue} />
        <div style={{ position: "absolute", left: 96, top: 195, width: 1728 }}>
          <BuildList
            items={[
              { at: L[5], icon: "🚫", text: "No job guarantee — real skills & projects win jobs.", tag: "HONEST" },
              { at: L[6], icon: "📌", text: "Every market number shows its exact source & date.", tag: "VERIFIED" },
              { at: L[7], icon: "🐢", text: "Slow pace, simple words, one small idea at a time.", tag: "PROMISE" },
            ]}
          />
          <Reveal at={L[8]} style={{ position: "relative", marginTop: 28 }}>
            <Callout kind="idea" w={1728} title="Your Daily Mantra">
              One small step each day, without rushing — every lesson builds slowly from plain words!
            </Callout>
          </Reveal>
        </div>
      </Reveal>

      <Sfx name="whoosh" at={L[4]} />
      <Sfx name="pop" at={L[5]} />
      <Sfx name="chime" at={L[8]} />
    </>
  );
};

/* ==================== S02: Who This Course Is For ==================== */
export const S02: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[1].lines, dur);

  return (
    <>
      <Sfx name="whoosh" at={0} />

      <Reveal at={0} out={L[3] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading no="FOR YOU" title="Who Can Learn Here?" accent={C.cyan} />
        <div style={{ position: "absolute", left: 96, top: 205, width: 1728 }}>
          <BuildList
            accent={C.cyan}
            items={[
              { at: L[0], icon: "🌍", text: "Any background: commerce, arts, science, engineering." },
              { at: L[1], icon: "🌱", text: "Zero earlier computer science or coding needed." },
              { at: L[2], icon: "📖", text: "Only school-level English and everyday arithmetic." },
            ]}
          />
        </div>
      </Reveal>

      <Reveal at={L[3]} out={L[7] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading no="NEEDS" title="Only Three Simple Things Needed" accent={C.cyan} />
        <div style={{ position: "absolute", left: 96, top: 205, width: 1728 }}>
          <BuildList
            accent={C.cyan}
            items={[
              { at: L[4], icon: "💻", text: "1. A working computer or laptop." },
              { at: L[5], icon: "🌐", text: "2. Regular internet connection." },
              { at: L[6], icon: "⏱️", text: "3. Weekly study and practice time." },
            ]}
          />
        </div>
      </Reveal>

      <Reveal at={L[7]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading no="TRY IT" title="Quick Pause Reflection" accent={C.violet} />
        <div style={{ position: "absolute", left: 96, top: 205, width: 1728 }}>
          <PauseCard
            at={L[7]}
            prompt="Write one line in your notebook: Why do you want to learn AI?"
            hint="No timer — pause manually as long as you need before continuing."
          />
        </div>
      </Reveal>

      <Sfx name="whoosh" at={L[3]} />
      <Sfx name="chime" at={L[7]} />
    </>
  );
};

/* ==================== S03: What Job-Ready Means & Dated Facts ==================== */
export const S03: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[2].lines, dur);

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L3: Skills employers ask for */}
      <Reveal at={0} out={L[4] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading no="JOB-READY" title="What Job-Ready Truly Means" accent={C.blue} />
        <div style={{ position: "absolute", left: 96, top: 195, width: 1728 }}>
          <BuildList
            items={[
              { at: L[0], icon: "🛠️", text: "Build real working projects — not just watch videos." },
              { at: L[1], icon: "📂", text: "Show your own tested GitHub portfolio to employers." },
              { at: L[2], icon: "🎯", text: "Core asked skills: Python, SQL, ML, LLM apps." },
            ]}
          />
        </div>
      </Reveal>

      {/* L4-L8: Dated Market Facts (one card at a time) */}
      <Reveal at={L[4]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading no="FACTS" title="Course Size & Dated US Data" accent={C.blue} right="Verified Sources [S]" />
        <div style={{ position: "absolute", left: 96, top: 190, width: 1728 }}>
          <BuildList
            items={[
              { at: L[4], icon: "🗺️", text: "Roadmap: 161 videos, ~133 hours of video learning.", tag: "THIS PACK" },
              { at: L[5], icon: "🐍", text: "Python #1 skill in 2025 US AI jobs: 258,674 postings.", tag: "Stanford AI Index, Apr 2026" },
              { at: L[6], icon: "📈", text: "AI skills in ~2.5% of US postings — up 55% YoY!", tag: "Lightcast · Apr 2026" },
            ]}
          />
          <Reveal at={L[8]} style={{ position: "relative", marginTop: 26 }}>
            <Callout kind="trap" w={1728} title="Trends Show Demand — Not Job Guarantees">
              Numbers come from Lightcast in the 2026 Stanford AI Index (April 2026). Real projects prove your skills!
            </Callout>
          </Reveal>
        </div>
      </Reveal>

      <Sfx name="whoosh" at={L[4]} />
      <Sfx name="pop" at={L[5]} />
      <Sfx name="chime" at={L[8]} />
    </>
  );
};

/* ==================== S04: Honest India Job Market Picture ==================== */
export const S04: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[3].lines, dur);

  return (
    <>
      <Sfx name="whoosh" at={0} />

      <Reveal at={0} out={L[4] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading no="MARKET" title="Honest India Fresher Hiring Picture" accent={C.amber} />
        <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
          <BuildList
            accent={C.amber}
            items={[
              { at: L[1], icon: "📉", text: "Overall India fresher hiring fell ~10% (to July 2026).", tag: "foundit / Masai 2026" },
              { at: L[2], icon: "📊", text: "AI-led fresher roles rose from ~1% to ~4% of postings.", tag: "foundit / Masai 2026" },
              { at: L[3], icon: "🔍", text: "Masai is a course seller — check the original source!", tag: "SOURCE LIMIT" },
            ]}
          />
        </div>
      </Reveal>

      <Reveal at={L[4]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading no="AI SHIFT" title="Entry-Level Estimates & Real Edge" accent={C.amber} right="BusinessToday · 16 Nov 2026" />
        <div style={{ position: "absolute", left: 96, top: 195, width: 1728 }}>
          <BuildList
            accent={C.amber}
            items={[
              { at: L[5], icon: "🤖", text: "Orgs estimate 37% of entry-level tasks done by AI.", tag: "Cognizant-Pearson Est." },
              { at: L[6], icon: "✨", text: "94% of HR leaders expect new AI entry roles ahead.", tag: "BusinessToday · Nov 2026" },
              { at: L[7], icon: "🏆", text: "Projects with measured results give you real hiring proof.", tag: "YOUR EDGE" },
            ]}
          />
        </div>
      </Reveal>

      <Sfx name="whoosh" at={L[4]} />
      <Sfx name="chime" at={L[7]} />
    </>
  );
};

/* ==================== S05: How Every Lesson Works (6 Steps + Pause Card + Recap Rule) ==================== */
export const S05: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[4].lines, dur);

  let step = 0;
  if (f >= L[3] && f < L[4]) step = 1;
  else if (f >= L[4] && f < L[5]) step = 3;
  else if (f >= L[5] && f < L[7]) step = 4;
  else if (f >= L[7] && f < L[9]) step = 5;
  else if (f >= L[9]) step = 6;

  return (
    <>
      <Sfx name="whoosh" at={0} />
      <StageHeading no="METHOD" title="How Every Slow Lesson Works" accent={C.violet} right="One Idea at a Time" />

      <div style={{ position: "absolute", left: 96, top: 180, width: 1728 }}>
        {f < L[7] ? (
          <>
            <SixStepLessonViz step={Math.max(step, f >= L[3] ? 1 : 0)} />
            <Reveal at={L[2]} style={{ position: "relative", marginTop: 32 }}>
              <Callout kind="idea" w={1728} title="No Full Slide Dump">
                Items appear step by step ONLY as explained — never everything dumped on screen at once!
              </Callout>
            </Reveal>
          </>
        ) : (
          <div style={{ display: "grid", gap: 24 }}>
            <PauseCard
              at={L[7]}
              prompt="Sample Try-It Card: No timer, no countdown — think, press Show Answer, then Next!"
              hint="Answer + one-sentence recap ALWAYS come BEFORE the next new idea starts."
            />
            <Reveal at={L[10]} style={{ position: "relative" }}>
              <Callout kind="remember" w={1728} title="Rewatch Anytime · Zero Rush">
                Telugu lines are AI-drafted — rewatch any unclear part slowly. Never feel rushed!
              </Callout>
            </Reveal>
          </div>
        )}
      </div>

      <Sfx name="click" at={L[3]} />
      <Sfx name="chime" at={L[7]} />
      <Sfx name="pop" at={L[9]} />
    </>
  );
};

/* ==================== Helper Component for Phases S06..S15 (One Phase at a Time!) ==================== */
export const PhaseScene: React.FC<{
  sceneIdx: number;
  dur: number;
  phase: PhaseMeta;
  stepLines: [number, number, number, number];
  recapAt: number;
  recapText: string;
  pausePrompt?: { at: number; prompt: string };
}> = ({ sceneIdx, dur, phase, stepLines, recapAt, recapText, pausePrompt }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[sceneIdx].lines, dur);

  let step = 0;
  if (f >= L[stepLines[3]]) step = 4;
  else if (f >= L[stepLines[2]]) step = 3;
  else if (f >= L[stepLines[1]]) step = 2;
  else if (f >= L[stepLines[0]]) step = 1;

  return (
    <>
      <Sfx name="whoosh" at={0} />
      <StageHeading no={phase.no.toUpperCase()} title={phase.name} accent={phase.color} right={`${phase.lessons} Videos · ${phase.hours}`} />

      <div style={{ position: "absolute", left: 96, top: 180, width: 1728 }}>
        {pausePrompt && f >= L[pausePrompt.at] ? (
          <PauseCard
            at={L[pausePrompt.at]}
            prompt={pausePrompt.prompt}
            hint="Write your answer in your notebook before moving to the full road overview."
          />
        ) : (
          <>
            <PhaseSpotlightViz phase={phase} step={step} />
            <Reveal at={L[recapAt]} style={{ position: "relative", marginTop: 22 }}>
              <Callout kind="check" w={1728} title="Phase Recap">
                {recapText}
              </Callout>
            </Reveal>
          </>
        )}
      </div>

      <Sfx name="pop" at={L[stepLines[0]]} />
      <Sfx name="pop" at={L[stepLines[3]]} />
      <Sfx name="chime" at={L[recapAt]} />
    </>
  );
};

const PHASE0: PhaseMeta = {
  no: "Phase 0",
  name: "Start Here (V001–V008)",
  lessons: 8,
  hours: "4 h 50 min",
  build: "Working computer setup + 12-week plan",
  color: C.blue,
  bullets: [
    "Programs, files, folders, AI vs ML vs DL vs GenAI",
    "AI job reality + Dunlosky science-backed study plan",
    "Python 3.14.2+/3.13 (never 3.14.1), VS Code, 5 terminal commands",
  ],
};

const PHASE1: PhaseMeta = {
  no: "Phase 1",
  name: "Python From Zero (V009–V051)",
  lessons: 43,
  hours: "33 h 25 min",
  build: "4 Python projects + GitHub profile",
  color: C.blue,
  bullets: [
    "Strings, numbers, variables, input(), if-elif-else",
    "Loops, lists, dicts, functions, errors & VS Code debugger",
    "Files, CSV, JSON, classes, pytest testing & Git/GitHub",
  ],
};

const PHASE2: PhaseMeta = {
  no: "Phase 2",
  name: "Problem Solving for Jobs (V052–V061)",
  lessons: 10,
  hours: "8 h 00 min",
  build: "A problem-solving notebook of solved problems",
  note: "Do alongside Phase 3 onward (~2/week)",
  color: C.cyan,
  bullets: [
    "Step-by-step problem thinking & Big-O speed in simple words",
    "Arrays, strings, hash maps, two pointers, sliding window, recursion",
    "Sorting, binary search, stacks, queues & linked lists/trees/graphs",
  ],
};

const PHASE3: PhaseMeta = {
  no: "Phase 3",
  name: "Maths for AI, Gently (V062–V081)",
  lessons: 20,
  hours: "17 h 25 min",
  build: "Gradient descent + Bayes calculator written by you",
  color: C.cyan,
  bullets: [
    "Math refresh, NumPy arrays, vectors & dot product similarity",
    "Matrices, eigenvalues, slopes, chain rule & gradient descent",
    "Probability, Bayes' theorem, distributions, p-values & entropy",
  ],
};

const PHASE4: PhaseMeta = {
  no: "Phase 4",
  name: "Data Skills (V082–V095)",
  lessons: 14,
  hours: "11 h 40 min",
  build: "Data analysis report using CSV and SQL (Project 5)",
  color: C.green,
  bullets: [
    "Pandas CSV tables, cleaning missing values, groupby & dates",
    "Matplotlib & Seaborn charts + Exploratory Data Analysis (EDA)",
    "SQL SELECT, WHERE, GROUP BY, joins, CTEs & window functions",
  ],
};

export const S06: React.FC<{ dur: number }> = ({ dur }) => (
  <PhaseScene sceneIdx={5} dur={dur} phase={PHASE0} stepLines={[2, 4, 5, 6]} recapAt={7} recapText="Phase 0 readies your mind, plan & clean coding workshop before real Python starts." />
);

export const S07: React.FC<{ dur: number }> = ({ dur }) => (
  <PhaseScene sceneIdx={6} dur={dur} phase={PHASE1} stepLines={[3, 5, 6, 7]} recapAt={8} recapText="Phase 1 takes you gently from zero coding to 4 working Python projects on GitHub." />
);

export const S08: React.FC<{ dur: number }> = ({ dur }) => (
  <PhaseScene sceneIdx={7} dur={dur} phase={PHASE2} stepLines={[2, 3, 4, 6]} recapAt={7} recapText="Practice Phase 2 alongside Phase 3 onward (~2 videos/week) for coding interviews." />
);

export const S09: React.FC<{ dur: number }> = ({ dur }) => (
  <PhaseScene sceneIdx={8} dur={dur} phase={PHASE3} stepLines={[3, 4, 6, 7]} recapAt={8} recapText="Visual pictures + NumPy code make every math idea intuitive — zero rote memorization!" />
);

export const S10: React.FC<{ dur: number }> = ({ dur }) => (
  <PhaseScene sceneIdx={9} dur={dur} phase={PHASE4} stepLines={[3, 4, 5, 6]} recapAt={7} recapText="Clean CSV tables & query SQL databases — the daily superpower of working AI teams." />
);
