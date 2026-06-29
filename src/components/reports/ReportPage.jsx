import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getAllExpenses } from '../../firebase/expenseService';
import { aggregateByMonth, aggregateByYear, getUniqueYears, getTotalCHF } from '../../utils/chartHelpers';
import { formatCHF } from '../../utils/formatCurrency';
import YearSelector from './YearSelector';
import StackedBarChart from './StackedBarChart';
import SubcategoryBreakdown from './SubcategoryBreakdown';

export default function ReportPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [allExpenses, setAllExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [viewMode, setViewMode] = useState('monthly'); // 'monthly' | 'yearly'
  const [selected, setSelected] = useState(null);

  const fetchExpenses = useCallback(async () => {
    const data = await getAllExpenses(currentUser.uid);
    setAllExpenses(data);
    setLoading(false);
  }, [currentUser]);

  useEffect(() => { fetchExpenses(); }, [fetchExpenses]);

  const toDate = (val) => val?.toDate ? val.toDate() : new Date(val);

  const years = getUniqueYears(allExpenses);
  const yearExpenses = allExpenses.filter(
    (e) => toDate(e.date).getFullYear() === selectedYear
  );
  const chartData = viewMode === 'monthly'
    ? aggregateByMonth(yearExpenses)
    : aggregateByYear(yearExpenses);
  const total = getTotalCHF(yearExpenses);

  const handleYearChange = (year) => {
    setSelectedYear(year);
    setSelected(null);
  };

  const handleViewMode = (mode) => {
    setViewMode(mode);
    setSelected(null);
  };

  return (
    <div className="min-h-screen bg-surface-bg flex flex-col p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Spending Report</h1>
        <YearSelector years={years} selected={selectedYear} onChange={handleYearChange} />
      </div>

      {/* Total card */}
      <div className="bg-surface-card rounded-2xl p-4 border border-surface-border mb-4">
        <p className="text-gray-500 text-xs uppercase tracking-wide">Total {selectedYear}</p>
        <p className="text-3xl font-bold text-brand-yellow mt-1">{formatCHF(total)}</p>
      </div>

      {/* Monthly / Yearly toggle */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => handleViewMode('monthly')}
          className={`
            flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px]
            ${viewMode === 'monthly'
              ? 'bg-brand-yellow text-black'
              : 'bg-surface-elevated text-gray-400 border border-surface-border hover:text-white'}
          `}
        >
          Monthly
        </button>
        <button
          onClick={() => handleViewMode('yearly')}
          className={`
            flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors min-h-[44px]
            ${viewMode === 'yearly'
              ? 'bg-brand-yellow text-black'
              : 'bg-surface-elevated text-gray-400 border border-surface-border hover:text-white'}
          `}
        >
          Yearly
        </button>
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">Loading…</p>
        </div>
      ) : yearExpenses.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">No expenses recorded for {selectedYear}.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="bg-surface-card rounded-2xl p-4 border border-surface-border">
            <StackedBarChart data={chartData} onSegmentClick={setSelected} />
            <p className="text-gray-600 text-xs text-center mt-2">
              Tap a bar segment to see subcategory breakdown
            </p>
          </div>

          {selected && (
            <SubcategoryBreakdown
              expenses={yearExpenses}
              monthIdx={selected.monthIdx}
              category={selected.category}
              onClose={() => setSelected(null)}
            />
          )}
        </div>
      )}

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
