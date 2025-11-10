const options = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
]

function TaskFilter({ activeFilter, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 rounded border border-slate-300 bg-white p-2">
      {options.map((option) => {
        const isActive = activeFilter === option.id
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`flex-1 rounded border px-2 py-1 text-sm ${
              isActive
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-300 text-slate-600'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default TaskFilter
