import { componentColors } from '../../constants/colors';

export default function Input({ label, error, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium" style={{ color: componentColors.AE_first_text }}>
          {label}
        </label>
      )}
      <input
        style={{
          color: componentColors.AE_first_text,
          '--placeholder-color': componentColors.AE_second_text,
        }}
        className={`
          bg-bg-secondary border rounded px-3.5 py-3 min-h-[48px]
          focus:outline-none transition-colors
          ${error ? 'border-danger' : 'border-bg-tertiary focus:border-accent-yellow'}
          ${className}
        `}
        {...props}
      />
      {error && <span className="text-danger text-xs">{error}</span>}
    </div>
  );
}
