import { useNavigate, useLocation } from 'react-router-dom';
import { Timestamp } from 'firebase/firestore';
import { useAuth } from '../../hooks/useAuth';
import { updateExpense } from '../../firebase/expenseService';
import { toLocalDateString } from '../../utils/formatDate';
import ExpenseForm from './ExpenseForm';

// Firestore Timestamps lose their prototype when serialized through React Router state.
// They become plain objects { seconds, nanoseconds } — handle all three cases here.
function parseDateField(dateField) {
  if (!dateField) return new Date();
  if (typeof dateField.toDate === 'function') return dateField.toDate();
  if (typeof dateField.seconds === 'number') return new Date(dateField.seconds * 1000);
  return new Date(dateField);
}

export default function EditExpensePage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { currentUser } = useAuth();

  const expense = state?.expense;
  if (!expense) {
    navigate('/history', { replace: true });
    return null;
  }

  const date = parseDateField(expense.date);

  const initialValues = {
    title: expense.title,
    amount: String(expense.amount),
    currency: expense.currency ?? 'CHF',
    date: toLocalDateString(date),
    mainCategory: expense.mainCategory,
    subCategory: expense.subCategory,
  };

  const handleSubmit = async (data) => {
    await updateExpense(currentUser.uid, expense.id, {
      ...data,
      date: Timestamp.fromDate(data.date),
    });
    navigate('/history', { replace: true });
  };

  return (
    <div className="min-h-screen bg-surface-bg p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Edit Expense</h1>
      <div className="max-w-md mx-auto">
        <ExpenseForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/history')}
          submitLabel="Update"
        />
      </div>
    </div>
  );
}
