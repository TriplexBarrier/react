function TodoItem({ task, onDelete, onToggle }) {
  return (
    <div className={`todo-item ${task.completed ? 'done' : ''}`}>
      <span onClick={() => onToggle(task)} style={{ cursor: 'pointer' }}>
        {task.title}
      </span>
      <div className="actions">
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          ✖
        </button>
      </div>
    </div>
  )
}

export default TodoItem