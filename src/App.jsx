import TodoList from './components/TodoList.jsx'

function App() {
  const tasks = [
    { id: 1, title: 'Вивчити React', completed: false },
    { id: 2, title: 'Зробити лабораторну', completed: true },
    { id: 3, title: 'Підготуватись до захисту', completed: false }
  ]

  return (
    <div className="app">
      <div className="card">
        <h1>📝 Todo List</h1>
        <p className="subtitle">Мої задачі на сьогодні</p>
        <TodoList tasks={tasks} />
      </div>
    </div>
  )
}

export default App
