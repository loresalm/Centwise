import { getSubcategoryBreakdown } from '../../utils/chartHelpers';
import { formatCHF } from '../../utils/formatCurrency';
import { CATEGORY_COLORS, DEFAULT_CUSTOM_COLOR, componentColors } from '../../constants/colors';

export default function SubcategoryBreakdown({ expenses, monthIdx, category, onClose }) {
  const { breakdown, total } = getSubcategoryBreakdown(expenses, monthIdx, category);
  const entries = Object.entries(breakdown).sort(([, a], [, b]) => b - a);
  const catColor = CATEGORY_COLORS[category] ?? DEFAULT_CUSTOM_COLOR;

  return (
    <div className="bg-bg-secondary p-4 border border-bg-tertiary rounded">
      <div className="flex justify-between items-center mb-1">
        <h3 className="font-bold" style={{ color: componentColors.ER_first_text }}>{category}</h3>
        <button
          onClick={onClose}
          className="rounded hover:brightness-90 w-8 h-8 flex items-center justify-center transition-colors"
          style={{ color: componentColors.ER_first_text }}
          aria-label="Close breakdown"
        >
          ✕
        </button>
      </div>
      <p className="font-semibold text-sm mb-3" style={{ color: componentColors.ER_first_text }}>
        Total: {formatCHF(total)}
      </p>

      {entries.length === 0 ? (
        <p className="text-sm" style={{ color: componentColors.ER_second_text }}>No data</p>
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map(([sub, amount]) => {
            const pct = total > 0 ? Math.round((amount / total) * 100) : 0;
            return (
              <div key={sub}>
                <div className="flex justify-between items-center">
                  <span className="text-sm" style={{ color: componentColors.ER_first_text }}>{sub}</span>
                  <div className="text-right">
                    <span className="text-sm font-medium" style={{ color: componentColors.ER_first_text }}>
                      {formatCHF(amount)}
                    </span>
                    <span className="text-xs ml-2" style={{ color: componentColors.ER_second_text }}>{pct}%</span>
                  </div>
                </div>
                <div className="mt-1 h-1 rounded bg-bg-tertiary overflow-hidden">
                  <div
                    className="h-full"
                    style={{ width: `${pct}%`, backgroundColor: catColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
