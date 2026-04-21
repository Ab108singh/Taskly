function TodoItem({ task, onToggle, onDelete }) {
  return (
    <div className={`todo-item type-${task.type} ${task.done ? 'done' : ''}`}>
      <button
        className={`check-btn ${task.done ? `checked type-${task.type}` : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label="Toggle complete"
      >
        {task.done ? '✓' : ''}
      </button>

      <div className="task-content">
        <span className="task-text">{task.text}</span>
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
