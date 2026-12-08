'use client';

import { useEffect, useMemo, useState } from 'react';
import { tidy } from '@/lib/tidy';

// Three small interactive demos of Kyle's work: a 4-bit ripple-carry
// adder (Verilog practice), breadth-first search and grid-path DP
// (CSES training). Everything is computed live from what you click.

type Tab = 'adder' | 'bfs' | 'grid';

const TABS: { id: Tab; label: string; hint: string }[] = [
  { id: 'adder', label: 'Adder', hint: 'Click any bit of a or b to flip it and watch the carry ripple.' },
  { id: 'bfs', label: 'BFS', hint: 'Click a node to start the search from there.' },
  { id: 'grid', label: 'Grid paths', hint: 'Click a cell to add or remove a wall.' },
];

export default function Demos() {
  const [tab, setTab] = useState<Tab>('adder');
  const hint = TABS.find((t) => t.id === tab)?.hint;
  return (
    <div className="demo">
      <div className="demo-tabs" role="tablist" aria-label="Interactive demos">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={tab === t.id ? 'demo-tab active' : 'demo-tab'}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="demo-stage">
        {tab === 'adder' && <AdderDemo />}
        {tab === 'bfs' && <BfsDemo />}
        {tab === 'grid' && <GridDemo />}
      </div>
      <p className="demo-hint">{hint && tidy(hint)}</p>
    </div>
  );
}

// Keyboard support for clickable SVG groups
function press(fn: () => void) {
  return {
    role: 'button',
    tabIndex: 0,
    onClick: fn,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fn();
      }
    },
  };
}

// Count 0..max once, one step per `ms`, restarting whenever `key` changes.
function useSteps(key: unknown, max: number, ms: number) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    setStep(0);
    const id = setInterval(() => {
      setStep((s) => {
        if (s >= max) {
          clearInterval(id);
          return s;
        }
        return s + 1;
      });
    }, ms);
    return () => clearInterval(id);
  }, [key, max, ms]);
  return step;
}

/* ---------------- 4-bit ripple-carry adder ---------------- */

