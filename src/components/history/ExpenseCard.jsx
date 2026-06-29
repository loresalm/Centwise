import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { deleteExpense } from '../../firebase/expenseService';
import { formatDate } from '../../utils/formatDate';

export default function ExpenseCard({ expense, onRefresh }) {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const date = expense.date?.toDate ? expense.date.toDate() : new Date(expense.date);
  const isCHF = expense.currency === 'CHF' || !expense.currency;

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteExpense(currentUser.uid, expense.id);
      onRefresh();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="bg-surface-card rounded-2xl p-4 border border-surface-border">
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold truncate">{expense.title}</p>
          <p className="text-brand-yellow font-medium text-sm mt-0.5">
            {expense.amount} {expense.currency ?? 'CHF'}
            {!isCHF && expense.amountInCHF != null && (
              <span className="text-gray-500 font-normal ml-1">
                ({expense.amountInCHF.toFixed(2)} CHF)
              </span>
            )}
          </p>
          <p className="text-gray-500 text-xs mt-1">{formatDate(date)}</p>
          <p className="text-gray-600 text-xs">
            {expense.mainCategory} › {expense.subCategory}
          </p>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => navigate('/edit', { state: { expense } })}
            className="
              w-10 h-10 bg-surface-elevated border border-surface-border rounded-xl
              text-brand-yellow flex items-center justify-center
              hover:bg-surface-card transition-colors text-sm
            "
            aria-label="Edit expense"
          >
            ✏️
          </button>
          <button
            onClick={() => setShowConfirm(true)}
            className="
              w-10 h-10 bg-brand-red rounded-xl text-white flex items-center justify-center
              hover:brightness-110 transition-colors font-bold text-lg
            "
            aria-label="Delete expense"
          >
            −
          </button>
        </div>
      </div>

      {showConfirm && (
        <div className="mt-3 pt-3 border-t border-surface-border">
          <p className="text-gray-300 text-sm mb-3">
            Delete this expense? This cannot be undone.
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="bg-brand-green text-white px-5 py-2 rounded-xl text-sm font-semibold hover:brightness-110 disabled:opacity-50"
            >
              {deleting ? 'Deleting…' : 'Confirm'}
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              className="bg-black text-white px-5 py-2 rounded-xl text-sm font-semibold border border-surface-border hover:bg-gray-900"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
