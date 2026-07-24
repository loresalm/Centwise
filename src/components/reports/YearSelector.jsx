import { componentColors } from '../../constants/colors';
import { reportLayout } from '../../constants/layout';

export default function YearSelector({ years, selected, onChange }) {
  const currentYear = new Date().getFullYear();
  const displayYears = years.length ? years : [currentYear];

  return (
    <select
      value={selected}
      onChange={(e) => onChange(Number(e.target.value))}
      style={{
        height: reportLayout.yearSelector.height,
        borderRadius: reportLayout.yearSelector.borderRadius,
        borderWidth: reportLayout.yearSelector.borderWidth,
        borderColor: componentColors.ER_year_selector_outline,
        fontSize: reportLayout.toggleFontSize,
        color: componentColors.ER_first_text,
      }}
      className="
        border bg-bg-secondary
        px-4 py-2 focus:outline-none transition-colors
      "
    >
      {displayYears.map((year) => (
        <option key={year} value={year}>{year}</option>
      ))}
    </select>
  );
}
