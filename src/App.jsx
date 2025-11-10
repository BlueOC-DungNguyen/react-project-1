import { useEffect, useState } from 'react'
import TaskFilter from './components/TaskFilter.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'

const STORAGE_KEY = 'personal-task-manager'

const defaultTasks = [
  {
    id: crypto.randomUUID(),
    title: 'Write study plan',
    description: 'List what needs to be done for the week.',
    done: false,
  },
  {
    id: crypto.randomUUID(),
    title: 'Practice React hooks',
    description: 'Re-watch lesson and take notes.',
    done: true,
  },
]

const filters = {
  all: () => true,
  active: (task) => !task.done,
  completed: (task) => task.done,
}

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return defaultTasks
      }
    }
    return defaultTasks
  })
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const filteredTasks = tasks.filter(filters[filter])
  const completed = tasks.filter((task) => task.done).length
  const completionPercent = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0

  const handleAddTask = (title, description) => {
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    const newTask = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      description: description.trim(),
      done: false,
    }
    setTasks((current) => [newTask, ...current])
  }

  const handleToggleTask = (taskId) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    )
  }

  const handleDeleteTask = (taskId) => {
    setTasks((current) => current.filter((task) => task.id !== taskId))
  }

  return (
    <div className="min-h-screen bg-sand px-4 py-8">
      <main className="mx-auto flex max-w-2xl flex-col gap-4">
        <header className="space-y-1 border-b border-slate-200 pb-3">
          <p className="text-xs uppercase tracking-widest text-slate-500">
            Homework Assignment
          </p>
          <h1 className="text-2xl font-bold text-ink">Personal Task Manager</h1>
          <p className="text-sm text-slate-600">
            Keep a simple list, tick things done, and stay on track.
          </p>
        </header>

        <p className="text-sm text-slate-600">
          Completed {completed} / {tasks.length || 0} tasks ({completionPercent}
          %)
        </p>

        <TaskForm onAdd={handleAddTask} />
        <TaskFilter activeFilter={filter} onChange={setFilter} />
        <TaskList
          tasks={filteredTasks}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
        />
      </main>
    </div>
  )
}

export default App
