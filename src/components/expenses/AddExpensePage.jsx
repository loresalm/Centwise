import { useNavigate } from 'react-router-dom';
import { Timestamp } from 'firebase/firestore';
import { useAuth } from '../../hooks/useAuth';
import { addExpense } from '../../firebase/expenseService';
import ExpenseForm from './ExpenseForm';

export default function AddExpensePage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleSubmit = async (data) => {
    await addExpense(currentUser.uid, {
      ...data,
      date: Timestamp.fromDate(data.date),
    });
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen bg-surface-bg p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Add Expense</h1>
      <div className="max-w-md mx-auto">
        <ExpenseForm onSubmit={handleSubmit} onCancel={() => navigate('/')} />
      </div>
    </div>
  );
}
