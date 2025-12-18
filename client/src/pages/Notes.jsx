import NoteEditor from '../components/NoteEditor'

export default function Notes({ notes, selectedNoteId, onCreate, onUpdate, onDelete }) {
  const selectedNote = notes.find(n => n._id === selectedNoteId) || 
    (notes.length === 0 ? { title: '', content: '' } : null)

  const handleSave = async (note) => {
    if (note._id) {
      await onUpdate(note._id, note)
    } else {
      await onCreate(note)
    }
  }

  return (
    <div className="min-h-screen">
      <NoteEditor
        note={selectedNote}
        onSave={handleSave}
        onDelete={onDelete}
      />
    </div>
  )
}
