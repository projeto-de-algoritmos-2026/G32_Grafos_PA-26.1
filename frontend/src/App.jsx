import { useState, useCallback, useRef } from "react";
import MazeGrid from "./components/MazeGrid";
import Controls from "./components/Controls";
import "./App.css";

/* ── helper: create a mock maze with all walls ── */
function createEmptyMaze(size) {
  return Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => ({
      row: r,
      col: c,
      walls: { top: true, right: true, bottom: true, left: true },
    })),
  );
}

function createEmptyStates(size) {
  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => "empty"),
  );
}

function getReachableNeighbors(maze, row, col) {
  const rows = maze.length;
  const cols = maze[0].length;
  const cell = maze[row][col];

  const directions = [
    { dr: -1, dc: 0, wall: "top", opposite: "bottom" },
    { dr: 0, dc: 1, wall: "right", opposite: "left" },
    { dr: 1, dc: 0, wall: "bottom", opposite: "top" },
    { dr: 0, dc: -1, wall: "left", opposite: "right" },
  ];

  const neighbors = [];

  for (const { dr, dc, wall, opposite } of directions) {
    const nr = row + dr;
    const nc = col + dc;

    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
    if (cell.walls[wall]) continue;
    if (maze[nr][nc].walls[opposite]) continue;

    neighbors.push({ row: nr, col: nc });
  }

  return neighbors;
}

function solveMazeBfs(maze, start, end) {
  const rows = maze.length;
  const cols = maze[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));
  const queue = [start];
  const visitedOrder = [];

  visited[start.row][start.col] = true;

  while (queue.length > 0) {
    const current = queue.shift();

    if (current.row === end.row && current.col === end.col) {
      break;
    }

    const neighbors = getReachableNeighbors(maze, current.row, current.col);
    for (const neighbor of neighbors) {
      if (visited[neighbor.row][neighbor.col]) continue;

      visited[neighbor.row][neighbor.col] = true;
      parent[neighbor.row][neighbor.col] = current;
      queue.push(neighbor);

      if (
        !(neighbor.row === end.row && neighbor.col === end.col) &&
        !(neighbor.row === start.row && neighbor.col === start.col)
      ) {
        visitedOrder.push(neighbor);
      }
    }
  }

  if (!visited[end.row][end.col]) {
    return { found: false, visitedOrder, path: [] };
  }

  const path = [];
  let current = end;

  while (current) {
    if (
      !(current.row === start.row && current.col === start.col) &&
      !(current.row === end.row && current.col === end.col)
    ) {
      path.push(current);
    }

    current = parent[current.row][current.col];
  }

  path.reverse();
  return { found: true, visitedOrder, path };
}

function buildPathFromParent(parent, start, end) {
  const path = [];
  let current = end;

  while (current) {
    if (
      !(current.row === start.row && current.col === start.col) &&
      !(current.row === end.row && current.col === end.col)
    ) {
      path.push(current);
    }

    current = parent[current.row][current.col];
  }

  path.reverse();
  return path;
}

function solveMazeDfs(maze, start, end) {
  const rows = maze.length;
  const cols = maze[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));
  const stack = [start];
  const visitedOrder = [];

  while (stack.length > 0) {
    const current = stack.pop();

    if (visited[current.row][current.col]) continue;
    visited[current.row][current.col] = true;

    if (
      !(current.row === start.row && current.col === start.col) &&
      !(current.row === end.row && current.col === end.col)
    ) {
      visitedOrder.push(current);
    }

    if (current.row === end.row && current.col === end.col) {
      break;
    }

    const neighbors = getReachableNeighbors(maze, current.row, current.col);
    for (let i = neighbors.length - 1; i >= 0; i -= 1) {
      const neighbor = neighbors[i];
      if (visited[neighbor.row][neighbor.col]) continue;

      if (!parent[neighbor.row][neighbor.col]) {
        parent[neighbor.row][neighbor.col] = current;
      }
      stack.push(neighbor);
    }
  }

  if (!visited[end.row][end.col]) {
    return { found: false, visitedOrder, path: [] };
  }

  return {
    found: true,
    visitedOrder,
    path: buildPathFromParent(parent, start, end),
  };
}

