import { componentColors } from '../../constants/colors';
import { addExpenseLayout } from '../../constants/layout';

const CURRENCIES = ['CHF', 'EUR', 'USD', 'GBP'];

export default function CurrencySelect({ value, onChange }) {
  return (
    <div className="flex flex-col gap-1 w-28 shrink-0">
      <label
        className="font-medium"
        style={{ color: componentColors.AE_first_text, fontSize: addExpenseLayout.labelFontSize }}
      >
        Currency
      </label>
      <select
        value={value}
        onChange={onChange}
        style={{
          color: componentColors.AE_first_text,
          fontSize: addExpenseLayout.valueFontSize,
          '--entry-border': componentColors.AE_entry_outline,
          '--entry-border-focus': componentColors.AE_entry_outline_selected,
        }}
        className="
          rounded bg-bg-secondary border entry-box px-3 py-3
          min-h-[48px] focus:outline-none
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
