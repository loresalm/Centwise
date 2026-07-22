import Icon from './Icon';

export default function IconButton({
  src, color, size, boxSize = 80,
  alt, variant, className = '', ...props
}) {
  return (
    <button
      type="button"
      aria-label={alt}
      style={{ width: boxSize, height: boxSize }}
      className={`
        flex items-center justify-center shrink-0
        hover:opacity-70 active:opacity-50 transition-opacity
        ${className}
      `}
      {...props}
    >
      <Icon src={src} color={color} size={size} alt={alt} />
    </button>
  );
}
