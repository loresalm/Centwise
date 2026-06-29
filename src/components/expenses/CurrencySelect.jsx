const CURRENCIES = ['CHF', 'EUR', 'USD', 'GBP'];

export default function CurrencySelect({ value, onChange }) {
  return (
    <div className="flex flex-col gap-1 w-28 shrink-0">
      <label className="text-sm font-medium text-gray-300">Currency</label>
      <select
        value={value}
        onChange={onChange}
        className="
          bg-surface-input border border-surface-border rounded-xl px-3 py-3
          text-white min-h-[48px] focus:outline-none focus:border-brand-yellow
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
