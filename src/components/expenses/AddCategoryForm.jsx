import { useState } from 'react';

export default function AddCategoryForm({ onSave, onCancel, existingNames = [], placeholder }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) { setError('Category name required'); return; }
    if (trimmed.length > 30) { setError('Max 30 characters'); return; }
    if (existingNames.some((n) => n.toLowerCase() === trimmed.toLowerCase())) {
      setError('Category already exists');
      return;
    }
    onSave(trimmed);
  };

  return (
    <div className="mt-2 p-3 bg-surface-elevated rounded-xl border border-surface-border">
      <input
        type="text"
        value={name}
        onChange={(e) => { setName(e.target.value); setError(''); }}
        onKeyDown={(e) => e.key === 'Enter' && handleSave()}
        placeholder={placeholder ?? 'Category name'}
        maxLength={30}
        autoFocus
        className="
          w-full bg-surface-input border border-surface-border rounded-lg
          px-3 py-2 text-white text-sm focus:outline-none focus:border-brand-yellow
        "
      />
      {error && <p className="text-brand-red text-xs mt-1">{error}</p>}
      <div className="flex gap-2 mt-2">
        <button
          type="button"
          onClick={handleSave}
          className="bg-brand-green text-white px-4 py-2 rounded-lg text-sm font-medium hover:brightness-110"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium border border-surface-border hover:bg-gray-900"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
