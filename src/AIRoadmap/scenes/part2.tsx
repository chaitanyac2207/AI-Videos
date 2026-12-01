import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import {
  BuildList,
  Callout,
  Card,
  PauseCard,
  Pill,
  Pop,
  Reveal,
  Sfx,
  StageHeading,
} from "../ui";
import { PhaseMeta, TenMilestoneRoadViz } from "../viz";
import { PhaseScene } from "./part1";

const PHASE5: PhaseMeta = {
  no: "Phase 5",
  name: "Machine Learning (V096–V113)",
  lessons: 18,
  hours: "15 h 10 min",
  build: "End-to-end tabular ML project (Project 6)",
  color: C.green,
  bullets: [
    "Examples learning, train/test split, linear & logistic regression",
    "Metrics (Accuracy/Precision/Recall/F1/ROC), trees, Random Forests & boosting",
    "Cross-validation, pipelines, K-means, PCA & fair/responsible ML",
  ],
};

const PHASE6: PhaseMeta = {
  no: "Phase 6",
  name: "Deep Learning (V114–V125)",
  lessons: 12,
  hours: "10 h 50 min",
  build: "NumPy neural net from scratch + PyTorch image classifier",
  color: C.violet,
  bullets: [
    "Neurons, forward pass, activations & backpropagation step by step",
    "Neural network from scratch in NumPy -> PyTorch tensors & loops",
    "CNNs (images as numbers), transfer learning & attention idea",
  ],
};

const PHASE7: PhaseMeta = {
  no: "Phase 7",
  name: "LLMs and AI Apps (V126–V143)",
  lessons: 18,
  hours: "16 h 15 min",
  build: "Document Q&A assistant with automated evals (Project 8)",
  color: C.violet,
  bullets: [
    "Tokens, embeddings, Transformers attention, APIs, async & secrets",
    "Structured prompting, tool calling & RAG vector search",
    "Evals (metrics + AI judges), safe Agents, security & cost trade-offs",
  ],
};

const PHASE8: PhaseMeta = {
  no: "Phase 8",
  name: "Ship It (V144–V151)",
  lessons: 8,
  hours: "7 h 15 min",
  build: "Deployed live AI service with README (Project 9)",
  color: C.amber,
  bullets: [
    "FastAPI web endpoints, validation, error handling & tests",
    "Docker containers in plain words & reproducible packaging",
    "Cloud deployment, logging, cost tracking & MLOps CI basics",
  ],
};

const PHASE9: PhaseMeta = {
  no: "Phase 9",
  name: "Career Ready (V152–V161)",
  lessons: 10,
  hours: "8 h 35 min",
  build: "Capstone project, portfolio, resume & interview readiness",
  color: C.rose,
  bullets: [
    "Capstone design & 2 full guided build sessions",
    "Portfolio, GitHub READMEs, Resume & LinkedIn polish",
    "Python/SQL/ML/LLM interviews, System Design & mock prep",
  ],
};

export const S11: React.FC<{ dur: number }> = ({ dur }) => (
  <PhaseScene sceneIdx={10} dur={dur} phase={PHASE5} stepLines={[2, 3, 4, 6]} recapAt={7} recapText="Phase 5 builds end-to-end tabular ML models evaluated fairly without train/test leakage." />
);

export const S12: React.FC<{ dur: number }> = ({ dur }) => (
  <PhaseScene sceneIdx={11} dur={dur} phase={PHASE6} stepLines={[2, 3, 4, 5]} recapAt={6} recapText="Build a neural network in pure NumPy first, then scale smoothly with PyTorch!" />
);

export const S13: React.FC<{ dur: number }> = ({ dur }) => (
  <PhaseScene sceneIdx={12} dur={dur} phase={PHASE7} stepLines={[2, 3, 4, 5]} recapAt={6} recapText="Move far beyond casual prompts — build tested, RAG + Evals-backed AI apps!" />
);

