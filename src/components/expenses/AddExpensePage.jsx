import { useNavigate } from 'react-router-dom';
import { Timestamp } from 'firebase/firestore';
import { useAuth } from '../../hooks/useAuth';
import { addExpense } from '../../firebase/expenseService';
import Icon from '../ui/Icon';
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
    <div className="min-h-screen bg-bg-primary p-4">
      <div className="flex items-center justify-center gap-3 mb-4">
        <Icon src="/icons/logo2_icon_128.svg" size={64} color="#ffd700" alt="Centwise logo" />
        <Icon src="/icons/AE_icon_128.svg" size={120} color="#f0f0f0" alt="Add Expense" />
      </div>
      <div className="max-w-md mx-auto">
        <ExpenseForm onSubmit={handleSubmit} onCancel={() => navigate('/')} />
      </div>
    </div>
  );
}
