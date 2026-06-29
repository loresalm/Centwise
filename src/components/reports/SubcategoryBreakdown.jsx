import { getSubcategoryBreakdown } from '../../utils/chartHelpers';
import { formatCHF } from '../../utils/formatCurrency';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function SubcategoryBreakdown({ expenses, monthIdx, category, onClose }) {
  const { breakdown, total } = getSubcategoryBreakdown(expenses, monthIdx, category);
  const entries = Object.entries(breakdown).sort(([, a], [, b]) => b - a);

  return (
    <div className="bg-surface-card rounded-2xl p-4 border border-surface-border">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-white font-bold">{category}</h3>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-white w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-elevated transition-colors"
          aria-label="Close breakdown"
        >
          ✕
        </button>
      </div>
      <p className="text-gray-500 text-xs mb-3">
        {monthIdx !== null ? MONTHS[monthIdx] : 'Full Year'}
      </p>
      <p className="text-brand-yellow font-semibold text-sm mb-3">
        Total: {formatCHF(total)}
      </p>

      {entries.length === 0 ? (
        <p className="text-gray-600 text-sm">No data</p>
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map(([sub, amount]) => {
            const pct = total > 0 ? Math.round((amount / total) * 100) : 0;
            return (
              <div key={sub}>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 text-sm">{sub}</span>
                  <div className="text-right">
                    <span className="text-white text-sm font-medium">{formatCHF(amount)}</span>
                    <span className="text-gray-600 text-xs ml-2">{pct}%</span>
                  </div>
                </div>
                <div className="mt-1 h-1 bg-surface-elevated rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-purple rounded-full"
                    style={{ width: `${pct}%` }}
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
