import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCategories } from '../../hooks/useCategories';
import { getAllExpenses } from '../../firebase/expenseService';
import { aggregateByMonth, aggregateByYear, getUniqueYears, getTotalCHF } from '../../utils/chartHelpers';
import { formatCHF } from '../../utils/formatCurrency';
import PageHeader from '../ui/PageHeader';
import IconButton from '../ui/IconButton';
import Icon from '../ui/Icon';
import YearSelector from './YearSelector';
import StackedBarChart from './StackedBarChart';
import MonthBreakdown from './MonthBreakdown';
import SubcategoryBreakdown from './SubcategoryBreakdown';
import { componentColors } from '../../constants/colors';
import { headerLayout, reportLayout } from '../../constants/layout';

export default function ReportPage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { categoryColors } = useCategories();
  const [allExpenses, setAllExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [viewMode, setViewMode] = useState('monthly'); // 'monthly' | 'yearly'
  const [selected, setSelected] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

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
    setSelectedCategory(null);
  };

  const handleViewMode = (mode) => {
    setViewMode(mode);
    setSelected(null);
    setSelectedCategory(null);
  };

  const handleBarSelect = (bar) => {
    setSelected(bar);
    setSelectedCategory(null);
  };

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      <PageHeader
        left={(
          <IconButton
            onClick={() => navigate('/')}
            src="/icons/back2_icon_64.svg"
            color={componentColors.ER_go_back}
            boxSize={headerLayout.sideSize}
            alt="Go back"
          />
        )}
        center={<Icon src="/icons/SR_icon_128.svg" size={120} color={componentColors.ER_spending_report_text} alt="Spending Report" />}
        right={<Icon src="/icons/logo2_icon_128.svg" size={64} color={componentColors.ER_CW_logo} alt="Centwise" />}
      />

      <div className="flex-1 p-4 flex flex-col" style={{ paddingTop: headerLayout.height + 16 }}>
        <div className="flex justify-end mb-4">
          <YearSelector years={years} selected={selectedYear} onChange={handleYearChange} />
        </div>

        {/* Total card */}
        <div className="bg-bg-secondary p-4 border border-bg-tertiary rounded mb-4">
          <p className="uppercase tracking-wide" style={{ color: componentColors.ER_second_text, fontSize: reportLayout.labelFontSize }}>
            Total {selectedYear}
          </p>
          <p className="font-bold mt-1" style={{ color: componentColors.ER_first_text, fontSize: reportLayout.totalFontSize }}>
            {formatCHF(total)}
          </p>
        </div>

        {/* Monthly / Yearly toggle */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => handleViewMode('monthly')}
            style={{
              height: reportLayout.toggleButton.height,
              fontSize: reportLayout.toggleFontSize,
              ...(viewMode === 'monthly'
                ? { backgroundColor: componentColors.ER_MY_bg_select, color: componentColors.ER_MY_text_select }
                : { color: componentColors.ER_MY_text_notselect }),
            }}
            className={`
              flex-1 rounded font-medium transition-colors
              ${viewMode === 'monthly' ? '' : 'bg-bg-secondary border border-bg-tertiary'}
            `}
          >
            Monthly
          </button>
          <button
            onClick={() => handleViewMode('yearly')}
            style={{
              height: reportLayout.toggleButton.height,
              fontSize: reportLayout.toggleFontSize,
              ...(viewMode === 'yearly'
                ? { backgroundColor: componentColors.ER_MY_bg_select, color: componentColors.ER_MY_text_select }
                : { color: componentColors.ER_MY_text_notselect }),
            }}
            className={`
              flex-1 rounded font-medium transition-colors
              ${viewMode === 'yearly' ? '' : 'bg-bg-secondary border border-bg-tertiary'}
            `}
          >
            Yearly
          </button>
        </div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <p style={{ color: componentColors.ER_second_text, fontSize: reportLayout.labelFontSize }}>Loading…</p>
          </div>
        ) : yearExpenses.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p style={{ color: componentColors.ER_second_text, fontSize: reportLayout.labelFontSize }}>
              No expenses recorded for {selectedYear}.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div
              className="bg-bg-secondary border"
              style={{
                padding: reportLayout.chartBox.padding,
                borderRadius: reportLayout.chartBox.borderRadius,
                borderWidth: reportLayout.chartBox.borderWidth,
                borderColor: componentColors.ER_chart_outline,
              }}
            >
              <StackedBarChart data={chartData} onSegmentClick={handleBarSelect} categoryColors={categoryColors} />
            </div>

            {selected && (
              <MonthBreakdown
                expenses={yearExpenses}
                monthIdx={selected.monthIdx}
                onClose={() => setSelected(null)}
                onCategoryClick={setSelectedCategory}
                categoryColors={categoryColors}
              />
            )}

            {selected && selectedCategory && (
              <SubcategoryBreakdown
                expenses={yearExpenses}
                monthIdx={selected.monthIdx}
                category={selectedCategory}
                onClose={() => setSelectedCategory(null)}
                categoryColors={categoryColors}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
