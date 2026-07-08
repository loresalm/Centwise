import ExpenseCard from './ExpenseCard';

export default function ExpenseList({ expenses, onRefresh }) {
  if (!expenses.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-text-primary text-lg font-medium">No expenses yet.</p>
        <p className="text-text-secondary text-sm mt-1">Add one to get started!</p>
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
