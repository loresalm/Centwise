import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { deleteExpense } from '../../firebase/expenseService';
import { formatDate } from '../../utils/formatDate';
import IconButton from '../ui/IconButton';
import Icon from '../ui/Icon';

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
    <div className="bg-bg-secondary p-3.5 border border-bg-tertiary rounded">
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-text-primary font-bold truncate">{expense.title}</p>
          <p className="text-accent-yellow font-medium text-sm mt-0.5">
            {expense.amount} {expense.currency ?? 'CHF'}
            {!isCHF && expense.amountInCHF != null && (
              <span className="text-text-secondary font-normal ml-1">
                ({expense.amountInCHF.toFixed(2)} CHF)
              </span>
            )}
          </p>
          <p className="text-text-secondary text-xs mt-1">{formatDate(date)}</p>
          <p className="text-text-secondary text-xs">
            {expense.mainCategory} › {expense.subCategory}
          </p>
        </div>

        <div className="flex gap-2 shrink-0">
          <IconButton
            onClick={() => navigate('/edit', { state: { expense } })}
            src="/icons/edit1_icon_64.svg"
            color="#ffd700"
            alt="Edit expense"
          />
          <IconButton
            onClick={() => setShowConfirm(true)}
            src="/icons/cancel1_icon_64.svg"
            color="#ef4444"
            variant="danger"
            alt="Delete expense"
          />
        </div>
      </div>

      {showConfirm && (
        <div className="mt-3 pt-3 border-t border-bg-tertiary">
          <p className="text-text-primary text-sm mb-3">
            Delete this expense? This cannot be undone.
          </p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={handleDelete}
              disabled={deleting}
              aria-label="Confirm delete"
              className="rounded bg-success h-12 w-12 flex items-center justify-center hover:bg-success-dark disabled:opacity-50"
            >
              {deleting ? (
                <span className="text-bg-primary text-sm font-medium">Deleting…</span>
              ) : (
                <Icon src="/icons/confirm_icon_64.svg" size={55} color="#0f0f0f" alt="Confirm delete" />
              )}
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              aria-label="Cancel"
              className="rounded bg-bg-secondary h-12 w-12 flex items-center justify-center border border-bg-tertiary hover:border-text-secondary"
            >
              <Icon src="/icons/cancel1_icon_64.svg" size={50} color="#f0f0f0" alt="Cancel" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
