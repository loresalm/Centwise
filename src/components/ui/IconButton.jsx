import Icon from './Icon';

const HOVER_BORDER = {
  neutral: 'hover:border-accent-yellow',
  danger: 'hover:border-danger',
};

export default function IconButton({
  src, color, size, boxSize = 80,
  alt, variant = 'neutral', className = '', ...props
}) {
  return (
    <button
      type="button"
      aria-label={alt}
      style={{ width: boxSize, height: boxSize }}
      className={`
        flex items-center justify-center shrink-0 rounded
        bg-bg-secondary border-2 border-bg-tertiary
        ${HOVER_BORDER[variant] ?? HOVER_BORDER.neutral}
        active:bg-bg-tertiary transition-colors
        ${className}
      `}
      {...props}
    >
      <Icon src={src} color={color} size={size} alt={alt} />
    </button>
  );
}
