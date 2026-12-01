import React from "react";
import { random } from "remotion";
import { C, MONO } from "./theme";
import { prog, easeOut } from "./ui";

type T = { t: number };
const svgBase = { width: "100%", height: "100%" } as const;

/* ============================== Neural network ============================== */
export const NeuralNet: React.FC<{ w: number; h: number; layers: number[]; t: number; dir?: 1 | -1; color?: string; r?: number }> = ({ w, h, layers, t, dir = 1, color = C.blue, r = 16 }) => {
  const L = layers.length;
  const xs = layers.map((_, i) => 40 + (i * (w - 80)) / (L - 1));
  const pos = layers.map((n, i) => Array.from({ length: n }, (_, j) => ({ x: xs[i], y: h / 2 + (j - (n - 1) / 2) * Math.min(96, (h - 80) / n) })));
  const cyc = (t / 38) % (L + 1);
  const cur = dir === 1 ? cyc : L - 1 - cyc;
  const edges: React.ReactElement[] = [];
  let k = 0;
  for (let i = 0; i < L - 1; i++)
    for (const a of pos[i])
      for (const b of pos[i + 1]) {
        const g = Math.max(0, 1 - Math.abs(cur - (i + 0.5)) * 1.7);
        edges.push(<line key={k++} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={1.2 + g * 3} opacity={0.18 + g * 0.6} />);
      }
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      {edges}
      {pos.map((layer, i) =>
        layer.map((p, j) => {
          const g = Math.max(0, 1 - Math.abs(cur - i));
          return <circle key={`${i}-${j}`} cx={p.x} cy={p.y} r={r + g * 5} fill={g > 0.2 ? color : "#fff"} stroke={color} strokeWidth={3} opacity={0.95} />;
        })
      )}
    </svg>
  );
};

