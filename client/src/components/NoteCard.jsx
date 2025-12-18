export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="bg-white border border-[var(--color-notion-border)] rounded-lg p-4 hover:bg-[var(--color-notion-hover)] transition-colors cursor-pointer group">
      <h4 className="font-medium text-[var(--color-notion-text)] mb-2">{note.title}</h4>
      <p className="text-[var(--color-notion-text-light)] text-sm line-clamp-3">{note.content}</p>
      <div className="flex gap-3 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(note) }}
          className="text-xs text-[var(--color-notion-accent)] hover:underline"
        >
          Edit
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(note._id) }}
          className="text-xs text-[var(--color-notion-red)] hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