export const S14: React.FC<{ dur: number }> = ({ dur }) => (
  <PhaseScene sceneIdx={13} dur={dur} phase={PHASE8} stepLines={[2, 3, 4, 5]} recapAt={6} recapText="FastAPI + Docker + Cloud ship your assistant off your laptop to real users." />
);

export const S15: React.FC<{ dur: number }> = ({ dur }) => (
  <PhaseScene
    sceneIdx={14}
    dur={dur}
    phase={PHASE9}
    stepLines={[2, 3, 4, 4]}
    recapAt={4}
    recapText="Turn built projects into interviews, resume stories & confident mock sessions!"
    pausePrompt={{ at: 5, prompt: "Try-It Check: Which of the 10 Phases excites you most to build?" }}
  />
);

/* ==================== S16: Whole Path in One 10-Milestone Picture ==================== */
export const S16: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[15].lines, dur);

  let count = 0;
  if (f >= L[5]) count = 10;
  else if (f >= L[4]) count = 8;
  else if (f >= L[3]) count = 6;
  else if (f >= L[2]) count = 4;
  else if (f >= L[1]) count = 2;

  return (
    <>
      <Sfx name="whoosh" at={0} />
      <StageHeading no="BIG PICTURE" title="The Whole Path: Ten Milestones" accent={C.blue} right="161 Videos · ~133 Hours" />

      <div style={{ position: "absolute", left: 96, top: 185, width: 1728 }}>
        <TenMilestoneRoadViz count={count} />
        <Reveal at={L[6]} style={{ position: "relative", marginTop: 34 }}>
          <Callout kind="check" w={1728} title="Step by Step From Zero to Deployed AI Engineer">
            Each milestone unlocks safely on top of the one before it — zero sudden jumps!
          </Callout>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="pop" at={L[3]} />
      <Sfx name="chime" at={L[6]} />
    </>
  );
};

/* ==================== S17: Time Needed & Fast Job Path ==================== */
export const S17: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[16].lines, dur);

  return (
    <>
      <Sfx name="whoosh" at={0} />

      <Reveal at={0} out={L[4] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading no="TIME" title="Honest Time Estimate [O]" accent={C.violet} />
        <div style={{ position: "absolute", left: 96, top: 195, width: 1728 }}>
          <BuildList
            accent={C.violet}
            items={[
              { at: L[1], icon: "🎥", text: "Video watching: ~133 hours + 2–3x practice hours." },
              { at: L[2], icon: "🧮", text: "Realistic total: ~400 to 534 hours." },
              { at: L[3], icon: "📅", text: "10 h/week = ~9–12 mo · 15 h/week = ~6–8 mo." },
            ]}
          />
        </div>
      </Reveal>

      {/* L4-L7: Fast Job Path */}
      <Reveal at={L[4]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading no="FAST PATH" title="Fast Job Path (My Suggestion [O])" accent={C.violet} />
        <div style={{ position: "absolute", left: 96, top: 195, width: 1728 }}>
          <BuildList
            accent={C.violet}
            items={[
              { at: L[4], icon: "⚡", text: "Do NOT wait for all 161 videos before applying!" },
              { at: L[5], icon: "🧭", text: "Do P0, P1, P2 alongside + P3 (V062–V069, V071–V078)." },
              { at: L[6], icon: "🚀", text: "Add P4, P5, P7, P8, P9 (save P6 DL unless research!)." },
            ]}
          />
          <Reveal at={L[7]} style={{ position: "relative", marginTop: 26 }}>
            <Callout kind="check" w={1728} title="Your Choice">
              Once applying for first roles, you can complete Phase 6 Deep Learning smoothly alongside!
            </Callout>
          </Reveal>
        </div>
      </Reveal>

      <Sfx name="whoosh" at={L[4]} />
      <Sfx name="chime" at={L[6]} />
    </>
  );
};

/* ==================== S18: How to Study Each Lesson (Dunlosky 2013 + Day 1/7/30) ==================== */
export const S18: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[17].lines, dur);

  return (
    <>
      <Sfx name="whoosh" at={0} />
      <StageHeading no="STUDY" title="How to Study Each Video" accent={C.green} right="Dunlosky et al., 2013 [S]" />
      <div style={{ position: "absolute", left: 96, top: 185, width: 1728 }}>
        <BuildList
          accent={C.green}
          items={[
            { at: L[1], icon: "⏸️", text: "Stop at every Try-It card — practice testing beats rereading!" },
            { at: L[2], icon: "⌨️", text: "Retype every program from a blank file (never copy-paste)." },
            { at: L[3], icon: "✏️", text: "Hand-trace lines on paper · Review Day 1, Day 7, Day 30." },
          ]}
        />
        <Reveal at={L[5]} style={{ position: "relative", marginTop: 26 }}>
          <Callout kind="check" w={1728} title="Retention Formula">
            Watch &amp; Pause + Retype Blank + Hand Trace + Spaced Review (Day 1, 7, 30 [O]) = True Mastery!
          </Callout>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[5]} />
    </>
  );
};

