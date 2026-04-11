import './Controls.css'

function Controls({
  speed,
  onSpeedChange,
  onGenerate,
  onSolve,
  onReset,
  isRunning,
  hasMaze,
}) {

  return (
    <div className="controls">
      <h2 className="controls__title">Controles</h2>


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
