import { componentColors } from '../../constants/colors';

const CURRENCIES = ['CHF', 'EUR', 'USD', 'GBP'];

export default function CurrencySelect({ value, onChange }) {
  return (
    <div className="flex flex-col gap-1 w-28 shrink-0">
      <label className="text-sm font-medium" style={{ color: componentColors.AE_first_text }}>
        Currency
      </label>
      <select
        value={value}
        onChange={onChange}
        style={{ color: componentColors.AE_first_text }}
        className="
          rounded bg-bg-secondary border border-bg-tertiary px-3 py-3
          min-h-[48px] focus:outline-none focus:border-accent-yellow
          transition-colors appearance-none text-center
        "
      >
        {CURRENCIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}
