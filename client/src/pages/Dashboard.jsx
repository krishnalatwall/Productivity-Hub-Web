export default function Dashboard({ notes, todos }) {
  const pendingTodos = todos.filter(t => !t.completed).length
  const completedTodos = todos.filter(t => t.completed).length
  const highPriority = todos.filter(t => t.priority === 'high' && !t.completed).length

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-[var(--color-notion-text)] mb-2">Good to see you! 👋</h1>
      <p className="text-[var(--color-notion-text-light)] mb-10">Here's what's happening today</p>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-10">
        <div className="card-3d bg-white border border-[var(--color-notion-border)] rounded-xl p-5">
          <p className="text-xs text-[var(--color-notion-text-light)] uppercase tracking-wide mb-2">📄 Notes</p>
          <p className="text-3xl font-bold text-[var(--color-notion-text)]">{notes.length}</p>
        </div>
        <div className="card-3d bg-white border border-[var(--color-notion-border)] rounded-xl p-5">
          <p className="text-xs text-[var(--color-notion-text-light)] uppercase tracking-wide mb-2">⏳ Pending</p>
          <p className="text-3xl font-bold text-[var(--color-notion-orange)]">{pendingTodos}</p>
        </div>
        <div className="card-3d bg-white border border-[var(--color-notion-border)] rounded-xl p-5">
          <p className="text-xs text-[var(--color-notion-text-light)] uppercase tracking-wide mb-2">🔥 High Priority</p>
          <p className="text-3xl font-bold text-[var(--color-notion-red)]">{highPriority}</p>
        </div>
        <div className="card-3d bg-white border border-[var(--color-notion-border)] rounded-xl p-5">
          <p className="text-xs text-[var(--color-notion-text-light)] uppercase tracking-wide mb-2">✅ Completed</p>
          <p className="text-3xl font-bold text-[var(--color-notion-green)]">{completedTodos}</p>
        </div>
      </div>

      {/* Recent sections */}
      <div className="grid grid-cols-2 gap-8">
        <section className="card-3d bg-white border border-[var(--color-notion-border)] rounded-xl p-6">
          <h2 className="text-sm font-semibold text-[var(--color-notion-text-light)] uppercase tracking-wider mb-4">Recent Notes</h2>
          {notes.length === 0 ? (
            <p className="text-[var(--color-notion-text-light)] text-sm py-4">No notes yet</p>
          ) : (
            <div className="space-y-2">
              {notes.slice(0, 5).map(note => (
                <div key={note._id} className="sidebar-item px-3 py-2 rounded-lg">
                  <p className="text-sm text-[var(--color-notion-text)] font-medium">📄 {note.title}</p>
                  <p className="text-xs text-[var(--color-notion-text-light)] truncate">{note.content}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card-3d bg-white border border-[var(--color-notion-border)] rounded-xl p-6">
          <h2 className="text-sm font-semibold text-[var(--color-notion-text-light)] uppercase tracking-wider mb-4">Upcoming Tasks</h2>
          {todos.filter(t => !t.completed).length === 0 ? (
            <p className="text-[var(--color-notion-text-light)] text-sm py-4">All caught up! 🎉</p>
          ) : (
            <div className="space-y-2">
              {todos.filter(t => !t.completed).slice(0, 5).map(todo => (
                <div key={todo._id} className="sidebar-item px-3 py-2 rounded-lg flex items-center gap-2">
                  <span 
                    className="w-2 h-2 rounded-full"
                    style={{ 
                      backgroundColor: todo.priority === 'high' ? 'var(--color-notion-red)' : 
                        todo.priority === 'medium' ? 'var(--color-notion-orange)' : 'var(--color-notion-green)'
                    }}
                  />
                  <span className="text-sm text-[var(--color-notion-text)]">{todo.text}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
