import ExpenseCard from './ExpenseCard';
import { componentColors } from '../../constants/colors';

export default function ExpenseList({ expenses, onRefresh }) {
  if (!expenses.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-medium" style={{ color: componentColors.EH_first_text }}>No expenses yet.</p>
        <p className="text-sm mt-1" style={{ color: componentColors.EH_third_text }}>Add one to get started!</p>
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
