import { useState } from 'react';
import Icon from '../ui/Icon';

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
    <div className="mt-2 p-3 rounded bg-bg-secondary border border-bg-tertiary flex flex-col gap-2">
      <input
        type="text"
        value={name}
        onChange={(e) => { setName(e.target.value); setError(''); }}
        onKeyDown={(e) => e.key === 'Enter' && handleSave()}
        placeholder={placeholder ?? 'Category name'}
        maxLength={30}
        autoFocus
        className="
          w-full rounded bg-bg-primary border border-bg-tertiary
          px-3 py-2 text-text-primary text-sm focus:outline-none focus:border-accent-yellow
        "
      />
      {error && <p className="text-danger text-xs">{error}</p>}
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={handleSave}
          aria-label="Save"
          className="rounded bg-success h-10 flex items-center justify-center hover:bg-success-dark"
        >
          <Icon src="/icons/confirm_icon_64.svg" size={20} color="#0f0f0f" alt="Save" />
        </button>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel"
          className="rounded bg-bg-secondary h-10 flex items-center justify-center border border-bg-tertiary hover:border-text-secondary"
        >
          <Icon src="/icons/cancel1_icon_64.svg" size={20} color="#f0f0f0" alt="Cancel" />
        </button>
      </div>
    </div>
  );
}
