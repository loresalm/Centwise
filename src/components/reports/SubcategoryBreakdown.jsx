import { getSubcategoryBreakdown } from '../../utils/chartHelpers';
import { formatCHF } from '../../utils/formatCurrency';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function SubcategoryBreakdown({ expenses, monthIdx, category, onClose }) {
  const { breakdown, total } = getSubcategoryBreakdown(expenses, monthIdx, category);
  const entries = Object.entries(breakdown).sort(([, a], [, b]) => b - a);

  return (
    <div className="bg-bg-secondary p-4 border border-bg-tertiary rounded">
      <div className="flex justify-between items-center mb-1">
        <h3 className="text-text-primary font-bold">{category}</h3>
        <button
          onClick={onClose}
          className="rounded text-accent-yellow hover:brightness-90 w-8 h-8 flex items-center justify-center transition-colors"
          aria-label="Close breakdown"
        >
          ✕
        </button>
      </div>
      <p className="text-text-secondary text-xs mb-3">
        {monthIdx !== null ? MONTHS[monthIdx] : 'Full Year'}
      </p>
      <p className="text-accent-yellow font-semibold text-sm mb-3">
        Total: {formatCHF(total)}
      </p>

      {entries.length === 0 ? (
        <p className="text-text-secondary text-sm">No data</p>
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map(([sub, amount]) => {
            const pct = total > 0 ? Math.round((amount / total) * 100) : 0;
            return (
              <div key={sub}>
                <div className="flex justify-between items-center">
                  <span className="text-text-primary text-sm">{sub}</span>
                  <div className="text-right">
                    <span className="text-text-primary text-sm font-medium">{formatCHF(amount)}</span>
                    <span className="text-text-secondary text-xs ml-2">{pct}%</span>
                  </div>
                </div>
                <div className="mt-1 h-1 rounded bg-bg-tertiary overflow-hidden">
                  <div
                    className="h-full bg-accent-yellow"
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
