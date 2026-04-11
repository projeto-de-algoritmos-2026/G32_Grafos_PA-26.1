import './Controls.css'

function Controls({
  mazeSize,
  onMazeSizeChange,
  speed,
  onSpeedChange,
  onGenerate,
  onSolve,
  onReset,
  isRunning,
  hasMaze,
}) {
  const sizes = [
    { label: '10×10', value: 10 },
    { label: '15×15', value: 15 },
    { label: '20×20', value: 20 },
    { label: '25×25', value: 25 },
  ]

  return (
    <div className="controls">
      <h2 className="controls__title">Controles</h2>

      <div className="controls__group">
        <label className="controls__label">Tamanho do Labirinto</label>
        <div className="controls__sizes">
          {sizes.map((s) => (
            <button
              key={s.value}
              className={`controls__size-btn ${mazeSize === s.value ? 'controls__size-btn--active' : ''}`}
              onClick={() => onMazeSizeChange(s.value)}
              disabled={isRunning}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="controls__group">
        <label className="controls__label">
          Velocidade da Animação
          <span className="controls__speed-value">{speed}ms</span>
        </label>
        <input
          type="range"
          className="controls__slider"
          min="10"
          max="200"
          step="10"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          disabled={isRunning}
        />
        <div className="controls__slider-labels">
          <span>Rápido</span>
          <span>Lento</span>
        </div>
      </div>

      <div className="controls__actions">
        <button
          className="controls__btn controls__btn--generate"
          onClick={onGenerate}
          disabled={isRunning}
        >
          Gerar Labirinto
        </button>
        <button
          className="controls__btn controls__btn--solve"
          onClick={onSolve}
          disabled={isRunning || !hasMaze}
        >
          Resolver com BFS
        </button>
        <button
          className="controls__btn controls__btn--reset"
          onClick={onReset}
          disabled={isRunning || !hasMaze}
        >
          Resetar
        </button>
      </div>
    </div>
  )
}

export default Controls
