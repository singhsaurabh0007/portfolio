import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play, RotateCcw, Construction, Zap, Route } from 'lucide-react';

interface GridCell {
  r: number;
  c: number;
  id: number;
}

const ROWS = 9;
const COLS = 16;
const START = { r: 4, c: 1 };
const END = { r: 4, c: 14 };

const INITIAL_BLOCKED = new Set<string>([
  '2,6',
  '3,6',
  '4,6',
  '5,6',
  '6,6',
  '1,10',
  '2,10',
  '3,10',
  '6,10',
  '7,10',
]);

const CONGESTED_CELLS = new Set<string>(['1,6', '7,6', '4,10', '5,10']);

const keyOf = (r: number, c: number) => `${r},${c}`;
const idOf = (r: number, c: number) => r * COLS + c;

interface RunResult {
  exploredOrder: GridCell[];
  path: GridCell[];
  cost: number;
  elapsedMs: number;
}

function runSearch(mode: 'dijkstra' | 'astar', blocked: Set<string>, congested: Set<string>): RunResult {
  const t0 = performance.now();
  const total = ROWS * COLS;
  const gScore = new Float64Array(total).fill(Infinity);
  const fScore = new Float64Array(total).fill(Infinity);
  const parent = new Int32Array(total).fill(-1);
  const visited = new Uint8Array(total);
  const exploredOrder: GridCell[] = [];

  const startId = idOf(START.r, START.c);
  const endId = idOf(END.r, END.c);
  gScore[startId] = 0;

  const heuristic = (r: number, c: number) =>
    mode === 'astar' ? Math.hypot(r - END.r, c - END.c) : 0;

  fScore[startId] = heuristic(START.r, START.c);
  const open: number[] = [startId];

  const dirs = [
    [-1, 0, 1],
    [1, 0, 1],
    [0, -1, 1],
    [0, 1, 1],
    [-1, -1, 1.414],
    [-1, 1, 1.414],
    [1, -1, 1.414],
    [1, 1, 1.414],
  ];

  while (open.length > 0) {
    let bestIdx = 0;
    for (let i = 1; i < open.length; i++) {
      if (fScore[open[i]] < fScore[open[bestIdx]]) bestIdx = i;
    }
    const u = open.splice(bestIdx, 1)[0];
    if (visited[u]) continue;
    visited[u] = 1;

    const ur = Math.floor(u / COLS);
    const uc = u % COLS;
    exploredOrder.push({ r: ur, c: uc, id: u });

    if (u === endId) break;

    for (const [dr, dc, baseCost] of dirs) {
      const nr = ur + dr;
      const nc = uc + dc;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      if (blocked.has(keyOf(nr, nc))) continue;
      const v = idOf(nr, nc);
      if (visited[v]) continue;

      const traffic = congested.has(keyOf(nr, nc)) ? 3.2 : 1;
      const tentative = gScore[u] + baseCost * traffic;
      if (tentative < gScore[v]) {
        parent[v] = u;
        gScore[v] = tentative;
        fScore[v] = tentative + heuristic(nr, nc);
        open.push(v);
      }
    }
  }

  const path: GridCell[] = [];
  if (visited[endId]) {
    let cur = endId;
    while (cur !== -1) {
      path.push({ r: Math.floor(cur / COLS), c: cur % COLS, id: cur });
      cur = parent[cur];
    }
    path.reverse();
  }

  return {
    exploredOrder,
    path,
    cost: visited[endId] ? gScore[endId] : Infinity,
    elapsedMs: performance.now() - t0,
  };
}

