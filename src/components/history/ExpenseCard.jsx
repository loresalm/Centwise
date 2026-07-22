import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { deleteExpense } from '../../firebase/expenseService';
import { formatDate } from '../../utils/formatDate';
import IconButton from '../ui/IconButton';
import Icon from '../ui/Icon';
import { componentColors } from '../../constants/colors';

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
          <p className="font-bold truncate" style={{ color: componentColors.EH_first_text }}>{expense.title}</p>
          <p className="font-medium text-sm mt-0.5" style={{ color: componentColors.EH_second_text }}>
            {expense.amount} {expense.currency ?? 'CHF'}
            {!isCHF && expense.amountInCHF != null && (
              <span className="font-normal ml-1" style={{ color: componentColors.EH_third_text }}>
                ({expense.amountInCHF.toFixed(2)} CHF)
              </span>
            )}
          </p>
          <p className="text-xs mt-1" style={{ color: componentColors.EH_third_text }}>{formatDate(date)}</p>
          <p className="text-xs" style={{ color: componentColors.EH_third_text }}>
            {expense.mainCategory} › {expense.subCategory}
          </p>
        </div>

        <div className="flex gap-2 shrink-0">
          <IconButton
            onClick={() => navigate('/edit', { state: { expense } })}
            src="/icons/edit1_icon_64.svg"
            color={componentColors.EH_edit}
            alt="Edit expense"
          />
          <IconButton
            onClick={() => setShowConfirm(true)}
            src="/icons/cancel1_icon_64.svg"
            color={componentColors.EH_delete}
            variant="danger"
            alt="Delete expense"
          />
        </div>
      </div>

      {showConfirm && (
        <div className="mt-3 pt-3 border-t border-bg-tertiary">
          <p className="text-sm mb-3" style={{ color: componentColors.EH_first_text }}>
            Delete this expense? This cannot be undone.
          </p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={handleDelete}
              disabled={deleting}
              aria-label="Confirm delete"
              className="h-12 w-12 flex items-center justify-center transition-opacity hover:opacity-70 active:opacity-50 disabled:opacity-50"
            >
              {deleting ? (
                <span className="text-sm font-medium" style={{ color: componentColors.EH_confirm_delete }}>
                  Deleting…
                </span>
              ) : (
                <Icon src="/icons/confirm_icon_64.svg" size={55} color={componentColors.EH_confirm_delete} alt="Confirm delete" />
              )}
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              aria-label="Cancel"
              className="h-12 w-12 flex items-center justify-center transition-opacity hover:opacity-70 active:opacity-50"
            >
              <Icon src="/icons/cancel1_icon_64.svg" size={50} color={componentColors.EH_cancel_delete} alt="Cancel" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
