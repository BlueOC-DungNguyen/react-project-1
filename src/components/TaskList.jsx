function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return (
      <p className="rounded border border-dashed border-slate-300 bg-white p-3 text-center text-sm text-slate-600">
        No tasks yet. Add something above.
      </p>
    )
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-start gap-3 rounded border border-slate-300 bg-white p-3"
        >
          <input
            id={`task-${task.id}`}
            type="checkbox"
            checked={task.done}
            onChange={() => onToggleTask(task.id)}
            className="mt-1 h-5 w-5 border-slate-400"
          />
          <div className="flex-1">
            <label
              htmlFor={`task-${task.id}`}
              className={`text-base font-medium ${
                task.done ? 'text-slate-400 line-through' : 'text-ink'
              }`}
            >
              {task.title}
            </label>
            {task.description && (
              <p className="text-sm text-slate-600">{task.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onDeleteTask(task.id)}
            className="text-sm text-red-600"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}

export default TaskList
