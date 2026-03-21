import { useState } from 'react'
import TodoList from './components/TodoList.jsx'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Вивчити React', completed: false },
    { id: 2, title: 'Зробити лабораторну', completed: true },
    { id: 3, title: 'Підготуватись до захисту', completed: false }
  ])

  const [newTask, setNewTask] = useState('')

  const addTask = () => {
    if (newTask.trim() === '') return

    const task = {
      id: Date.now(),
      title: newTask,
      completed: false
    }

    setTasks([...tasks, task])
    setNewTask('')
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <div className="app">
      <div className="card">
        <h1>📝 Todo List</h1>
        <p className="subtitle">Мої задачі на сьогодні</p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Нова задача..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button onClick={addTask}>Додати</button>
        </div>

        <TodoList tasks={tasks} onDelete={deleteTask} />
      </div>
    </div>
  )
}

export default App