function AdderDemo() {
  const [a, setA] = useState(7);
  const [b, setB] = useState(1);
  const step = useSteps(`${a}-${b}`, 8, 230);

  const bit = (n: number, k: number) => (n >> k) & 1;
  const c = [0];
  const s: number[] = [];
  for (let k = 0; k < 4; k++) {
    const t = bit(a, k) + bit(b, k) + c[k];
    s.push(t & 1);
    c.push(t >> 1);
  }
  // Longest carry chain for these inputs: a bit that generates a carry
  // (a=b=1), followed by bits that propagate it (a xor b = 1).
  let chain = 0;
  for (let k = 0; k < 4; k++) {
    if (bit(a, k) & bit(b, k)) {
      let len = 1;
      while (k + len < 4 && (bit(a, k + len) ^ bit(b, k + len))) len++;
      chain = Math.max(chain, len);
    }
  }
  const X = (k: number) => 440 - 130 * k;
  const bin = (n: number) => n.toString(2).padStart(4, '0');
  const sum = a + b;

  return (
    <div>
      <svg viewBox="0 0 600 200" className="demo-svg" aria-label={`Adder: ${bin(a)} + ${bin(b)}`}>
        {[0, 1, 2, 3].map((k) => {
          const x = X(k);
          const boxOn = step >= 2 * k + 1;
          return (
            <g key={k}>
              <text x={x + 25} y={16} className="dm-label" textAnchor="middle">a{k}</text>
              <text x={x + 65} y={16} className="dm-label" textAnchor="middle">b{k}</text>
              <g {...press(() => setA(a ^ (1 << k)))} className="dm-bit" aria-label={`Flip a${k}`}>
                <rect x={x + 11} y={22} width={28} height={26} rx={6} className={bit(a, k) ? 'dm-chip one' : 'dm-chip'} />
                <text x={x + 25} y={40} textAnchor="middle" className="dm-chip-text">{bit(a, k)}</text>
              </g>
              <g {...press(() => setB(b ^ (1 << k)))} className="dm-bit" aria-label={`Flip b${k}`}>
                <rect x={x + 51} y={22} width={28} height={26} rx={6} className={bit(b, k) ? 'dm-chip one' : 'dm-chip'} />
                <text x={x + 65} y={40} textAnchor="middle" className="dm-chip-text">{bit(b, k)}</text>
              </g>
              <line x1={x + 25} y1={48} x2={x + 25} y2={70} className="dm-wire" />
              <line x1={x + 65} y1={48} x2={x + 65} y2={70} className="dm-wire" />
              <rect x={x} y={70} width={90} height={56} rx={8} className={boxOn ? 'dm-box on' : 'dm-box'} />
              <text x={x + 45} y={103} textAnchor="middle" className="dm-box-text">FA{k}</text>
              <line x1={x + 45} y1={126} x2={x + 45} y2={150} className={boxOn ? 'dm-wire on' : 'dm-wire'} />
              <rect x={x + 31} y={150} width={28} height={26} rx={6} className={boxOn ? 'dm-out on' : 'dm-out'} />
              <text x={x + 45} y={168} textAnchor="middle" className="dm-chip-text">{boxOn ? s[k] : '·'}</text>
              <text x={x + 45} y={192} textAnchor="middle" className="dm-label">s{k}</text>
            </g>
          );
        })}
        {[1, 2, 3, 4].map((k) => {
          const from = X(k - 1);
          const to = X(k) + 90;
          const on = step >= 2 * k;
          return (
            <g key={`c${k}`}>
              <line x1={from} y1={98} x2={to} y2={98} className={on && c[k] ? 'dm-wire carry' : 'dm-wire'} />
              <text x={(from + to) / 2} y={90} textAnchor="middle" className="dm-small">
                {on ? `c${k}=${c[k]}` : `c${k}`}
              </text>
            </g>
          );
        })}
        <line x1={570} y1={98} x2={530} y2={98} className="dm-wire" />
        <text x={574} y={102} className="dm-small">c0=0</text>
      </svg>
      <p className="demo-result">
        <code>{bin(a)}</code> + <code>{bin(b)}</code> = <code>{c[4]}{bin(sum & 15)}</code>
        <span className="muted">
          {' '}
          ({a} + {b} = {sum}
          {c[4] ? ', carry out of bit 3' : ''})
        </span>
      </p>
      <p className="demo-note">
        <strong>Critical path.</strong> For these inputs the carry travels through{' '}
        <strong>{chain} full adder{chain === 1 ? '' : 's'}</strong>; the worst case is all 4 (try 0111 + 1001). In a
        ripple-carry adder that delay grows linearly with width, which is why a carry-select adder computes the upper
        bits for both carry-in values in parallel and picks one with a{' '}mux.
      </p>
    </div>
  );
}

/* ---------------- Breadth-first search ---------------- */

const NODES: [number, number][] = [
  [50, 120],
  [140, 50],
  [140, 190],
  [240, 30],
  [240, 120],
  [240, 210],
  [340, 75],
  [340, 165],
  [430, 120],
];
const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 6],
  [4, 6],
  [4, 7],
  [5, 7],
  [6, 8],
  [7, 8],
];

function bfs(src: number) {
  const adj: number[][] = NODES.map(() => []);
  EDGES.forEach(([u, v]) => {
    adj[u].push(v);
    adj[v].push(u);
  });
  const dist = NODES.map(() => -1);
  const parent = NODES.map(() => -1);
  dist[src] = 0;
  const queue = [src];
  for (let i = 0; i < queue.length; i++) {
    const u = queue[i];
    for (const v of adj[u].sort((x, y) => x - y)) {
      if (dist[v] === -1) {
        dist[v] = dist[u] + 1;
        parent[v] = u;
        queue.push(v);
      }
    }
  }
  return { dist, parent, order: queue };
}

