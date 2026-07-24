import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getAllExpenses } from '../../firebase/expenseService';
import PageHeader from '../ui/PageHeader';
import IconButton from '../ui/IconButton';
import Icon from '../ui/Icon';
import ExpenseList from './ExpenseList';
import { componentColors } from '../../constants/colors';
import { headerLayout, historyLayout } from '../../constants/layout';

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
      <PageHeader
        left={(
          <IconButton
            onClick={() => navigate('/')}
            src="/icons/back2_icon_64.svg"
            color={componentColors.EH_go_back}
            boxSize={headerLayout.sideSize}
            alt="Go back"
          />
        )}
        center={<Icon src="/icons/EH_icon_128.svg" size={120} color={componentColors.EH_exp_hist_text} alt="Expense History" />}
        right={<Icon src="/icons/logo2_icon_128.svg" size={64} color={componentColors.EH_CW_logo} alt="Centwise" />}
      />

      <div className="flex-1 p-4" style={{ paddingTop: headerLayout.height + 16 }}>
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <p style={{ color: componentColors.EH_third_text, fontSize: historyLayout.detailFontSize }}>Loading…</p>
          </div>
        ) : (
          <ExpenseList expenses={expenses} onRefresh={fetchExpenses} />
        )}
      </div>
    </div>
  );
}
