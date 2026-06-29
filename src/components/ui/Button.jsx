const VARIANTS = {
  primary: 'bg-brand-yellow text-gray-900 hover:brightness-110',
  purple: 'bg-brand-purple text-white hover:brightness-110',
  success: 'bg-brand-green text-white hover:brightness-110',
  danger: 'bg-brand-red text-white hover:brightness-110',
  cancel: 'bg-black text-white border border-surface-border hover:bg-gray-900',
  ghost: 'bg-surface-card text-white border border-surface-border hover:bg-surface-elevated',
};

export default function Button({ children, variant = 'primary', className = '', disabled, ...props }) {
  return (
    <button
      disabled={disabled}
      className={`
        flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold
        min-h-[48px] transition-all duration-150 select-none
        disabled:opacity-50 disabled:cursor-not-allowed
        ${VARIANTS[variant] ?? VARIANTS.primary} ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
