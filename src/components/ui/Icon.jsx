import { colors } from '../../constants/colors';

function sizeFromSrc(src) {
  const match = src.match(/_(\d+)\.svg$/);
  return match ? Number(match[1]) : 24;
}

export default function Icon({ src, color = colors.text.primary, size, alt, className = '' }) {
  const resolvedSize = size ?? sizeFromSrc(src);
  return (
    <span
      role="img"
      aria-label={alt}
      className={className}
      style={{
        display: 'inline-block',
        width: resolvedSize,
        height: resolvedSize,
        flexShrink: 0,
        backgroundColor: color,
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
    />
  );
}
