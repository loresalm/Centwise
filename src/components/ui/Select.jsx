export default function Select({ label, error, children, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium text-text-primary">{label}</label>}
      <select
        className={`
          bg-bg-secondary border rounded px-3.5 py-3 text-text-primary min-h-[48px]
          focus:outline-none transition-colors appearance-none
          ${error ? 'border-danger' : 'border-bg-tertiary focus:border-accent-yellow'}
          ${className}
        `}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-danger text-xs">{error}</span>}
    </div>
  );
}
