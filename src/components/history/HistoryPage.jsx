import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getAllExpenses } from '../../firebase/expenseService';
import PageHeader from '../ui/PageHeader';
import ExpenseList from './ExpenseList';

export default function HistoryPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchExpenses = useCallback(async () => {
    const data = await getAllExpenses(currentUser.uid);
    setExpenses(data);
    setLoading(false);
  }, [currentUser]);

  useEffect(() => { fetchExpenses(); }, [fetchExpenses]);

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      <PageHeader titleIcon="/icons/EH_icon_128.svg" titleAlt="Expense History" onBack={() => navigate('/')} />

      <div className="flex-1 pt-24 p-4">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-text-secondary">Loading…</p>
          </div>
        ) : (
          <ExpenseList expenses={expenses} onRefresh={fetchExpenses} />
        )}
      </div>
    </div>
  );
}