/* ================================ Intro clips ================================ */
export const ClipRobot: React.FC<T> = ({ t }) => {
  const blink = t % 70 > 64 ? 3 : 22;
  return (
    <svg viewBox="0 0 800 460" {...svgBase}>
      <rect width={800} height={460} fill="#EAF4FF" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${60 + i * 80} H${200 + i * 60} V${100 + i * 70} H${420 + i * 40}`} stroke={C.line} strokeWidth={3} fill="none" strokeDasharray="14 12" strokeDashoffset={-t * 2} />)}
      <g transform={`translate(400 ${240 + Math.sin(t / 12) * 8})`}>
        <line x1={0} y1={-135} x2={0} y2={-175} stroke={C.blue} strokeWidth={8} />
        <circle cx={0} cy={-185} r={14 + Math.sin(t / 6) * 3} fill={C.cyan} />
        <rect x={-130} y={-130} width={260} height={190} rx={52} fill="#fff" stroke={C.blue} strokeWidth={7} />
        <ellipse cx={-55} cy={-45} rx={24} ry={blink} fill={C.cyan} />
        <ellipse cx={55} cy={-45} rx={24} ry={blink} fill={C.cyan} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-60 + i * 26} y={10 - Math.abs(Math.sin(t / 5 + i)) * 12} width={14} height={8 + Math.abs(Math.sin(t / 5 + i)) * 24} rx={5} fill={C.blue} />)}
        <rect x={-80} y={70} width={160} height={90} rx={30} fill="#fff" stroke={C.blue} strokeWidth={7} />
        <circle cx={0} cy={115} r={14} fill={C.cyan} opacity={0.5 + 0.5 * Math.sin(t / 8)} />
      </g>
    </svg>
  );
};

export const ClipChat: React.FC<T> = ({ t }) => {
  const typing = t < 36;
  const lines = [300, 360, 220];
  return (
    <svg viewBox="0 0 800 460" {...svgBase}>
      <rect width={800} height={460} fill="#F3F8FF" />
      <rect x={90} y={40} width={620} height={380} rx={26} fill="#fff" stroke={C.line} strokeWidth={3} />
      <circle cx={130} cy={78} r={9} fill={C.rose} /><circle cx={160} cy={78} r={9} fill={C.amber} /><circle cx={190} cy={78} r={9} fill={C.green} />
      <g opacity={prog(t, 2, 12)}><rect x={400} y={115} width={270} height={56} rx={24} fill={C.blue} /><rect x={430} y={136} width={190} height={12} rx={6} fill="#fff" /></g>
      <g opacity={prog(t, 14, 24)}>
        <rect x={130} y={195} width={470} height={190} rx={24} fill={C.sky} />
        {typing ? [0, 1, 2].map((i) => <circle key={i} cx={175 + i * 34} cy={240} r={9} fill={C.blue} opacity={0.35 + 0.65 * Math.abs(Math.sin(t / 5 + i))} />) : lines.map((w, i) => <rect key={i} x={160} y={222 + i * 44} width={w * easeOut(prog(t, 38 + i * 10, 52 + i * 10))} height={14} rx={7} fill={C.cyan} />)}
      </g>
    </svg>
  );
};

export const ClipCar: React.FC<T> = ({ t }) => (
  <svg viewBox="0 0 800 460" {...svgBase}>
    <rect width={800} height={460} fill="#DCEBFF" />
    <polygon points="0,460 800,460 560,150 240,150" fill="#8FA9CC" />
    {[0, 1, 2, 3].map((i) => { const p = ((i * 0.25 + t / 40) % 1); const y = 150 + p * 310; return <rect key={i} x={392 - p * 14} y={y} width={16 + p * 28} height={20 + p * 60} fill="#fff" opacity={0.9} />; })}
    {[0, 1, 2].map((i) => <circle key={i} cx={400} cy={380} r={((t + i * 14) % 42) * 7} fill="none" stroke={C.cyan} strokeWidth={4} opacity={1 - ((t + i * 14) % 42) / 42} />)}
    <rect x={345} y={330} width={110} height={70} rx={22} fill={C.blue} /><rect x={365} y={340} width={70} height={26} rx={10} fill="#BFE3FF" />
    <g opacity={prog(t, 20, 30)}><rect x={430} y={190} width={70} height={52} fill="none" stroke={C.green} strokeWidth={5} /><text x={430} y={182} fontSize={22} fontWeight={700} fill={C.green} fontFamily={MONO}>car 0.97</text></g>
  </svg>
);

export const ClipImage: React.FC<T> = ({ t }) => {
  const rv = easeOut(prog(t, 8, 70));
  return (
    <svg viewBox="0 0 800 460" {...svgBase}>
      <defs><clipPath id="rv"><rect x={80} y={80} width={640 * rv} height={340} /></clipPath><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC4FF" /><stop offset="1" stopColor="#FFE3B0" /></linearGradient></defs>
      <rect width={800} height={460} fill="#F3F8FF" />
      <rect x={80} y={22} width={640} height={42} rx={21} fill="#fff" stroke={C.line} strokeWidth={2} />
      <text x={104} y={50} fontSize={22} fill={C.sub} fontFamily={MONO}>{"a futuristic city at sunrise".slice(0, Math.floor(t / 2))}</text>
      <rect x={80} y={80} width={640} height={340} rx={20} fill="#fff" stroke={C.line} strokeWidth={3} />
      <g clipPath="url(#rv)">
        <rect x={80} y={80} width={640} height={340} fill="url(#sky)" />
        <circle cx={540} cy={250} r={64} fill="#FFB24D" />
        {[[100, 0.5], [190, 0.8], [270, 0.6], [350, 1], [450, 0.7], [560, 0.9], [650, 0.55]].map(([x, h], i) => <rect key={i} x={x} y={420 - 230 * (h as number)} width={70} height={230 * (h as number)} fill={i % 2 ? "#4A7BD6" : "#2F5FC0"} />)}
      </g>
      {rv > 0.1 && rv < 1 && <rect x={80 + 640 * rv - 5} y={80} width={10} height={340} fill={C.cyan} opacity={0.7} />}
    </svg>
  );
};

export const ClipSystems: React.FC<T> = ({ t }) => {
  const nodes = Array.from({ length: 12 }, (_, i) => ({ x: 400 + Math.cos((i / 12) * 6.283) * 250, y: 230 + Math.sin((i / 12) * 6.283) * 150 }));
  return (
    <svg viewBox="0 0 800 460" {...svgBase}>
      <rect width={800} height={460} fill="#F3F8FF" />
      {nodes.map((n, i) => <line key={i} x1={400} y1={230} x2={n.x} y2={n.y} stroke={C.line} strokeWidth={3} />)}
      {nodes.map((n, i) => { const a = Math.max(0, Math.sin(t / 8 - i * 0.7)); return <circle key={i} cx={n.x} cy={n.y} r={14 + a * 8} fill={a > 0.3 ? C.cyan : "#fff"} stroke={C.blue} strokeWidth={4} />; })}
      <circle cx={400} cy={230} r={46 + Math.sin(t / 7) * 5} fill={C.blue} /><text x={400} y={242} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff">AI</text>
    </svg>
  );
};

/* ================================== Math ================================== */
export const MatrixViz: React.FC<T> = ({ t }) => {
  const A = [[2, 0, 1], [1, 3, 2], [0, 1, 4]], v = [1, 2, 3];
  const row = Math.floor(t / 26) % 3;
  const cell = (x: number, y: number, s: string, hl: boolean, key: string) => (
    <g key={key}><rect x={x} y={y} width={44} height={44} rx={9} fill={hl ? C.blue : "#fff"} stroke={C.blue} strokeWidth={2} /><text x={x + 22} y={y + 31} textAnchor="middle" fontSize={24} fontWeight={700} fill={hl ? "#fff" : C.ink}>{s}</text></g>
  );
  return (
    <svg viewBox="0 0 330 200" {...svgBase}>
      {A.flatMap((r, i) => r.map((n, j) => cell(10 + j * 50, 30 + i * 50, `${n}`, i === row, `a${i}${j}`)))}
      <text x={170} y={105} fontSize={34} fontWeight={800} fill={C.sub}>×</text>
      {v.map((n, i) => cell(190, 30 + i * 50, `${n}`, i === row, `v${i}`))}
      <text x={246} y={105} fontSize={34} fontWeight={800} fill={C.sub}>=</text>
      {A.map((r, i) => cell(272, 30 + i * 50, `${r.reduce((s, x, k) => s + x * v[k], 0)}`, i === row, `o${i}`)).map((e, i) => (i <= row ? e : null))}
    </svg>
  );
};

export const CalcViz: React.FC<T> = ({ t }) => {
  const px = -2 + 4 * (((t % 150) / 150));
  const X = (x: number) => 165 + x * 44, Y = (y: number) => 170 - y * 28;
  const pts = Array.from({ length: 41 }, (_, i) => { const x = -3 + i * 0.15; return `${X(x)},${Y(x * x * 0.5)}`; }).join(" ");
  const s = px, y0 = px * px * 0.5;
  return (
    <svg viewBox="0 0 330 200" {...svgBase}>
      <line x1={10} y1={170} x2={320} y2={170} stroke={C.line} strokeWidth={2} /><line x1={165} y1={10} x2={165} y2={180} stroke={C.line} strokeWidth={2} />
      <polyline points={pts} fill="none" stroke={C.blue} strokeWidth={5} strokeLinecap="round" />
      <line x1={X(px - 1.1)} y1={Y(y0 - s * 1.1)} x2={X(px + 1.1)} y2={Y(y0 + s * 1.1)} stroke={C.rose} strokeWidth={4} />
      <circle cx={X(px)} cy={Y(y0)} r={9} fill={C.cyan} stroke="#fff" strokeWidth={3} />
      <text x={20} y={30} fontSize={22} fontWeight={700} fill={C.sub} fontFamily={MONO}>dy/dx</text>
    </svg>
  );
};

export const ProbViz: React.FC<T> = ({ t }) => {
  const pts = (lo: number, hi: number) => Array.from({ length: 61 }, (_, i) => { const x = lo + ((hi - lo) * i) / 60; return [165 + x * 52, 165 - Math.exp(-x * x / 2) * 120]; });
  const all = pts(-3, 3).map((p) => p.join(",")).join(" ");
  const g = prog(t, 10, 70) * 1.2;
  const area = pts(-g, g);
  return (
    <svg viewBox="0 0 330 200" {...svgBase}>
      <line x1={10} y1={165} x2={320} y2={165} stroke={C.line} strokeWidth={2} />
      <polygon points={`${165 - g * 52},165 ${area.map((p) => p.join(",")).join(" ")} ${165 + g * 52},165`} fill={C.cyan} opacity={0.35} />
      <polyline points={all} fill="none" stroke={C.blue} strokeWidth={5} />
      <line x1={165} y1={30} x2={165} y2={165} stroke={C.rose} strokeWidth={3} strokeDasharray="8 7" />
      <text x={172} y={34} fontSize={22} fontWeight={800} fill={C.rose}>μ</text>
      <text x={230} y={150} fontSize={22} fontWeight={800} fill={C.sub}>σ</text>
    </svg>
  );
};

export const GDViz: React.FC<T> = ({ t }) => {
  const X = (x: number) => 165 + x * 52, Y = (y: number) => 170 - y * 34;
  const pts = Array.from({ length: 41 }, (_, i) => { const x = -3 + i * 0.15; return `${X(x)},${Y(x * x * 0.55)}`; }).join(" ");
  const xs: number[] = [-2.8]; for (let i = 0; i < 9; i++) xs.push(xs[i] * 0.68);
  const k = Math.min(8, Math.floor(t / 16)), fr = Math.min(1, (t - k * 16) / 14);
  const x = xs[k] + (xs[Math.min(9, k + 1)] - xs[k]) * easeOut(fr);
  return (
    <svg viewBox="0 0 330 200" {...svgBase}>
      <polyline points={pts} fill="none" stroke={C.blue} strokeWidth={5} />
      {xs.slice(0, k + 1).map((v, i) => <circle key={i} cx={X(v)} cy={Y(v * v * 0.55)} r={5} fill={C.cyan} opacity={0.5} />)}
      <circle cx={X(x)} cy={Y(x * x * 0.55)} r={12} fill={C.rose} stroke="#fff" strokeWidth={3} />
      <text x={150} y={195} fontSize={20} fontWeight={700} fill={C.sub} fontFamily={MONO}>min loss</text>
    </svg>
  );
};

/* ============================ Machine learning ============================ */
const pts = (n: number, cx: number, cy: number, s: number, seed: string) => Array.from({ length: n }, (_, i) => ({ x: cx + (random(`${seed}x${i}`) - 0.5) * s * 2, y: cy + (random(`${seed}y${i}`) - 0.5) * s * 1.6 }));
export const SupViz: React.FC<T> = ({ t }) => {
  const A = pts(14, 150, 190, 85, "a"), B = pts(14, 350, 100, 85, "b");
  const p = easeOut(prog(t, 24, 70));
  return (
    <svg viewBox="0 0 500 290" {...svgBase}>
      {A.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={9} fill={C.cyan} opacity={prog(t, i, i + 8)} />)}
      {B.map((q, i) => <rect key={i} x={q.x - 8} y={q.y - 8} width={16} height={16} rx={3} fill={C.violet} opacity={prog(t, i, i + 8)} />)}
      <line x1={70} y1={90} x2={70 + 360 * p} y2={90 + 100 * p} stroke={C.rose} strokeWidth={5} strokeDasharray="12 8" />
    </svg>
  );
};
export const UnsupViz: React.FC<T> = ({ t }) => {
  const cl = [[130, 90, C.cyan], [370, 90, C.violet], [250, 215, C.amber]] as const;
  const all = cl.flatMap((c, ci) => pts(10, c[0], c[1], 55, `u${ci}`).map((p) => ({ ...p, c: c[2], ci })));
  const col = prog(t, 36, 56), mv = easeOut(prog(t, 40, 90));
  return (
    <svg viewBox="0 0 500 290" {...svgBase}>
      {all.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={9} fill={col > 0.5 ? q.c : "#9DB4D6"} opacity={0.9} />)}
      {cl.map((c, i) => <g key={i} transform={`translate(${250 + (c[0] - 250) * mv} ${150 + (c[1] - 150) * mv})`}><line x1={-14} y1={0} x2={14} y2={0} stroke={C.ink} strokeWidth={5} /><line x1={0} y1={-14} x2={0} y2={14} stroke={C.ink} strokeWidth={5} /></g>)}
    </svg>
  );
};
export const RLViz: React.FC<T> = ({ t }) => {
  const path: [number, number][] = [[0, 3], [1, 3], [1, 2], [2, 2], [3, 2], [3, 1], [4, 1], [5, 0]];
  const k = Math.min(path.length - 1, Math.floor(t / 14));
  const cell = 66;
  return (
    <svg viewBox="0 0 500 290" {...svgBase}>
      {Array.from({ length: 24 }, (_, i) => <rect key={i} x={20 + (i % 6) * cell} y={10 + Math.floor(i / 6) * cell} width={cell - 6} height={cell - 6} rx={12} fill="#fff" stroke={C.line} strokeWidth={2} />)}
      <rect x={20 + 3 * cell} y={10 + 3 * cell} width={cell - 6} height={cell - 6} rx={12} fill={C.rose} opacity={0.25} /><text x={20 + 3 * cell + 33} y={10 + 3 * cell + 44} textAnchor="middle" fontSize={26} fontWeight={800} fill={C.rose}>−1</text>
      <text x={20 + 5 * cell + 33} y={10 + 44} textAnchor="middle" fontSize={44}>⭐</text>
      <circle cx={20 + path[k][0] * cell + 33} cy={10 + path[k][1] * cell + 33} r={22} fill={C.blue} stroke="#fff" strokeWidth={4} />
      {k === path.length - 1 && <text x={410} y={80} fontSize={34} fontWeight={800} fill={C.green}>+1</text>}
    </svg>
  );
};

/* ============================== Deep learning ============================== */
export const CNNViz: React.FC<T> = ({ t }) => {
  const g = 9, cs = 44;
  const val = (i: number, j: number) => ((i > 1 && i < 7 && (j === 2 || j === 6)) || (i === 2 && j > 1 && j < 7) ? 1 : 0);
  const step = Math.floor(t / 7) % 49, kr = Math.floor(step / 7), kc = step % 7;
  return (
    <svg viewBox="0 0 1000 520" {...svgBase}>
      {Array.from({ length: g * g }, (_, n) => { const i = Math.floor(n / g), j = n % g; return <rect key={n} x={40 + j * cs} y={70 + i * cs} width={cs - 3} height={cs - 3} rx={5} fill={val(i, j) ? C.blue : "#fff"} stroke={C.line} strokeWidth={2} />; })}
      <rect x={40 + kc * cs - 3} y={70 + kr * cs - 3} width={cs * 3 + 3} height={cs * 3 + 3} rx={8} fill="none" stroke={C.rose} strokeWidth={6} />
      <text x={40} y={50} fontSize={28} fontWeight={800} fill={C.sub}>Image</text>
      <text x={470} y={50} fontSize={28} fontWeight={800} fill={C.sub}>Feature map</text>
      {Array.from({ length: 49 }, (_, n) => { const i = Math.floor(n / 7), j = n % 7; const seen = n <= step ? 1 : 0; return <rect key={n} x={470 + j * 58} y={70 + i * 58} width={52} height={52} rx={7} fill={C.cyan} opacity={seen ? 0.2 + 0.7 * val(i + 1, j + 1) : 0.06} stroke={C.line} strokeWidth={2} />; })}
    </svg>
  );
};
export const RNNViz: React.FC<T> = ({ t }) => {
  const cur = (t / 22) % 6;
  return (
    <svg viewBox="0 0 1000 520" {...svgBase}>
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 40 + i * 190, on = Math.abs(cur - i) < 0.8;
        return (
          <g key={i}>
            <rect x={x} y={190} width={140} height={140} rx={28} fill={on ? C.blue : "#fff"} stroke={C.blue} strokeWidth={5} />
            <text x={x + 70} y={272} textAnchor="middle" fontSize={34} fontWeight={800} fill={on ? "#fff" : C.blue}>h{i + 1}</text>
            <line x1={x + 70} y1={420} x2={x + 70} y2={340} stroke={C.cyan} strokeWidth={5} /><text x={x + 70} y={460} textAnchor="middle" fontSize={28} fontWeight={700} fill={C.sub}>x{i + 1}</text>
            <line x1={x + 70} y1={180} x2={x + 70} y2={100} stroke={C.violet} strokeWidth={5} /><text x={x + 70} y={80} textAnchor="middle" fontSize={28} fontWeight={700} fill={C.sub}>y{i + 1}</text>
            {i < 4 && <line x1={x + 142} y1={260} x2={x + 186} y2={260} stroke={on ? C.rose : C.line} strokeWidth={7} />}
          </g>
        );
      })}
    </svg>
  );
};
export const TransViz: React.FC<T> = ({ t }) => {
  const toks = ["Deep", "learning", "is", "very", "powerful"];
  const links: [number, number, number][] = [[0, 1, 1], [1, 4, 0.7], [3, 4, 0.9], [2, 3, 0.5], [0, 4, 0.4], [1, 3, 0.35]];
  return (
    <svg viewBox="0 0 1000 520" {...svgBase}>
      {links.map(([a, b, w], i) => { const xa = 110 + a * 190, xb = 110 + b * 190; return <path key={i} d={`M${xa} 300 Q${(xa + xb) / 2} ${300 - 60 - Math.abs(b - a) * 55} ${xb} 300`} fill="none" stroke={C.cyan} strokeWidth={3 + w * 9} opacity={prog(t, 6 + i * 8, 22 + i * 8) * (0.35 + 0.6 * w)} strokeLinecap="round" />; })}
      {toks.map((s, i) => <g key={i}><rect x={30 + i * 190} y={300} width={160} height={90} rx={22} fill="#fff" stroke={C.blue} strokeWidth={5} /><text x={110 + i * 190} y={357} textAnchor="middle" fontSize={32} fontWeight={800} fill={C.ink}>{s}</text></g>)}
      <text x={500} y={470} textAnchor="middle" fontSize={30} fontWeight={800} fill={C.sub}>Self-Attention</text>
    </svg>
  );
};
export const DigitViz: React.FC<T> = ({ t }) => {
  const seven = ["1111110", "0000010", "0000100", "0001000", "0010000", "0010000", "0010000"];
  return (
    <svg viewBox="0 0 400 260" {...svgBase}>
      {seven.flatMap((r, i) => r.split("").map((c, j) => <rect key={`${i}${j}`} x={10 + j * 30} y={10 + i * 30} width={27} height={27} rx={4} fill={c === "1" ? C.ink : "#fff"} stroke={C.line} strokeWidth={1.5} />))}
      {[0, 1, 2, 3, 4].map((d) => { const p = d === 2 ? 0.92 : 0.12 + 0.1 * d; return <g key={d}><rect x={250} y={12 + d * 46} width={130 * p * easeOut(prog(t, 10, 40))} height={30} rx={8} fill={d === 2 ? C.green : C.line} /><text x={232} y={34 + d * 46} fontSize={22} fontWeight={800} fill={C.sub} textAnchor="end">{[1, 3, 7, 4, 9][d]}</text></g>; })}
    </svg>
  );
};

/* ========================== Specialization minis ========================== */
export const NLPMini: React.FC<T> = ({ t }) => (
  <svg viewBox="0 0 500 140" {...svgBase}>
    <rect x={30} y={34} width={190} height={62} rx={28} fill={C.blue} /><text x={125} y={75} textAnchor="middle" fontSize={28} fontWeight={800} fill="#fff">{"Hello!".slice(0, Math.floor(t / 2))}</text>
    <path d="M235 65 H275" stroke={C.cyan} strokeWidth={6} /><polygon points="290,65 272,52 272,78" fill={C.cyan} />
    <g opacity={prog(t, 30, 45)}><rect x={305} y={34} width={170} height={62} rx={28} fill={C.cyan} /><text x={390} y={75} textAnchor="middle" fontSize={28} fontWeight={800} fill="#fff">నమస్తే!</text></g>
  </svg>
);
export const CVMini: React.FC<T> = ({ t }) => {
  const sx = 60 + ((t * 5) % 380);
  return (
    <svg viewBox="0 0 500 140" {...svgBase}>
      <rect x={30} y={22} width={440} height={104} rx={14} fill="#F3F8FF" stroke={C.line} strokeWidth={2} />
      <circle cx={120} cy={74} r={26} fill={C.amber} /><rect x={230} y={52} width={80} height={52} rx={8} fill={C.blue} /><polygon points="370,104 410,48 450,104" fill={C.violet} />
      <rect x={85} y={38} width={70} height={72} fill="none" stroke={C.green} strokeWidth={4} opacity={prog(t, 20, 30)} /><text x={85} y={32} fontSize={16} fontWeight={800} fill={C.green} opacity={prog(t, 20, 30)}>face 0.98</text>
      <rect x={sx - 2} y={22} width={4} height={104} fill={C.cyan} opacity={0.8} />
    </svg>
  );
};
export const SpeechMini: React.FC<T> = ({ t }) => (
  <svg viewBox="0 0 500 140" {...svgBase}>
    {Array.from({ length: 36 }, (_, i) => { const h = 12 + Math.abs(Math.sin(t / 4 + i * 0.55)) * 70 * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.3))); return <rect key={i} x={24 + i * 13} y={70 - h / 2} width={8} height={h} rx={4} fill={i % 2 ? C.blue : C.cyan} />; })}
  </svg>
);
export const RoboMini: React.FC<T> = ({ t }) => {
  const a = Math.sin(t / 14) * 35 - 40, b = Math.sin(t / 10) * 45 + 30;
  return (
    <svg viewBox="0 0 500 140" {...svgBase}>
      <rect x={190} y={108} width={120} height={22} rx={8} fill={C.ink} />
      <g transform={`translate(250 108) rotate(${a})`}><rect x={-10} y={-80} width={20} height={80} rx={10} fill={C.blue} /><g transform={`translate(0 -80) rotate(${b})`}><rect x={-8} y={-70} width={16} height={70} rx={8} fill={C.cyan} /><rect x={-20} y={-84} width={40} height={18} rx={6} fill={C.rose} /></g></g>
    </svg>
  );
};
export const RLMini: React.FC<T> = ({ t }) => {
  const k = Math.min(4, Math.floor(t / 16));
  return (
    <svg viewBox="0 0 500 140" {...svgBase}>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={30 + i * 90} y={40} width={76} height={76} rx={14} fill="#fff" stroke={C.line} strokeWidth={3} />)}
      <text x={30 + 4 * 90 + 38} y={95} textAnchor="middle" fontSize={44}>⭐</text>
      <circle cx={68 + k * 90} cy={78} r={22} fill={C.blue} stroke="#fff" strokeWidth={4} />
      {k === 4 && <text x={400} y={34} fontSize={28} fontWeight={800} fill={C.green}>+1 reward</text>}
    </svg>
  );
};
export const RecMini: React.FC<T> = ({ t }) => (
  <svg viewBox="0 0 500 140" {...svgBase}>
    {[0, 1, 2].map((i) => { const on = Math.floor(t / 26) % 3 === i; return (<g key={i} transform={`translate(${40 + i * 150} ${on ? 6 : 16})`}><rect width={120} height={110} rx={16} fill={["#CFE3FF", "#D5F5F0", "#E6DEFF"][i]} stroke={on ? C.blue : C.line} strokeWidth={on ? 5 : 2} /><text x={60} y={68} textAnchor="middle" fontSize={40}>{["🎬", "🎵", "🛍️"][i]}</text>{on && <text x={96} y={26} fontSize={30} fill={C.rose}>♥</text>}</g>); })}
  </svg>
);

/* ============================ Course video 1 extras ============================ */
export const ClipLaptop: React.FC<T> = ({ t }) => (
  <svg viewBox="0 0 800 460" {...svgBase}>
    <rect width={800} height={460} fill="#EAF4FF" />
    <rect x={170} y={44} width={460} height={290} rx={22} fill="#0F2A5C" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={205 + (i % 3 === 1 ? 34 : 0)} y={80 + i * 30} width={[260, 200, 300, 160, 240, 280, 140, 220][i] * easeOut(prog(t, i * 7, i * 7 + 18))} height={14} rx={7} fill={[C.cyan, "#9CC1FF", C.amber, C.green][i % 4]} />)}
    {t % 30 < 18 && <rect x={205} y={80 + (Math.min(7, Math.floor(t / 7))) * 30} width={10} height={14} fill="#fff" />}
    <rect x={110} y={334} width={580} height={28} rx={14} fill="#B7D0F5" /><rect x={330} y={334} width={140} height={10} rx={5} fill="#8FB0E0" />
  </svg>
);
export const ClipData: React.FC<T> = ({ t }) => (
  <svg viewBox="0 0 800 460" {...svgBase}>
    <rect width={800} height={460} fill="#F3F8FF" />
    <rect x={330} y={50} width={400} height={270} rx={20} fill="#fff" stroke={C.line} strokeWidth={4} />
    {[90, 150, 110, 200, 170].map((h, i) => <rect key={i} x={365 + i * 66} y={290 - h * easeOut(prog(t, 4 + i * 6, 30 + i * 6))} width={44} height={h * easeOut(prog(t, 4 + i * 6, 30 + i * 6))} rx={8} fill={i % 2 ? C.cyan : C.blue} />)}
    <polyline points="365,230 430,190 500,205 560,130 690,90" fill="none" stroke={C.rose} strokeWidth={5} strokeLinecap="round" strokeDasharray={500} strokeDashoffset={500 - 500 * easeOut(prog(t, 20, 70))} />
    <circle cx={190} cy={170} r={44} fill="#FFD8B0" /><rect x={130} y={218} width={120} height={150} rx={50} fill={C.blue} />
    <rect x={80} y={366} width={640} height={26} rx={13} fill="#B7D0F5" />
  </svg>
);
export const FaceScan: React.FC<T> = ({ t }) => {
  const sy = 70 + ((t * 4) % 250), ok = t > 60;
  return (
    <svg viewBox="0 0 800 460" {...svgBase}>
      <rect width={800} height={460} fill="#EAF4FF" />
      <rect x={290} y={20} width={220} height={420} rx={36} fill="#fff" stroke={C.blue} strokeWidth={6} />
      <circle cx={400} cy={200} r={78} fill="#FFD8B0" /><circle cx={372} cy={188} r={9} fill={C.ink} /><circle cx={428} cy={188} r={9} fill={C.ink} /><path d="M370 226 Q400 252 430 226" stroke={C.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
      {[[318, 108], [482, 108], [318, 292], [482, 292]].map(([x, y], i) => <path key={i} d={`M${x} ${y + (i > 1 ? -22 : 22)} V${y} H${x + (i % 2 ? -22 : 22)}`} stroke={ok ? C.green : C.cyan} strokeWidth={6} fill="none" />)}
      {!ok && <rect x={310} y={sy} width={180} height={5} fill={C.cyan} opacity={0.8} />}
      <text x={400} y={390} textAnchor="middle" fontSize={34} fontWeight={800} fill={ok ? C.green : C.sub}>{ok ? "🔓 Unlocked" : "Scanning…"}</text>
    </svg>
  );
};
