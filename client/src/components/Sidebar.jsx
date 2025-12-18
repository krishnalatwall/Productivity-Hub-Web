import { useState } from 'react'

export default function Sidebar({ activeTab, setActiveTab, notes, selectedNoteId, onSelectNote, onNewNote, user }) {
  const [collapsed, setCollapsed] = useState(false)
  const [notesExpanded, setNotesExpanded] = useState(true)

  return (
    <aside 
      className={`fixed left-0 top-0 h-full bg-[var(--color-notion-sidebar)] border-r border-[var(--color-notion-border)] transition-all duration-300 ${
        collapsed ? 'w-14' : 'w-60'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-[var(--color-notion-border)]">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-[var(--color-notion-accent)] to-[var(--color-notion-purple)] flex items-center justify-center text-white text-xs font-bold">
              {user?.name?.[0]?.toUpperCase() || 'T'}
            </div>
            <span className="text-sm font-medium text-[var(--color-notion-text)] truncate">
              {user?.name || 'Tracker'}
            </span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded hover:bg-[var(--color-notion-hover)] text-[var(--color-notion-text-light)]"
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-2 space-y-0.5">
        {/* Dashboard */}
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`sidebar-item w-full text-left px-3 py-1.5 rounded-md text-sm flex items-center gap-2 ${
            activeTab === 'dashboard'
              ? 'bg-[var(--color-notion-hover)] text-[var(--color-notion-text)]'
              : 'text-[var(--color-notion-text-light)]'
          }`}
        >
          <span>🏠</span>
          {!collapsed && <span>Dashboard</span>}
        </button>

        {/* Notes Section */}
        <div>
          <button
            onClick={() => { setActiveTab('notes'); setNotesExpanded(!notesExpanded) }}
            className={`sidebar-item w-full text-left px-3 py-1.5 rounded-md text-sm flex items-center justify-between ${
              activeTab === 'notes'
                ? 'bg-[var(--color-notion-hover)] text-[var(--color-notion-text)]'
                : 'text-[var(--color-notion-text-light)]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span>📄</span>
              {!collapsed && <span>Notes</span>}
            </div>
            {!collapsed && (
              <span className="text-xs">{notesExpanded ? '▾' : '▸'}</span>
            )}
          </button>
          
          {/* Nested Notes List */}
          {!collapsed && notesExpanded && activeTab === 'notes' && (
            <div className="ml-5 mt-1 space-y-0.5">
              <button
                onClick={onNewNote}
                className="sidebar-item w-full text-left px-2 py-1 rounded text-xs text-[var(--color-notion-accent)] hover:bg-[var(--color-notion-hover)] flex items-center gap-1"
              >
                <span>+</span> New page
              </button>
              {notes?.slice(0, 8).map(note => (
                <button
                  key={note._id}
                  onClick={() => onSelectNote(note._id)}
                  className={`sidebar-item w-full text-left px-2 py-1 rounded text-xs truncate ${
                    selectedNoteId === note._id
                      ? 'bg-[var(--color-notion-hover)] text-[var(--color-notion-text)]'
                      : 'text-[var(--color-notion-text-light)]'
                  }`}
                >
                  {note.title || 'Untitled'}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Todos */}
        <button
          onClick={() => setActiveTab('todos')}
          className={`sidebar-item w-full text-left px-3 py-1.5 rounded-md text-sm flex items-center gap-2 ${
            activeTab === 'todos'
              ? 'bg-[var(--color-notion-hover)] text-[var(--color-notion-text)]'
              : 'text-[var(--color-notion-text-light)]'
          }`}
        >
          <span>☑️</span>
          {!collapsed && <span>Todos</span>}
        </button>
      </nav>
    </aside>
  )
}
