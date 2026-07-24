import { useNavigate, useLocation } from 'react-router-dom';
import { Timestamp } from 'firebase/firestore';
import { useAuth } from '../../hooks/useAuth';
import { updateExpense } from '../../firebase/expenseService';
import { toLocalDateString } from '../../utils/formatDate';
import Icon from '../ui/Icon';
import ExpenseForm from './ExpenseForm';
import PageHeader from '../ui/PageHeader';
import { componentColors } from '../../constants/colors';
import { headerLayout } from '../../constants/layout';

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
    <div className="min-h-screen bg-bg-primary p-4" style={{ paddingTop: headerLayout.height + 16 }}>
      <PageHeader
        left={<Icon src="/icons/logo2_icon_128.svg" size={64} color={componentColors.AE_CW_logo} alt="Centwise logo" />}
        center={<Icon src="/icons/AE_icon_128.svg" size={120} color={componentColors.AE_add_exp_text} alt="Edit Expense" />}
        right={null}
      />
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