/* ==================== S19: What You Need & Honest Costs ==================== */
export const S19: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[18].lines, dur);

  return (
    <>
      <Sfx name="whoosh" at={0} />
      <StageHeading no="COSTS" title="Tools You Need & Honest Costs" accent={C.cyan} />
      <div style={{ position: "absolute", left: 96, top: 205, width: 1728 }}>
        <BuildList
          accent={C.cyan}
          items={[
            { at: L[1], icon: "📓", text: "Just a working computer, internet & paper notebook." },
            { at: L[2], icon: "🐍", text: "Python 3.14.2+ / 3.13 (never 3.14.1) & VS Code are 100% FREE!", tag: "CHECKED 27 NOV 2026" },
            { at: L[3], icon: "☁️", text: "Later APIs & cloud costs explained BEFORE we use them." },
          ]}
        />
      </div>

      <Sfx name="chime" at={L[2]} />
    </>
  );
};

/* ==================== S20: Your First Step Today (Pause Card + L002 Teaser) ==================== */
export const S20: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[19].lines, dur);

  return (
    <>
      <Sfx name="whoosh" at={0} />
      <StageHeading no="FIRST STEP" title="Your Simple Action Today" accent={C.green} />

      <div style={{ position: "absolute", left: 96, top: 185, width: 1728 }}>
        {f < L[3] ? (
          <div style={{ display: "grid", gap: 22 }}>
            <Pop at={L[0]}>
              <Callout kind="check" w={1728} title="Install Nothing Today">
                Do NOT install Python or VS Code yet — just bring a clean paper notebook!
              </Callout>
            </Pop>
            {f >= L[2] && (
              <PauseCard
                at={L[2]}
                prompt="Write your weekly hour goal on Page 1 of your notebook now!"
                hint="10 h/week (~9–12 mo) or 15 h/week (~6–8 mo) — pick what fits your life."
              />
            )}
          </div>
        ) : (
          <Pop at={L[3]}>
            <Card w={1728} h={560} ring={C.green} bg={C.tintOkBg} pad={42}>
              <div style={{ display: "grid", alignContent: "center", height: "100%", gap: 26, textAlign: "center" }}>
                <div>
                  <Pill text="NEXT · VIDEO 1 (V001)" size={28} color={C.green} solid />
                </div>
                <div style={{ fontSize: 56, fontWeight: 900, color: C.ink, lineHeight: 1.15 }}>
                  What Is a Computer Program?
                </div>
                <div style={{ fontSize: 34, fontWeight: 700, color: C.tintOkInk }}>
                  Input, Process, Output, Files &amp; Folders (Zero Rush, One Idea at a Time)
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: C.sub }}>
                  ధన్యవాదాలు! See you slowly in Video 1 (V001)!
                </div>
              </div>
            </Card>
          </Pop>
        )}
      </div>

      <Sfx name="chime" at={L[2]} />
      <Sfx name="chime" at={L[4]} />
    </>
  );
};
