import { useState } from 'react';
import Icon from '../ui/Icon';
import { componentColors, CATEGORY_COLOR_PALETTE, DEFAULT_CUSTOM_COLOR } from '../../constants/colors';
import { addExpenseLayout } from '../../constants/layout';

export default function AddCategoryForm({ onSave, onCancel, existingNames = [], placeholder, showColorPicker = false }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(CATEGORY_COLOR_PALETTE[0] ?? DEFAULT_CUSTOM_COLOR);
  const [error, setError] = useState('');

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) { setError('Category name required'); return; }
    if (trimmed.length > 30) { setError('Max 30 characters'); return; }
    if (existingNames.some((n) => n.toLowerCase() === trimmed.toLowerCase())) {
      setError('Category already exists');
      return;
    }
    onSave(trimmed, showColorPicker ? color : undefined);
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
          fontSize: addExpenseLayout.valueFontSize,
          '--placeholder-color': componentColors.AE_second_text,
          '--entry-border': componentColors.AE_entry_outline,
          '--entry-border-focus': componentColors.AE_entry_outline_selected,
        }}
        className="
          w-full rounded bg-bg-primary border entry-box
          px-3 py-2 focus:outline-none
        "
      />
      {error && (
        <p className="text-danger" style={{ fontSize: addExpenseLayout.errorFontSize }}>{error}</p>
      )}

      {showColorPicker && (
        <div className="flex flex-wrap gap-2">
          {CATEGORY_COLOR_PALETTE.map((swatch) => (
            <button
              key={swatch}
              type="button"
              onClick={() => setColor(swatch)}
              aria-label={`Use color ${swatch}`}
              aria-pressed={color === swatch}
              style={{
                backgroundColor: swatch,
                width: 28,
                height: 28,
                outline: color === swatch ? `2px solid ${componentColors.AE_entry_outline_selected}` : 'none',
                outlineOffset: 2,
              }}
              className="shrink-0"
            />
          ))}
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            aria-label="Pick a custom color"
            style={{ width: 28, height: 28, padding: 0, border: 'none', background: 'none' }}
            className="shrink-0 cursor-pointer"
          />
        </div>
      )}

      <div
        className="flex flex-row"
        style={{ gap: addExpenseLayout.addCategoryConfirmCancel.gap, justifyContent: addExpenseLayout.addCategoryConfirmCancel.justify }}
      >
        <button
          type="button"
          onClick={handleSave}
          aria-label="Save"
          style={{
            width: addExpenseLayout.addCategoryConfirmCancel.buttonSize,
            height: addExpenseLayout.addCategoryConfirmCancel.buttonSize,
          }}
          className="
            flex items-center justify-center
            transition-opacity hover:opacity-70 active:opacity-50
          "
        >
          <Icon
            src="/icons/confirm_icon_64.svg"
            size={addExpenseLayout.addCategoryConfirmCancel.iconSize}
            color={componentColors.AE_confirm}
            alt="Save"
          />
        </button>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel"
          style={{
            width: addExpenseLayout.addCategoryConfirmCancel.buttonSize,
            height: addExpenseLayout.addCategoryConfirmCancel.buttonSize,
          }}
          className="
            flex items-center justify-center
            transition-opacity hover:opacity-70 active:opacity-50
          "
        >
          <Icon
            src="/icons/cancel1_icon_64.svg"
            size={addExpenseLayout.addCategoryConfirmCancel.iconSize}
            color={componentColors.AE_cancel}
            alt="Cancel"
          />
        </button>
      </div>
    </div>
  );
}
