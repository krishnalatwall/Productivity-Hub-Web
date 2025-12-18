import { useState } from 'react'
import TodoItem from '../components/TodoItem'
import TodoTemplates from '../components/TodoTemplates'

const filters = [
  { id: 'all', label: 'All', icon: '📋' },
  { id: 'today', label: 'Today', icon: '☀️' },
  { id: 'upcoming', label: 'Upcoming', icon: '📅' },
  { id: 'completed', label: 'Completed', icon: '✅' },
]

export default function Todos({ todos, onCreate, onUpdate, onDelete }) {
  const [newTodo, setNewTodo] = useState('')
  const [filter, setFilter] = useState('all')
  const [showTemplates, setShowTemplates] = useState(false)
  const [priority, setPriority] = useState('medium')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newTodo.trim()) return
    await onCreate({ text: newTodo, completed: false, priority })
    setNewTodo('')
  }

  const handleToggle = async (id) => {
    const todo = todos.find(t => t._id === id)
    await onUpdate(id, { completed: !todo.completed })
  }

  const handleApplyTemplate = async (template) => {
    for (const item of template.items) {
      await onCreate({ text: item.text, completed: false, priority: item.priority })
    }
    setShowTemplates(false)
  }

  // Filter todos
  const today = new Date().toDateString()
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'today':
        return todo.dueDate && new Date(todo.dueDate).toDateString() === today
      case 'upcoming':
        return todo.dueDate && new Date(todo.dueDate) > new Date() && !todo.completed
      case 'completed':
        return todo.completed
      default:
        return true
    }
  })

  const pending = filteredTodos.filter(t => !t.completed)
  const completed = filteredTodos.filter(t => t.completed)

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-notion-text)] mb-1">Todos</h1>
          <p className="text-[var(--color-notion-text-light)]">Stay organized and productive</p>
        </div>
        <button
          onClick={() => setShowTemplates(true)}
          className="fab px-4 py-2 bg-[var(--color-notion-accent)] text-white text-sm rounded-lg"
        >
          📋 Templates
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-3 py-1.5 text-sm rounded-lg whitespace-nowrap transition-all ${
              filter === f.id
                ? 'bg-[var(--color-notion-text)] text-white'
                : 'bg-[var(--color-notion-hover)] text-[var(--color-notion-text-light)] hover:bg-[var(--color-notion-border)]'
            }`}
          >
            {f.icon} {f.label}
          </button>
        ))}
      </div>

      {/* Add Todo */}
      <form onSubmit={handleSubmit} className="card-3d bg-white border border-[var(--color-notion-border)] rounded-lg p-4 mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            className="flex-1 bg-transparent text-[var(--color-notion-text)] placeholder:text-[var(--color-notion-text-light)] focus:outline-none"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="text-sm bg-transparent border border-[var(--color-notion-border)] rounded px-2 py-1 text-[var(--color-notion-text-light)]"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button
            type="submit"
            className="px-4 py-1.5 bg-[var(--color-notion-accent)] text-white text-sm rounded-lg hover:opacity-90 transition-opacity"
          >
            Add
          </button>
        </div>
      </form>

      {/* Todos List */}
      {filteredTodos.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">✨</p>
          <p className="text-[var(--color-notion-text-light)]">
            {filter === 'all' ? 'No todos yet. Add one above!' : `No ${filter} todos`}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {pending.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold text-[var(--color-notion-text-light)] uppercase tracking-wider mb-3">
                To Do — {pending.length}
              </h2>
              {pending.map(todo => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onToggle={handleToggle}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                />
              ))}
            </div>
          )}
          {completed.length > 0 && filter !== 'completed' && (
            <div>
              <h2 className="text-xs font-semibold text-[var(--color-notion-text-light)] uppercase tracking-wider mb-3">
                Completed — {completed.length}
              </h2>
              {completed.map(todo => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onToggle={handleToggle}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                />
              ))}
            </div>
          )}
          {filter === 'completed' && completed.map(todo => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </div>
      )}

      {/* Templates Modal */}
      {showTemplates && (
        <TodoTemplates
          onApply={handleApplyTemplate}
          onClose={() => setShowTemplates(false)}
        />
      )}
    </div>
  )
}
