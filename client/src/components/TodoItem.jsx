import { useState } from 'react'

const priorityColors = {
  high: 'var(--color-notion-red)',
  medium: 'var(--color-notion-orange)',
  low: 'var(--color-notion-green)',
}

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [showSubtaskInput, setShowSubtaskInput] = useState(false)
  const [subtaskText, setSubtaskText] = useState('')

  const handleAddSubtask = () => {
    if (!subtaskText.trim()) return
    const subtasks = [...(todo.subtasks || []), { text: subtaskText, completed: false }]
    onUpdate(todo._id, { subtasks })
    setSubtaskText('')
    setShowSubtaskInput(false)
  }

  const toggleSubtask = (index) => {
    const subtasks = todo.subtasks.map((s, i) => 
      i === index ? { ...s, completed: !s.completed } : s
    )
    onUpdate(todo._id, { subtasks })
  }

  const cyclePriority = () => {
    const priorities = ['low', 'medium', 'high']
    const current = priorities.indexOf(todo.priority || 'low')
    const next = priorities[(current + 1) % 3]
    onUpdate(todo._id, { priority: next })
  }

  const formatDate = (date) => {
    if (!date) return null
    const d = new Date(date)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    if (d.toDateString() === today.toDateString()) return 'Today'
    if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow'
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="card-3d bg-white border border-[var(--color-notion-border)] rounded-lg p-3 mb-2">
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(todo._id)}
          className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
            todo.completed 
              ? 'bg-[var(--color-notion-accent)] border-[var(--color-notion-accent)] text-white' 
              : 'border-[var(--color-notion-border)] hover:border-[var(--color-notion-accent)]'
          }`}
        >
          {todo.completed && <span className="text-xs">✓</span>}
        </button>

        <div className="flex-1 min-w-0">
          {/* Main text */}
          <div className="flex items-center gap-2">
            <span className={`${todo.completed ? 'line-through text-[var(--color-notion-text-light)]' : 'text-[var(--color-notion-text)]'}`}>
              {todo.text}
            </span>
          </div>

          {/* Meta info */}
          <div className="flex items-center gap-3 mt-1.5 text-xs">
            {/* Priority */}
            <button
              onClick={cyclePriority}
              className="flex items-center gap-1 hover:opacity-70 transition-opacity"
              style={{ color: priorityColors[todo.priority || 'low'] }}
            >
              <span>●</span>
              <span className="capitalize">{todo.priority || 'low'}</span>
            </button>

            {/* Due date */}
            {todo.dueDate && (
              <span className={`${new Date(todo.dueDate) < new Date() ? 'text-[var(--color-notion-red)]' : 'text-[var(--color-notion-text-light)]'}`}>
                📅 {formatDate(todo.dueDate)}
              </span>
            )}

            {/* Due date picker */}
            <input
              type="date"
              value={todo.dueDate?.split('T')[0] || ''}
              onChange={(e) => onUpdate(todo._id, { dueDate: e.target.value })}
              className="text-xs text-[var(--color-notion-text-light)] bg-transparent border-none cursor-pointer"
            />

            {/* Add subtask */}
            <button
              onClick={() => setShowSubtaskInput(!showSubtaskInput)}
              className="text-[var(--color-notion-text-light)] hover:text-[var(--color-notion-accent)]"
            >
              + Subtask
            </button>
          </div>

          {/* Subtasks */}
          {todo.subtasks?.length > 0 && (
            <div className="mt-2 ml-1 space-y-1">
              {todo.subtasks.map((subtask, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <button
                    onClick={() => toggleSubtask(i)}
                    className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                      subtask.completed 
                        ? 'bg-[var(--color-notion-accent)] border-[var(--color-notion-accent)] text-white' 
                        : 'border-[var(--color-notion-border)]'
                    }`}
                  >
                    {subtask.completed && <span className="text-[8px]">✓</span>}
                  </button>
                  <span className={subtask.completed ? 'line-through text-[var(--color-notion-text-light)]' : 'text-[var(--color-notion-text)]'}>
                    {subtask.text}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Subtask input */}
          {showSubtaskInput && (
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                value={subtaskText}
                onChange={(e) => setSubtaskText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSubtask()}
                placeholder="Add subtask..."
                className="flex-1 text-sm px-2 py-1 border border-[var(--color-notion-border)] rounded focus:outline-none focus:border-[var(--color-notion-accent)]"
                autoFocus
              />
              <button
                onClick={handleAddSubtask}
                className="text-xs text-[var(--color-notion-accent)]"
              >
                Add
              </button>
            </div>
          )}
        </div>

        {/* Delete */}
        <button
          onClick={() => onDelete(todo._id)}
          className="text-[var(--color-notion-text-light)] hover:text-[var(--color-notion-red)] opacity-0 group-hover:opacity-100 transition-opacity"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
