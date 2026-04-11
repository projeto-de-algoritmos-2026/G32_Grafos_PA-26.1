import { useState, useCallback } from 'react'
import MazeGrid from './components/MazeGrid'
import Controls from './components/Controls'
import './App.css'

/* ── helper: create a mock maze with all walls ── */
function createEmptyMaze(size) {
  return Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => ({
      row: r,
      col: c,
      walls: { top: true, right: true, bottom: true, left: true },
    }))
  )
}

function createEmptyStates(size) {
  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => 'empty')
  )
}

function App() {
  const mazeSize = 25
  const [speed, setSpeed] = useState(50)
  const [maze, setMaze] = useState(null)
  const [cellStates, setCellStates] = useState([])
  const [isRunning, setIsRunning] = useState(false)
  const [solved, setSolved] = useState(false)

  /* ── Generate (mock — will connect to backend later) ── */
  const handleGenerate = useCallback(() => {
    const newMaze = createEmptyMaze(mazeSize)

    /* demo: simple carve to show the grid works */
    for (let r = 0; r < mazeSize; r++) {
      for (let c = 0; c < mazeSize; c++) {
        if (c < mazeSize - 1 && Math.random() > 0.35) {
          newMaze[r][c].walls.right = false
          newMaze[r][c + 1].walls.left = false
        }
        if (r < mazeSize - 1 && Math.random() > 0.35) {
          newMaze[r][c].walls.bottom = false
          newMaze[r + 1][c].walls.top = false
        }
      }
    }

    const states = createEmptyStates(mazeSize)
    states[0][0] = 'start'
    states[mazeSize - 1][mazeSize - 1] = 'end'

    setMaze(newMaze)
    setCellStates(states)
    setSolved(false)
  }, [mazeSize])

  /* ── Solve (stub — will call backend BFS later) ── */
  const handleSolve = useCallback(() => {
    if (!maze) return
    setIsRunning(true)

    /* For now just mark some random cells as visited as a demo */
    const states = cellStates.map((row) => [...row])
    let delay = 0
    for (let r = 0; r < mazeSize; r++) {
      for (let c = 0; c < mazeSize; c++) {
        if (states[r][c] !== 'start' && states[r][c] !== 'end') {
          delay++
          setTimeout(() => {
            setCellStates((prev) => {
              const next = prev.map((row) => [...row])
              if (next[r][c] !== 'start' && next[r][c] !== 'end') {
                next[r][c] = 'visited'
              }
              return next
            })
          }, delay * speed)
        }
      }
    }
    setTimeout(() => {
      setIsRunning(false)
      setSolved(true)
    }, delay * speed + 100)
  }, [maze, cellStates, mazeSize, speed])

  /* ── Reset ── */
  const handleReset = useCallback(() => {
    if (!maze) return
    const states = createEmptyStates(mazeSize)
    states[0][0] = 'start'
    states[mazeSize - 1][mazeSize - 1] = 'end'
    setCellStates(states)
    setSolved(false)
  }, [maze, mazeSize])

  return (
    <div className="app">
      {/* Header */}
      <header className="app__header">
        <h1 className="app__title">
          Labirinto BFS
        </h1>
        <p className="app__subtitle">
          Visualização de busca em largura em labirintos
        </p>
      </header>

      {/* Main content */}
      <main className="app__main">
        <div className="app__grid-area">
          <MazeGrid maze={maze} cellStates={cellStates} />
          {solved && (
            <div className="congrats">
              Labirinto resolvido!
            </div>
          )}
        </div>
        <aside className="app__sidebar">
          <Controls
            speed={speed}
            onSpeedChange={setSpeed}
            onGenerate={handleGenerate}
            onSolve={handleSolve}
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
  )
}

export default App
