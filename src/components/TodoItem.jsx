function TodoItem({ task, onDelete }) {
  return (
    <div className={`todo-item ${task.completed ? 'done' : ''}`}>
      <span>{task.title}</span>
      <div className="actions">
        {task.completed && <span className="badge">✔</span>}
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          ✖
        </button>
      </div>
    </div>
  )
}

export default TodoItem