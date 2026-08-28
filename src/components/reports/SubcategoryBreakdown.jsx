import { getSubcategoryBreakdown } from '../../utils/chartHelpers';
import { formatCHF } from '../../utils/formatCurrency';
import { DEFAULT_CUSTOM_COLOR, componentColors } from '../../constants/colors';
import { reportLayout } from '../../constants/layout';

export default function SubcategoryBreakdown({ expenses, monthIdx, category, onClose, categoryColors = {} }) {
  const { breakdown, total } = getSubcategoryBreakdown(expenses, monthIdx, category);
  const entries = Object.entries(breakdown).sort(([, a], [, b]) => b - a);
  const catColor = categoryColors[category] ?? DEFAULT_CUSTOM_COLOR;

  return (
    <div
      className="bg-bg-secondary border"
      style={{
        padding: reportLayout.breakdownBox.padding,
        borderRadius: reportLayout.breakdownBox.borderRadius,
        borderWidth: reportLayout.breakdownBox.borderWidth,
        borderColor: componentColors.ER_breakdown_outline,
      }}
    >
      <div className="flex justify-between items-center mb-1">
        <h3 className="font-bold" style={{ color: componentColors.ER_first_text, fontSize: reportLayout.breakdownTitleFontSize }}>
          {category}
        </h3>
        <button
          onClick={onClose}
          className="rounded hover:brightness-90 w-8 h-8 flex items-center justify-center transition-colors"
          style={{ color: componentColors.ER_first_text }}
          aria-label="Close breakdown"
        >
          ✕
        </button>
      </div>
      <p className="font-semibold mb-3" style={{ color: componentColors.ER_first_text, fontSize: reportLayout.breakdownRowFontSize }}>
        Total: {formatCHF(total)}
      </p>

      {entries.length === 0 ? (
        <p style={{ color: componentColors.ER_second_text, fontSize: reportLayout.labelFontSize }}>No data</p>
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map(([sub, amount]) => {
            const pct = total > 0 ? Math.round((amount / total) * 100) : 0;
            return (
              <div key={sub}>
                <div className="flex justify-between items-center">
                  <span style={{ color: componentColors.ER_first_text, fontSize: reportLayout.breakdownRowFontSize }}>{sub}</span>
                  <div className="text-right">
                    <span className="font-medium" style={{ color: componentColors.ER_first_text, fontSize: reportLayout.breakdownRowFontSize }}>
                      {formatCHF(amount)}
                    </span>
                    <span className="ml-2" style={{ color: componentColors.ER_second_text, fontSize: reportLayout.breakdownPctFontSize }}>
                      {pct}%
                    </span>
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
