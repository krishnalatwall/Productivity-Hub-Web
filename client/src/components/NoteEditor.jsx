import { useState, useEffect, useRef } from 'react'

export default function NoteEditor({ note, onSave, onDelete }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)
  const saveTimeout = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    if (note) {
      setTitle(note.title || '')
      setContent(note.content || '')
    } else {
      setTitle('')
      setContent('')
    }
  }, [note?._id])

  const autoSave = (newTitle, newContent) => {
    if (saveTimeout.current) clearTimeout(saveTimeout.current)
    saveTimeout.current = setTimeout(async () => {
      if (newTitle || newContent) {
        setSaving(true)
        await onSave({ 
          ...note, 
          title: newTitle || 'Untitled', 
          content: newContent 
        })
        setSaving(false)
      }
    }, 800)
  }

  const handleTitleChange = (e) => {
    setTitle(e.target.value)
    autoSave(e.target.value, content)
  }

  const handleContentChange = (e) => {
    setContent(e.target.value)
    autoSave(title, e.target.value)
  }

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      contentRef.current?.focus()
    }
  }

  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center text-[var(--color-notion-text-light)]">
        <div className="text-center">
          <p className="text-5xl mb-4">📝</p>
          <p>Select a note or create a new one</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 max-w-3xl mx-auto px-12 py-16">
      {/* Saving indicator */}
      <div className="h-5 mb-4">
        {saving && (
          <span className="text-xs text-[var(--color-notion-text-light)]">Saving...</span>
        )}
      </div>

      {/* Title */}
      <input
        type="text"
        value={title}
        onChange={handleTitleChange}
        onKeyDown={handleTitleKeyDown}
        placeholder="Untitled"
        className="w-full text-4xl font-bold text-[var(--color-notion-text)] placeholder:text-[var(--color-notion-border)] bg-transparent border-none outline-none mb-4"
      />

      {/* Content */}
      <textarea
        ref={contentRef}
        value={content}
        onChange={handleContentChange}
        placeholder="Start writing"
        className="w-full min-h-[60vh] text-[var(--color-notion-text)] placeholder:text-[var(--color-notion-text-light)] bg-transparent border-none outline-none resize-none leading-relaxed"
      />

      {/* Delete button */}
      {note._id && (
        <div className="fixed bottom-8 right-8">
          <button
            onClick={() => onDelete(note._id)}
            className="px-3 py-1.5 text-sm text-[var(--color-notion-red)] hover:bg-red-50 rounded transition-colors"
          >
            Delete page
          </button>
        </div>
      )}
    </div>
  )
}

