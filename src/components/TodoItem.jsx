function TodoItem({ task }) {
  return (
    <div className={`todo-item ${task.completed ? 'done' : ''}`}>
      <span>{task.title}</span>
      {task.completed && <span className="badge">✔</span>}
    </div>
  )
}

export default TodoItem