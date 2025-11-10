import { useState } from 'react'

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onAdd(title, description)
    setTitle('')
    setDescription('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-2 rounded border border-slate-300 bg-white p-3"
    >
      <input
        id="title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Task title"
        className="w-full rounded border border-slate-300 px-2 py-1 text-sm text-ink focus:border-slate-500 focus:outline-none"
        required
      />

      <textarea
        id="description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Optional note"
        className="w-full rounded border border-slate-300 px-2 py-1 text-sm text-ink focus:border-slate-500 focus:outline-none"
        rows={2}
      />

      <button
        type="submit"
        className="w-full rounded bg-blue-600 px-3 py-2 text-sm font-semibold text-white"
      >
        Add Task
      </button>
    </form>
  )
}

export default TaskForm
