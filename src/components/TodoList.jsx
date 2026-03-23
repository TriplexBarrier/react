import TodoItem from './TodoItem.jsx'

function TodoList({ tasks, onDelete, onToggle }) {
  return (
    <div className="todo-list">
      {tasks.map(task => (
        <TodoItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}

export default TodoList