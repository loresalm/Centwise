import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getAllExpenses } from '../../firebase/expenseService';
import { aggregateByMonth, aggregateByYear, getUniqueYears, getTotalCHF } from '../../utils/chartHelpers';
import { formatCHF } from '../../utils/formatCurrency';
import PageHeader from '../ui/PageHeader';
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
    <div className="min-h-screen bg-bg-primary flex flex-col">
      <PageHeader titleIcon="/icons/SR_icon_128.svg" titleAlt="Spending Report" onBack={() => navigate('/')} />

      <div className="flex-1 pt-24 p-4 flex flex-col">
        <div className="flex justify-end mb-4">
          <YearSelector years={years} selected={selectedYear} onChange={handleYearChange} />
        </div>

        {/* Total card */}
        <div className="bg-bg-secondary p-4 border border-bg-tertiary rounded mb-4">
          <p className="text-text-secondary text-xs uppercase tracking-wide">Total {selectedYear}</p>
          <p className="text-2xl font-bold text-accent-yellow mt-1">{formatCHF(total)}</p>
        </div>

        {/* Monthly / Yearly toggle */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => handleViewMode('monthly')}
            className={`
              flex-1 h-11 rounded text-sm font-medium transition-colors
              ${viewMode === 'monthly'
                ? 'bg-accent-yellow text-bg-primary'
                : 'bg-bg-secondary text-text-secondary border border-bg-tertiary hover:text-text-primary'}
            `}
          >
            Monthly
          </button>
          <button
            onClick={() => handleViewMode('yearly')}
            className={`
              flex-1 h-11 rounded text-sm font-medium transition-colors
              ${viewMode === 'yearly'
                ? 'bg-accent-yellow text-bg-primary'
                : 'bg-bg-secondary text-text-secondary border border-bg-tertiary hover:text-text-primary'}
            `}
          >
            Yearly
          </button>
        </div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-text-secondary">Loading…</p>
          </div>
        ) : yearExpenses.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-text-secondary">No expenses recorded for {selectedYear}.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="bg-bg-secondary p-4 border border-bg-tertiary rounded">
              <StackedBarChart data={chartData} onSegmentClick={setSelected} />
              <p className="text-text-secondary text-xs text-center mt-2">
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
      </div>
    </div>
  );
}
