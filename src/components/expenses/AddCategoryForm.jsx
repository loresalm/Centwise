import { useState } from 'react';
import Icon from '../ui/Icon';
import { componentColors } from '../../constants/colors';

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
        style={{
          color: componentColors.AE_first_text,
          '--placeholder-color': componentColors.AE_second_text,
        }}
        className="
          w-full rounded bg-bg-primary border border-bg-tertiary
          px-3 py-2 text-sm focus:outline-none focus:border-accent-yellow
        "
      />
      {error && <p className="text-danger text-xs">{error}</p>}
      <div className="flex flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={handleSave}
          aria-label="Save"
          className="
            w-14 h-14 flex items-center justify-center
            transition-opacity hover:opacity-70 active:opacity-50
          "
        >
          <Icon src="/icons/confirm_icon_64.svg" size={28} color={componentColors.AE_confirm} alt="Save" />
        </button>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel"
          className="
            w-14 h-14 flex items-center justify-center
            transition-opacity hover:opacity-70 active:opacity-50
          "
        >
          <Icon src="/icons/cancel1_icon_64.svg" size={28} color={componentColors.AE_cancel} alt="Cancel" />
        </button>
      </div>
    </div>
  );
}
