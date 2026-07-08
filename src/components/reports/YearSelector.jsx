export default function YearSelector({ years, selected, onChange }) {
  const currentYear = new Date().getFullYear();
  const displayYears = years.length ? years : [currentYear];

  return (
    <select
      value={selected}
      onChange={(e) => onChange(Number(e.target.value))}
      className="
        rounded bg-bg-secondary border border-bg-tertiary text-text-primary
        px-4 py-2 min-h-[44px] focus:outline-none
        focus:border-accent-yellow transition-colors
      "
    >
      {displayYears.map((year) => (
        <option key={year} value={year}>{year}</option>
      ))}
    </select>
  );
}
