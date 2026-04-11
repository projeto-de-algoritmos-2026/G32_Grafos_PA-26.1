import MazeCell from './MazeCell'
import './MazeGrid.css'

function MazeGrid({ maze, cellStates, onCellClick }) {
  if (!maze || maze.length === 0) {
    return (
      <div className="maze-grid-empty">
        <p>Gere um labirinto para começar</p>
      </div>
    )
  }

  const rows = maze.length
  const cols = maze[0].length
  const maxDimension = Math.min(600, window.innerWidth - 80)
  const cellSize = Math.floor(maxDimension / Math.max(rows, cols))

  return (
    <div className="maze-grid-wrapper">
      <div
        className="maze-grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
          gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
        }}
      >
        {maze.map((row, r) =>
          row.map((cell, c) => (
            <MazeCell
              key={`${r}-${c}`}
              cell={cell}
              state={cellStates[r]?.[c] || 'empty'}
              size={cellSize}
              onClick={() => onCellClick?.(r, c)}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default MazeGrid
