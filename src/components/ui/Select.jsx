import { componentColors } from '../../constants/colors';
import { addExpenseLayout } from '../../constants/layout';

export default function Select({ label, error, children, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          className="font-medium"
          style={{ color: componentColors.AE_first_text, fontSize: addExpenseLayout.labelFontSize }}
        >
          {label}
        </label>
      )}
      <select
        style={{
          color: componentColors.AE_first_text,
          fontSize: addExpenseLayout.valueFontSize,
          '--entry-border': componentColors.AE_entry_outline,
          '--entry-border-focus': componentColors.AE_entry_outline_selected,
        }}
        className={`
          bg-bg-secondary border rounded px-3.5 py-3 min-h-[48px]
          focus:outline-none transition-colors appearance-none
          ${error ? 'border-danger' : 'entry-box'}
          ${className}
        `}
        {...props}
      >
        {children}
      </select>
      {error && (
        <span className="text-danger" style={{ fontSize: addExpenseLayout.errorFontSize }}>
          {error}
        </span>
      )}
    </div>
  );
}
