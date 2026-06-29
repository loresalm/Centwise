export default function Select({ label, error, children, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium text-gray-300">{label}</label>}
      <select
        className={`
          bg-surface-input border rounded-xl px-4 py-3 text-white min-h-[48px]
          focus:outline-none transition-colors appearance-none
          ${error ? 'border-brand-red' : 'border-surface-border focus:border-brand-yellow'}
          ${className}
        `}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-brand-red text-xs">{error}</span>}
    </div>
  );
}
