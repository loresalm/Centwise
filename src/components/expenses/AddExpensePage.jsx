import { useNavigate } from 'react-router-dom';
import { Timestamp } from 'firebase/firestore';
import { useAuth } from '../../hooks/useAuth';
import { addExpense } from '../../firebase/expenseService';
import Icon from '../ui/Icon';
import ExpenseForm from './ExpenseForm';
import PageHeader from '../ui/PageHeader';
import { componentColors } from '../../constants/colors';
import { headerLayout } from '../../constants/layout';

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
    <div className="min-h-screen bg-bg-primary p-4" style={{ paddingTop: headerLayout.height + 16 }}>
      <PageHeader
        left={<Icon src="/icons/logo2_icon_128.svg" size={64} color={componentColors.AE_CW_logo} alt="Centwise logo" />}
        center={<Icon src="/icons/AE_icon_128.svg" size={120} color={componentColors.AE_add_exp_text} alt="Add Expense" />}
        right={null}
      />
      <div className="max-w-md mx-auto">
        <ExpenseForm onSubmit={handleSubmit} onCancel={() => navigate('/')} />
      </div>
    </div>
  );
}
