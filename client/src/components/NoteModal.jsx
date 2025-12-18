import { useState, useEffect } from 'react'

export default function NoteModal({ note, onSave, onClose }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    if (note) {
      setTitle(note.title)
      setContent(note.content)
    }
  }, [note])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...note, title, content })
  }

  return (
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className="bg-white border border-[var(--color-notion-border)] rounded-lg p-6 w-full max-w-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-medium text-[var(--color-notion-text)] mb-4">
          {note?._id ? 'Edit Note' : 'New Note'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Untitled"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent border-b border-[var(--color-notion-border)] px-0 py-2 text-xl font-medium text-[var(--color-notion-text)] placeholder:text-[var(--color-notion-text-light)] focus:outline-none focus:border-[var(--color-notion-accent)]"
            required
          />
          <textarea
            placeholder="Start writing..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            className="w-full bg-transparent border border-[var(--color-notion-border)] rounded-md px-3 py-2 text-sm text-[var(--color-notion-text)] placeholder:text-[var(--color-notion-text-light)] focus:outline-none focus:border-[var(--color-notion-accent)] resize-none"
            required
          />
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-sm text-[var(--color-notion-text-light)] hover:bg-[var(--color-notion-hover)] rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 text-sm bg-[var(--color-notion-accent)] text-white rounded hover:opacity-90 transition-opacity"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