function solveMazeAStar(maze, start, end) {
  const rows = maze.length;
  const cols = maze[0].length;
  const gScore = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const openSet = [{ row: start.row, col: start.col, f: 0 }];
  const visitedOrder = [];

  const heuristic = (row, col) =>
    Math.abs(row - end.row) + Math.abs(col - end.col);

  gScore[start.row][start.col] = 0;

  while (openSet.length > 0) {
    openSet.sort((a, b) => a.f - b.f);
    const current = openSet.shift();

    if (visited[current.row][current.col]) continue;
    visited[current.row][current.col] = true;

    if (
      !(current.row === start.row && current.col === start.col) &&
      !(current.row === end.row && current.col === end.col)
    ) {
      visitedOrder.push({ row: current.row, col: current.col });
    }

    if (current.row === end.row && current.col === end.col) {
      break;
    }

    const neighbors = getReachableNeighbors(maze, current.row, current.col);
    for (const neighbor of neighbors) {
      const tentativeG = gScore[current.row][current.col] + 1;

      if (tentativeG >= gScore[neighbor.row][neighbor.col]) continue;

      parent[neighbor.row][neighbor.col] = {
        row: current.row,
        col: current.col,
      };
      gScore[neighbor.row][neighbor.col] = tentativeG;
      openSet.push({
        row: neighbor.row,
        col: neighbor.col,
        f: tentativeG + heuristic(neighbor.row, neighbor.col),
      });
    }
  }

  if (!visited[end.row][end.col]) {
    return { found: false, visitedOrder, path: [] };
  }

  return {
    found: true,
    visitedOrder,
    path: buildPathFromParent(parent, start, end),
  };
}

function formatElapsedTime(milliseconds) {
  if (milliseconds < 1000) {
    return `${milliseconds}ms`;
  }

  return `${(milliseconds / 1000).toFixed(2)}s`;
}

