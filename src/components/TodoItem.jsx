function TodoItem({ task, onToggle, onDelete, onProgress }) {
  const isJustDo = task.type === 'justdo'
  const progress = task.progress ?? 0

  /* Build the card background: filled region + unfilled region */
  const cardStyle = isJustDo
    ? {
        background: `linear-gradient(
          to right,
          rgba(99,102,241,0.18) ${progress}%,
          var(--surface) ${progress}%
        )`,
      }
    : {}

  return (
    <div
      className={`todo-item type-${task.type} ${task.done ? 'done' : ''}`}
      style={cardStyle}
    >
      <button
        className={`check-btn ${task.done ? `checked type-${task.type}` : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label="Toggle complete"
      >
        {task.done ? '✓' : ''}
      </button>

      <div className="task-content">
        <span className="task-text">{task.text}</span>

        {/* Range slider — only for Just Do tasks */}
        {isJustDo && (
          <div className="task-progress-row">
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              className="task-range"
              onChange={(e) => onProgress(task.id, Number(e.target.value))}
              onClick={(e) => e.stopPropagation()}
            />
            <span className="task-progress-pct">{progress}%</span>
          </div>
        )}
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        ✕
      </button>
    </div>
  )
}

export default TodoItem
