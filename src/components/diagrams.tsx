// Animated SVG diagrams of Kyle's actual work. Pure SVG + CSS:
// animations are paused until the figure scrolls into view (see
// Reveal.tsx), and turned off for people who prefer reduced motion.
import type { CSSProperties, ReactElement } from 'react';
import type { DiagramKey } from '@/data/content';

// ---------- step-sequence helpers ----------
// Element i turns on at its own point in the cycle, every lit element
// stays on until near the end, then everything fades and it loops.
function seqCss(prefix: string, steps: number, start = 4, end = 78, hold = 92) {
  let css = '';
  for (let i = 0; i < steps; i++) {
    const on = start + (i * (end - start)) / steps;
    css += `@keyframes ${prefix}-${i}{0%,${on.toFixed(2)}%{opacity:0}${(on + 2.5).toFixed(2)}%,${hold}%{opacity:1}100%{opacity:0}}`;
  }
  return css;
}

function seq(prefix: string, i: number, dur: number): CSSProperties {
  return { animationName: `${prefix}-${i}`, animationDuration: `${dur}s` };
}

function Keyframes({ css }: { css: string }) {
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}

// ---------- card thumbnails (175 x 140, on colored backgrounds) ----------

function HalfAdderThumb() {
  const and = 'M78 78 h20 a16 16 0 0 1 0 32 h-20 z';
  const xor = 'M80 28 q14 16 0 32 q30 0 40 -16 q-10 -16 -40 -16 z';
  const wires = [
    'M14 36 H84', // A to XOR
    'M44 36 V86 H78', // A to AND
    'M14 102 H78', // B to AND
    'M30 102 V52 H84', // B to XOR
    'M120 44 H160', // S
    'M114 94 H160', // C
  ];
  return (
    <svg viewBox="0 0 175 140" aria-hidden="true">
      {wires.map((d, i) => (
        <path key={i} d={d} className="t-line" />
      ))}
      {wires.map((d, i) => (
        <path key={`f${i}`} d={d} className="t-flow loop" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
      <path d={xor} className="t-shape" />
      <path d="M74 28 q14 16 0 32" className="t-line-strong" />
      <path d={and} className="t-shape" />
      <text x={8} y={30} className="t-text">A</text>
      <text x={8} y={96} className="t-text">B</text>
      <text x={162} y={40} className="t-text">S</text>
      <text x={162} y={90} className="t-text">C</text>
    </svg>
  );
}

const G_NODES: [number, number, number][] = [
  [28, 70, 0],
  [72, 30, 1],
  [72, 110, 1],
  [118, 50, 2],
  [118, 100, 2],
  [152, 74, 3],
];
const G_EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [1, 4],
  [3, 5],
  [4, 5],
];

function GraphThumb() {
  const P = 'gt';
  const D = 5;
  return (
    <svg viewBox="0 0 175 140" aria-hidden="true">
      <Keyframes css={seqCss(P, 4, 6, 70)} />
      {G_EDGES.map(([u, v]) => (
        <line key={`${u}${v}`} x1={G_NODES[u][0]} y1={G_NODES[u][1]} x2={G_NODES[v][0]} y2={G_NODES[v][1]} className="t-line" />
      ))}
      {G_NODES.map(([x, y, d], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={9} className="t-node" />
          <circle cx={x} cy={y} r={9} className="t-node-on seq" style={seq(P, d, D)} />
        </g>
      ))}
    </svg>
  );
}

function CurveThumb() {
  const pts: string[] = [];
  const env: string[] = [];
  const envLow: string[] = [];
  for (let x = 0; x <= 150; x += 2) {
    const e = 46 * Math.exp(-x / 70);
    pts.push(`${(14 + x).toFixed(1)},${(70 - e * Math.sin(x / 8)).toFixed(1)}`);
    env.push(`${(14 + x).toFixed(1)},${(70 - e).toFixed(1)}`);
    envLow.push(`${(14 + x).toFixed(1)},${(70 + e).toFixed(1)}`);
  }
  return (
    <svg viewBox="0 0 175 140" aria-hidden="true">
      {[30, 50, 70, 90, 110].map((y) => (
        <line key={y} x1={14} y1={y} x2={164} y2={y} className="t-grid" />
      ))}
      <line x1={14} y1={70} x2={164} y2={70} className="t-line" />
      <line x1={14} y1={18} x2={14} y2={122} className="t-line" />
      <polyline points={env.join(' ')} className="t-dash" />
      <polyline points={envLow.join(' ')} className="t-dash" />
      <polyline points={pts.join(' ')} pathLength={1} className="t-draw loop" />
    </svg>
  );
}

function DotsThumb() {
  const dots: ReactElement[] = [];
  const cols = 20;
  const rows = 15;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      const x = 12 + c * 8;
      const y = 14 + r * 8;
      dots.push(
        <g key={i}>
          <circle cx={x} cy={y} r={2.3} className="t-dot" />
          <circle cx={x} cy={y} r={2.3} className="t-dot-on loop" style={{ animationDelay: `${(i * 0.011).toFixed(3)}s` }} />
        </g>,
      );
    }
  }
  return (
    <svg viewBox="0 0 175 140" aria-hidden="true">
      {dots}
    </svg>
  );
}

