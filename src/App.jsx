import { useEffect, useMemo, useState } from 'react'
import TaskFilter from './components/TaskFilter'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import './App.css'

const STORAGE_KEY = 'task_tracker_tasks'

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const storedTasks = localStorage.getItem(STORAGE_KEY)
      return storedTasks ? JSON.parse(storedTasks) : []
    } catch {
      return []
    }
  })
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const handleAddTask = (text) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      completed: false,
    }
    setTasks((currentTasks) => [newTask, ...currentTasks])
  }

  const handleToggleCompleted = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const handleDelete = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  const handleChangeFilter = (nextFilter) => {
    setFilter(nextFilter)
  }

  const filteredTasks = useMemo(() => {
    if (filter === 'active') {
      return tasks.filter((task) => !task.completed)
    }
    if (filter === 'completed') {
      return tasks.filter((task) => task.completed)
    }
    return tasks
  }, [tasks, filter])

  const activeCount = tasks.filter((task) => !task.completed).length

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Task Tracker</p>
          <h1>Stay on top of your day</h1>
          <p className="intro">
            Add tasks, mark them complete, delete items, and use filters to view
            what matters.
          </p>
        </div>
        <div className="summary">
          <span>{activeCount}</span> active task{activeCount === 1 ? '' : 's'}
        </div>
      </header>

      <main className="task-panel">
        <TaskForm onAddTask={handleAddTask} />
        <div className="task-controls">
          <TaskFilter currentFilter={filter} onChangeFilter={handleChangeFilter} />
          <p className="task-count">{tasks.length} total tasks</p>
        </div>
        <TaskList
          tasks={filteredTasks}
          onToggleCompleted={handleToggleCompleted}
          onDelete={handleDelete}
        />
      </main>
    </div>
  )
}

export default App
