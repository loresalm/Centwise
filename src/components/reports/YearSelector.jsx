export default function YearSelector({ years, selected, onChange }) {
  const currentYear = new Date().getFullYear();
  const displayYears = years.length ? years : [currentYear];

  return (
    <select
      value={selected}
      onChange={(e) => onChange(Number(e.target.value))}
      className="
        bg-surface-elevated border border-surface-border text-white
        rounded-xl px-4 py-2 min-h-[44px] focus:outline-none
        focus:border-brand-yellow transition-colors
      "
    >
      {displayYears.map((year) => (
        <option key={year} value={year}>{year}</option>
      ))}
    </select>
  );
}
