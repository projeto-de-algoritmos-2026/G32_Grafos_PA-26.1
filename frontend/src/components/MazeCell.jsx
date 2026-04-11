import './MazeCell.css'

function MazeCell({ cell, state, size, onClick }) {
  const classNames = ['maze-cell', `maze-cell--${state}`]

  if (cell.walls.top) classNames.push('wall-top')
  if (cell.walls.right) classNames.push('wall-right')
  if (cell.walls.bottom) classNames.push('wall-bottom')
  if (cell.walls.left) classNames.push('wall-left')

  return (
    <div
      className={classNames.join(' ')}
      style={{ width: size, height: size }}
      onClick={onClick}
      data-row={cell.row}
      data-col={cell.col}
    />
  )
}

export default MazeCell
