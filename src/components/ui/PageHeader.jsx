import { headerLayout } from '../../constants/layout';

export default function PageHeader({ left, center, right }) {
  return (
    <header
      className="fixed top-0 left-0 right-0 bg-bg-primary border-b border-bg-tertiary flex items-center z-10"
      style={{
        height: headerLayout.height,
        gap: headerLayout.gap,
        paddingLeft: headerLayout.paddingX,
        paddingRight: headerLayout.paddingX,
      }}
    >
      <div
        className="flex items-center justify-center shrink-0"
        style={{ width: headerLayout.sideSize, height: headerLayout.sideSize }}
      >
        {left}
      </div>
      <div className="flex-1 flex items-center justify-center gap-2 text-center truncate px-2">
        {center}
      </div>
      <div
        className="flex items-center justify-center shrink-0"
        style={{ width: headerLayout.sideSize, height: headerLayout.sideSize }}
      >
        {right}
      </div>
    </header>
  );
}