export function ResQRouteLab({ compact = false }: { compact?: boolean }) {
  const [blocked, setBlocked] = useState<Set<string>>(() => new Set(INITIAL_BLOCKED));
  const [congested, setCongested] = useState<Set<string>>(() => new Set(CONGESTED_CELLS));
  const [editMode, setEditMode] = useState<'block' | 'traffic'>('block');
  const [activeAlgo, setActiveAlgo] = useState<'compare' | 'dijkstra' | 'astar'>('compare');
  const [animStep, setAnimStep] = useState<number>(Infinity);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<number | null>(null);

  const results = useMemo(() => {
    const dijkstra = runSearch('dijkstra', blocked, congested);
    const astar = runSearch('astar', blocked, congested);
    return { dijkstra, astar };
  }, [blocked, congested]);

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRunning(false);
  }, []);

  useEffect(() => () => stopTimer(), [stopTimer]);

  const triggerRun = useCallback(() => {
    stopTimer();
    const maxLen = Math.max(results.dijkstra.exploredOrder.length, results.astar.exploredOrder.length);
    setAnimStep(0);
    setRunning(true);
    timerRef.current = window.setInterval(() => {
      setAnimStep((prev) => {
        if (prev + 3 >= maxLen) {
          stopTimer();
          return Infinity;
        }
        return prev + 3;
      });
    }, 22);
  }, [results, stopTimer]);

  const handleCellClick = (r: number, c: number) => {
    const k = keyOf(r, c);
    if (k === keyOf(START.r, START.c) || k === keyOf(END.r, END.c)) return;
    stopTimer();
    setAnimStep(Infinity);
    if (editMode === 'block') {
      setBlocked((prev) => {
        const next = new Set(prev);
        if (next.has(k)) next.delete(k);
        else next.add(k);
        return next;
      });
      setCongested((prev) => {
        const next = new Set(prev);
        next.delete(k);
        return next;
      });
    } else {
      setCongested((prev) => {
        const next = new Set(prev);
        if (next.has(k)) next.delete(k);
        else next.add(k);
        return next;
      });
      setBlocked((prev) => {
        const next = new Set(prev);
        next.delete(k);
        return next;
      });
    }
  };

  const resetGrid = () => {
    stopTimer();
    setBlocked(new Set(INITIAL_BLOCKED));
    setCongested(new Set(CONGESTED_CELLS));
    setAnimStep(Infinity);
  };

  const visibleGrid = (mode: 'dijkstra' | 'astar') => {
    const res = results[mode];
    const exploredCount = Number.isFinite(animStep)
      ? Math.min(animStep, res.exploredOrder.length)
      : res.exploredOrder.length;
    const exploredSet = new Set(res.exploredOrder.slice(0, exploredCount).map((p) => p.id));
    const showPath = !running && exploredCount === res.exploredOrder.length;
    const pathSet = new Set(showPath ? res.path.map((p) => p.id) : []);
    return { res, exploredCount, exploredSet, pathSet, showPath };
  };

  const renderGrid = (mode: 'dijkstra' | 'astar') => {
    const { res, exploredCount, exploredSet, pathSet } = visibleGrid(mode);
    const isAstar = mode === 'astar';
    const accentBg = isAstar ? 'bg-indigo-500/28 border-indigo-400/25' : 'bg-sky-500/22 border-sky-400/20';
    const pathBg = isAstar
      ? 'bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.55)]'
      : 'bg-sky-500 shadow-[0_0_12px_rgba(14,165,233,0.5)]';

    return (
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span
              className={`inline-block h-2 w-2 rounded-full ${isAstar ? 'bg-indigo-400' : 'bg-sky-400'}`}
            />
            <span className="font-semibold text-[var(--text-primary)]">
              {isAstar ? 'A* Search (Euclidean Heuristic)' : 'Dijkstra (Uniform Expansion)'}
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono-tabular text-[11px] text-[var(--text-secondary)]">
            <span>
              <strong className="text-[var(--text-primary)]">{exploredCount}</strong> nodes
            </span>
            <span>
              cost{' '}
              <strong className="text-[var(--text-primary)]">
                {Number.isFinite(res.cost) ? res.cost.toFixed(1) : '∞'}
              </strong>
            </span>
          </div>
        </div>

        <div
          className="grid gap-[3px] rounded-xl border border-[var(--border)] bg-[var(--bg)] p-2"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
          role="grid"
          aria-label={`${mode} interactive road graph grid`}
        >
          {Array.from({ length: ROWS * COLS }).map((_, idx) => {
            const r = Math.floor(idx / COLS);
            const c = idx % COLS;
            const k = keyOf(r, c);
            const isStart = r === START.r && c === START.c;
            const isEnd = r === END.r && c === END.c;
            const isBlocked = blocked.has(k);
            const isCongested = congested.has(k);
            const isPath = pathSet.has(idx);
            const isExplored = exploredSet.has(idx);

            let cellClass = 'bg-[var(--bg-subtle)] hover:bg-[var(--border-strong)] border-transparent';
            if (isBlocked) cellClass = 'bg-rose-500/25 border-rose-500/40';
            else if (isStart) cellClass = 'bg-emerald-500 text-white border-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.55)]';
            else if (isEnd) cellClass = 'bg-amber-500 text-slate-950 border-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.5)]';
            else if (isPath) cellClass = `${pathBg} border-white/30`;
            else if (isExplored && isCongested) cellClass = 'bg-amber-500/35 border-amber-400/40';
            else if (isCongested) cellClass = 'bg-amber-500/18 border-amber-500/35';
            else if (isExplored) cellClass = accentBg;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleCellClick(r, c)}
                title={
                  isStart
                    ? 'Source node'
                    : isEnd
                    ? 'Destination node'
                    : isBlocked
                    ? 'Road blocked — click to reopen'
                    : isCongested
                    ? 'Heavy traffic (3.2x weight) — click to toggle'
                    : `Click to ${editMode === 'block' ? 'block road' : 'add traffic'}`
                }
                className={`aspect-square w-full rounded-[4px] border text-[9px] font-bold transition-colors duration-150 ${cellClass}`}
              >
                {isStart ? 'S' : isEnd ? 'D' : isCongested && !isPath ? '!' : ''}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const dNodes = results.dijkstra.exploredOrder.length;
  const aNodes = results.astar.exploredOrder.length;
  const reductionPct = dNodes > 0 ? Math.round(((dNodes - aNodes) / dNodes) * 100) : 0;

  return (
    <div className="surface-panel rounded-2xl p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Route className="h-4 w-4 text-[var(--accent)]" />
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Interactive Pathfinding Lab · Browser Simulation
            </span>
          </div>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Click cells to block roads or add congestion, then compare Dijkstra vs. A* live. (Real ResQRoute executes in C++17 on OSM graphs.)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg)] p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setEditMode('block')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors ${
                editMode === 'block'
                  ? 'bg-rose-500/20 text-rose-400'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Construction className="h-3 w-3" /> Block
            </button>
            <button
              type="button"
              onClick={() => setEditMode('traffic')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors ${
                editMode === 'traffic'
                  ? 'bg-amber-500/20 text-amber-400'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Zap className="h-3 w-3" /> Traffic
            </button>
          </div>

          <button
            type="button"
            onClick={triggerRun}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white transition hover:opacity-90"
          >
            <Play className="h-3.5 w-3.5" /> {running ? 'Running…' : 'Animate'}
          </button>

          <button
            type="button"
            onClick={resetGrid}
            aria-label="Reset pathfinding grid"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {compact ? (
        <div className="mb-3 flex items-center gap-1.5 text-xs">
          {(['compare', 'dijkstra', 'astar'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setActiveAlgo(m)}
              className={`rounded-md border px-2.5 py-1 capitalize transition ${
                activeAlgo === m
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                  : 'border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {m === 'astar' ? 'A*' : m}
            </button>
          ))}
        </div>
      ) : null}

      <div className={`grid gap-4 ${activeAlgo === 'compare' ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
        {(activeAlgo === 'compare' || activeAlgo === 'dijkstra') && renderGrid('dijkstra')}
        {(activeAlgo === 'compare' || activeAlgo === 'astar') && renderGrid('astar')}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text-secondary)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-500" /> Source
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-amber-500" /> Dest
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-rose-500/40" /> Blocked
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-amber-500/35" /> 3.2× Traffic
          </span>
        </div>

        <div className="font-mono-tabular">
          {Number.isFinite(results.astar.cost) ? (
            <span>
              Same optimal cost ({results.astar.cost.toFixed(1)}) · A* explored{' '}
              <strong className="text-emerald-400">{Math.max(0, reductionPct)}% fewer nodes</strong>{' '}
              ({aNodes} vs {dNodes})
            </span>
          ) : (
            <span className="text-rose-400">No route — destination unreachable due to closures</span>
          )}
        </div>
      </div>
    </div>
  );
}
