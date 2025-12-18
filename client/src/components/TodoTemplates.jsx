import { todoTemplates } from '../utils/todoTemplates'

export default function TodoTemplates({ onApply, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className="glass bg-white border border-[var(--color-notion-border)] rounded-xl p-6 w-full max-w-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold text-[var(--color-notion-text)] mb-2">Templates</h2>
        <p className="text-sm text-[var(--color-notion-text-light)] mb-6">
          Choose a template to quickly add tasks
        </p>

        <div className="grid grid-cols-2 gap-4">
          {todoTemplates.map(template => (
            <button
              key={template.id}
              onClick={() => onApply(template)}
              className="card-3d text-left bg-white border border-[var(--color-notion-border)] rounded-lg p-4 hover:border-[var(--color-notion-accent)]"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{template.icon}</span>
                <div>
                  <h3 className="font-medium text-[var(--color-notion-text)]">{template.name}</h3>
                  <p className="text-xs text-[var(--color-notion-text-light)]">{template.description}</p>
                </div>
              </div>
              <p className="text-xs text-[var(--color-notion-text-light)]">
                {template.items.length} tasks
              </p>
            </button>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-[var(--color-notion-text-light)] hover:text-[var(--color-notion-text)]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

