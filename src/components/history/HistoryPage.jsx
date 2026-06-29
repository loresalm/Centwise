import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getAllExpenses } from '../../firebase/expenseService';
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
    <div className="min-h-screen bg-surface-bg flex flex-col p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Expense History</h1>

      <div className="flex-1">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-gray-500">Loading…</p>
          </div>
        ) : (
          <ExpenseList expenses={expenses} onRefresh={fetchExpenses} />
        )}
      </div>

      <button
        onClick={() => navigate('/')}
        className="
          mt-6 w-full bg-black text-white py-4 rounded-2xl font-semibold
          min-h-[48px] border border-surface-border hover:bg-gray-900 transition-colors
        "
      >
        Go Back
      </button>
    </div>
  );
}
