import { useState, useEffect } from 'react'
import TodoList from './components/TodoList.jsx'

const API_URL = 'http://localhost:3000/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')

  // Завантаження задач
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setTasks(data))
  }, [])

  // ДОДАТИ
  const addTask = async () => {
    if (!newTask.trim()) return

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTask })
    })

    const task = await res.json()
    setTasks([...tasks, task])
    setNewTask('')
  }

  // ВИДАЛИТИ
  const deleteTask = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    setTasks(tasks.filter(t => t.id !== id))
  }

  // РЕДАГУВАТИ (toggle completed)
  const toggleTask = async (task) => {
    const updated = { ...task, completed: !task.completed }

    await fetch(`${API_URL}/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    })

    setTasks(tasks.map(t => t.id === task.id ? updated : t))
  }

  return (
    <div className="app">
      <div className="card">
        <h1>📝 Todo List (API)</h1>

        <div className="input-group">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Нова задача..."
          />
          <button onClick={addTask}>Додати</button>
        </div>

        <TodoList
          tasks={tasks}
          onDelete={deleteTask}
          onToggle={toggleTask}
        />
      </div>
    </div>
  )
}

export default App