function BfsDemo() {
  const [src, setSrc] = useState(0);
  const { dist, parent, order } = useMemo(() => bfs(src), [src]);
  const maxD = Math.max(...dist);
  const shown = useSteps(src, maxD, 650);
  const isTree = (u: number, v: number) => parent[v] === u || parent[u] === v;
  const child = (u: number, v: number) => (parent[v] === u ? v : u);
  const visited = order.filter((v) => dist[v] <= shown);

  return (
    <div>
      <svg viewBox="0 0 480 240" className="demo-svg" aria-label="Breadth-first search graph">
        {EDGES.map(([u, v]) => {
          const on = isTree(u, v) && dist[child(u, v)] <= shown;
          return (
            <line
              key={`${u}-${v}`}
              x1={NODES[u][0]}
              y1={NODES[u][1]}
              x2={NODES[v][0]}
              y2={NODES[v][1]}
              className={on ? 'dm-wire tree' : 'dm-wire'}
            />
          );
        })}
        {NODES.map(([x, y], i) => {
          const on = dist[i] <= shown;
          return (
            <g key={i} {...press(() => setSrc(i))} className="dm-node-g" aria-label={`Start BFS from node ${i}`}>
              <circle cx={x} cy={y} r={19} className={i === src ? 'dm-node src' : on ? 'dm-node on' : 'dm-node'} />
              <text x={x} y={y + 5} textAnchor="middle" className={on ? 'dm-node-text on' : 'dm-node-text'}>
                {on ? dist[i] : ''}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="demo-result">
        Layer {shown} of {maxD} · visit order: <code>{visited.join(' → ')}</code>
      </p>
    </div>
  );
}

/* ---------------- Grid paths (dynamic programming) ---------------- */

const ROWS = 5;
const COLS = 7;

function GridDemo() {
  const [walls, setWalls] = useState<Set<number>>(() => new Set([9, 17, 26]));
  const dp = useMemo(() => {
    const t: number[][] = [];
    for (let r = 0; r < ROWS; r++) {
      t.push([]);
      for (let c = 0; c < COLS; c++) {
        if (walls.has(r * COLS + c)) t[r].push(0);
        else if (r === 0 && c === 0) t[r].push(1);
        else t[r].push((r > 0 ? t[r - 1][c] : 0) + (c > 0 ? t[r][c - 1] : 0));
      }
    }
    return t;
  }, [walls]);

  const toggle = (i: number) => {
    if (i === 0 || i === ROWS * COLS - 1) return;
    setWalls((w) => {
      const n = new Set(w);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  };

  const cell = 52;
  const total = dp[ROWS - 1][COLS - 1];

  return (
    <div>
      <svg viewBox={`0 0 ${COLS * cell + 4} ${ROWS * cell + 4}`} className="demo-svg" aria-label="Grid paths table">
        {dp.map((row, r) =>
          row.map((v, c) => {
            const i = r * COLS + c;
            const wall = walls.has(i);
            const end = i === 0 || i === ROWS * COLS - 1;
            return (
              <g key={`${i}-${v}-${wall}`} {...press(() => toggle(i))} className="dm-cell-g" aria-label={`Cell ${r},${c}`}>
                <rect
                  x={c * cell + 2}
                  y={r * cell + 2}
                  width={cell - 4}
                  height={cell - 4}
                  rx={6}
                  className={wall ? 'dm-cell wall' : end ? 'dm-cell end' : v ? 'dm-cell on' : 'dm-cell'}
                />
                {!wall && (
                  <text x={c * cell + cell / 2} y={r * cell + cell / 2 + 6} textAnchor="middle" className="dm-cell-text pop">
                    {v}
                  </text>
                )}
              </g>
            );
          }),
        )}
      </svg>
      <p className="demo-result">
        Paths from top-left to bottom-right, moving only right or down: <code>{total}</code>
      </p>
    </div>
  );
}
