import "./Controls.css";

function Controls({
  mazeSize,
  onMazeSizeChange,
  algorithm,
  onAlgorithmChange,
  speed,
  onSpeedChange,
  onGenerate,
  onSolve,
  onCancelSolve,
  onReset,
  isRunning,
  hasMaze,
}) {
  return (
    <div className="controls">
      <h2 className="controls__title">Controles</h2>

      <div className="controls__group">
        <label className="controls__label">Tamanho do Labirinto</label>
        <div className="controls__size-buttons">
          {[25, 50, 75, 100].map((size) => (
            <button
              key={size}
              type="button"
              className={`controls__size-btn ${mazeSize === size ? "controls__size-btn--active" : ""}`}
              onClick={() => onMazeSizeChange(size)}
              disabled={isRunning}
            >
              {size}x{size}
            </button>
          ))}
        </div>
      </div>

      <div className="controls__group">
        <label className="controls__label">Algoritmo</label>
        <div className="controls__algorithm-buttons">
          {[
            { value: "dfs", label: "DFS" },
            { value: "bfs", label: "BFS" },
            { value: "astar", label: "A*" },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              className={`controls__algorithm-btn ${algorithm === item.value ? "controls__algorithm-btn--active" : ""}`}
              onClick={() => onAlgorithmChange(item.value)}
              disabled={isRunning}
            >
              {item.label}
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
          min="1"
          max="120"
          step="1"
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
          className={`controls__btn ${isRunning ? "controls__btn--cancel" : "controls__btn--solve"}`}
          onClick={isRunning ? onCancelSolve : onSolve}
          disabled={!isRunning && !hasMaze}
        >
          {isRunning ? "Cancelar Busca" : "Buscar Saída"}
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
  );
}

export default Controls;
