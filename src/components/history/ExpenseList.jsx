import ExpenseCard from './ExpenseCard';
import { componentColors } from '../../constants/colors';
import { historyLayout } from '../../constants/layout';

export default function ExpenseList({ expenses, onRefresh }) {
  if (!expenses.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="font-medium" style={{ color: componentColors.EH_first_text, fontSize: historyLayout.emptyTitleFontSize }}>
          No expenses yet.
        </p>
        <p className="mt-1" style={{ color: componentColors.EH_third_text, fontSize: historyLayout.emptySubFontSize }}>
          Add one to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {expenses.map((expense) => (
        <ExpenseCard key={expense.id} expense={expense} onRefresh={onRefresh} />
      ))}
    </div>
  );
}