function App() {
  const [mazeSize, setMazeSize] = useState(50);
  const [algorithm, setAlgorithm] = useState("bfs");
  const [speed, setSpeed] = useState(10);
  const [maze, setMaze] = useState(null);
  const [cellStates, setCellStates] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [solved, setSolved] = useState(false);
  const [solveFailed, setSolveFailed] = useState(false);
  const [solveElapsedMs, setSolveElapsedMs] = useState(null);
  const timeoutIdsRef = useRef([]);
  const runIdRef = useRef(0);

  const clearScheduledAnimations = useCallback(() => {
    for (const timeoutId of timeoutIdsRef.current) {
      clearTimeout(timeoutId);
    }
    timeoutIdsRef.current = [];
  }, []);

  /* ── Generate (mock — will connect to backend later) ── */
  const handleGenerate = useCallback(() => {
    runIdRef.current += 1;
    clearScheduledAnimations();

    const newMaze = createEmptyMaze(mazeSize);

    /* demo: simple carve to show the grid works */
    for (let r = 0; r < mazeSize; r++) {
      for (let c = 0; c < mazeSize; c++) {
        if (c < mazeSize - 1 && Math.random() > 0.35) {
          newMaze[r][c].walls.right = false;
          newMaze[r][c + 1].walls.left = false;
        }
        if (r < mazeSize - 1 && Math.random() > 0.35) {
          newMaze[r][c].walls.bottom = false;
          newMaze[r + 1][c].walls.top = false;
        }
      }
    }

    const states = createEmptyStates(mazeSize);
    states[0][0] = "start";
    states[mazeSize - 1][mazeSize - 1] = "end";

    setMaze(newMaze);
    setCellStates(states);
    setSolved(false);
    setSolveFailed(false);
    setSolveElapsedMs(null);
    setIsRunning(false);
  }, [clearScheduledAnimations, mazeSize]);

  /* ── Solve (selected graph algorithm) ── */
  const handleSolve = useCallback(() => {
    if (!maze) return;

    runIdRef.current += 1;
    clearScheduledAnimations();
    const currentRunId = runIdRef.current;

    setIsRunning(true);
    setSolved(false);
    setSolveFailed(false);
    setSolveElapsedMs(null);

    const startTime = performance.now();

    const size = maze.length;
    const start = { row: 0, col: 0 };
    const end = { row: size - 1, col: size - 1 };
    const solverByAlgorithm = {
      bfs: solveMazeBfs,
      dfs: solveMazeDfs,
      astar: solveMazeAStar,
    };

    const solveMaze = solverByAlgorithm[algorithm] || solveMazeBfs;
    const { found, visitedOrder, path } = solveMaze(maze, start, end);

    const freshStates = createEmptyStates(size);
    freshStates[start.row][start.col] = "start";
    freshStates[end.row][end.col] = "end";
    setCellStates(freshStates);

    let delay = 0;

    for (const cell of visitedOrder) {
      delay += 1;
      const timeoutId = setTimeout(() => {
        if (runIdRef.current !== currentRunId) return;

        setCellStates((prev) => {
          const next = prev.map((row) => [...row]);
          if (
            next[cell.row][cell.col] !== "start" &&
            next[cell.row][cell.col] !== "end"
          ) {
            next[cell.row][cell.col] = "visited";
          }
          return next;
        });
      }, delay * speed);
      timeoutIdsRef.current.push(timeoutId);
    }

    for (const cell of path) {
      delay += 1;
      const timeoutId = setTimeout(() => {
        if (runIdRef.current !== currentRunId) return;

        setCellStates((prev) => {
          const next = prev.map((row) => [...row]);
          if (
            next[cell.row][cell.col] !== "start" &&
            next[cell.row][cell.col] !== "end"
          ) {
            next[cell.row][cell.col] = "path";
          }
          return next;
        });
      }, delay * speed);
      timeoutIdsRef.current.push(timeoutId);
    }

    const finishTimeoutId = setTimeout(
      () => {
        if (runIdRef.current !== currentRunId) return;

        const elapsedMs = Math.round(performance.now() - startTime);
        setIsRunning(false);
        setSolved(found);
        setSolveFailed(!found);
        setSolveElapsedMs(found ? elapsedMs : null);
        timeoutIdsRef.current = [];
      },
      delay * speed + 100,
    );
    timeoutIdsRef.current.push(finishTimeoutId);
  }, [algorithm, clearScheduledAnimations, maze, speed]);

  const handleCancelSolve = useCallback(() => {
    runIdRef.current += 1;
    clearScheduledAnimations();

    setIsRunning(false);
    setSolved(false);
    setSolveFailed(false);
    setSolveElapsedMs(null);
  }, [clearScheduledAnimations]);

  /* ── Reset ── */
  const handleReset = useCallback(() => {
    if (!maze) return;

    runIdRef.current += 1;
    clearScheduledAnimations();

    const states = createEmptyStates(mazeSize);
    states[0][0] = "start";
    states[mazeSize - 1][mazeSize - 1] = "end";
    setCellStates(states);
    setSolved(false);
    setSolveFailed(false);
    setSolveElapsedMs(null);
    setIsRunning(false);
  }, [clearScheduledAnimations, maze, mazeSize]);

  return (
    <div className="app">
      {/* Header */}
      <header className="app__header">
        <h1 className="app__title">Desafio do Labirinto</h1>
        <p className="app__subtitle">
          Visualização de BFS, DFS e A* em labirintos
        </p>
      </header>

      {/* Main content */}
      <main className="app__main">
        <div className="app__grid-area">
          <div className="maze-stage">
            <MazeGrid maze={maze} cellStates={cellStates} />
            {solveFailed && (
              <div className="solve-error solve-error--overlay">
                Nao foi possivel encontrar uma saida.
              </div>
            )}
          </div>
          {solved && (
            <div className="congrats">
              Labirinto resolvido! ({formatElapsedTime(solveElapsedMs ?? 0)})
            </div>
          )}
        </div>
        <aside className="app__sidebar">
          <Controls
            mazeSize={mazeSize}
            onMazeSizeChange={setMazeSize}
            algorithm={algorithm}
            onAlgorithmChange={setAlgorithm}
            speed={speed}
            onSpeedChange={setSpeed}
            onGenerate={handleGenerate}
            onSolve={handleSolve}
            onCancelSolve={handleCancelSolve}
            onReset={handleReset}
            isRunning={isRunning}
            hasMaze={!!maze}
          />

          {/* Legend */}
          <div className="legend">
            <h3 className="legend__title">Legenda</h3>
            <div className="legend__items">
              <div className="legend__item">
                <span className="legend__swatch legend__swatch--start" />
                Início
              </div>
              <div className="legend__item">
                <span className="legend__swatch legend__swatch--end" />
                Fim
              </div>
              <div className="legend__item">
                <span className="legend__swatch legend__swatch--visited" />
                Visitado
              </div>
              <div className="legend__item">
                <span className="legend__swatch legend__swatch--path" />
                Caminho
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