function ChainThumb() {
  const P = 'ch';
  const D = 5;
  const X = (k: number) => 126 - 38 * k;
  return (
    <svg viewBox="0 0 175 140" aria-hidden="true">
      <Keyframes css={seqCss(P, 7)} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <line x1={X(k) + 10} y1={34} x2={X(k) + 10} y2={52} className="t-line" />
          <line x1={X(k) + 20} y1={34} x2={X(k) + 20} y2={52} className="t-line" />
          <line x1={X(k) + 15} y1={88} x2={X(k) + 15} y2={106} className="t-line" />
          <rect x={X(k)} y={52} width={30} height={36} rx={4} className="t-shape" />
          <rect x={X(k)} y={52} width={30} height={36} rx={4} className="t-box-on seq" style={seq(P, 2 * k, D)} />
          <text x={X(k) + 15} y={74} className="t-small" textAnchor="middle">FA</text>
        </g>
      ))}
      {[1, 2, 3].map((k) => (
        <g key={`c${k}`}>
          <line x1={X(k - 1)} y1={70} x2={X(k) + 30} y2={70} className="t-line" />
          <line x1={X(k - 1)} y1={70} x2={X(k) + 30} y2={70} className="t-wire-on seq" style={seq(P, 2 * k - 1, D)} />
        </g>
      ))}
    </svg>
  );
}

function BarsThumb() {
  const data: [string, number][] = [
    ['Graph', 36],
    ['Sort/search', 35],
    ['DP', 22],
    ['Other', 92],
  ];
  return (
    <svg viewBox="0 0 175 140" aria-hidden="true">
      {data.map(([label, v], i) => {
        const y = 14 + i * 31;
        return (
          <g key={label}>
            <text x={12} y={y + 8} className="t-small">{label}</text>
            <rect x={12} y={y + 12} width={150} height={9} rx={2} className="t-track" />
            <rect
              x={12}
              y={y + 12}
              width={(v / 92) * 132}
              height={9}
              rx={2}
              className="t-bar grow"
              style={{ animationDelay: `${0.15 + i * 0.15}s` }}
            />
            <text x={14 + (v / 92) * 132 + 4} y={y + 20} className="t-small">{v}</text>
          </g>
        );
      })}
    </svg>
  );
}

function RoadmapThumb() {
  const xs = [28, 68, 108, 148];
  const ys = [32, 70, 108];
  const pts: [number, number][] = [];
  ys.forEach((y, r) => {
    const row = r % 2 === 0 ? xs : [...xs].reverse();
    row.forEach((x) => pts.push([x, y]));
  });
  const path = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const P = 'rm';
  const D = 8;
  return (
    <svg viewBox="0 0 175 140" aria-hidden="true">
      <Keyframes css={seqCss(P, 12, 4, 80)} />
      <path d={path} className="t-line" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={10} className="t-node" />
          <g className="seq" style={seq(P, i, D)}>
            <circle cx={x} cy={y} r={10} className="t-node-on" />
          </g>
          <text x={x} y={y + 3.5} className="t-month" textAnchor="middle">{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}

const DIAGRAMS: Record<DiagramKey, () => ReactElement> = {
  halfAdder: HalfAdderThumb,
  graph: GraphThumb,
  curve: CurveThumb,
  dots: DotsThumb,
  chain: ChainThumb,
  bars: BarsThumb,
  roadmap: RoadmapThumb,
};

export const THUMB_COLORS: Partial<Record<DiagramKey, string>> = {
  halfAdder: '#283593',
  graph: '#9a1f1a',
  curve: '#1f2430',
  dots: '#0d5c63',
  chain: '#283593',
  bars: '#1f2430',
  roadmap: '#9a1f1a',
};

export default function Diagram({ name }: { name: DiagramKey }) {
  const Component = DIAGRAMS[name];
  return <Component />;
}
