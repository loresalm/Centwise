import IconButton from './IconButton';
import Icon from './Icon';

export default function PageHeader({ title, titleIcon, titleAlt, onBack }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-24 bg-bg-primary border-b border-bg-tertiary flex items-center gap-2 px-2 z-10">
      <IconButton
        onClick={onBack}
        src="/icons/back2_icon_64.svg"
        color="#ffd700"
        boxSize={76}
        alt="Go back"
      />
      <h1 className="flex-1 flex items-center justify-center gap-2 text-center text-xl font-bold text-text-primary truncate px-2">
        {titleIcon ? (
          <Icon src={titleIcon} size={120} color="#f0f0f0" alt={titleAlt ?? title} />
        ) : (
          title
        )}
      </h1>
      <div className="w-[76px] h-[76px] flex items-center justify-center shrink-0">
        <Icon src="/icons/logo2_icon_128.svg" size={64} color="#ffd700" alt="Centwise" />
      </div>
    </header>
  );
}
