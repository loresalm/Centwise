const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toDate(val) {
  if (!val) return new Date();
  if (val.toDate) return val.toDate();
  if (val instanceof Date) return val;
  return new Date(val);
}

export function aggregateByMonth(expenses) {
  const categories = [...new Set(expenses.map((e) => e.mainCategory))];
  const data = MONTHS.map((month, idx) => {
    const row = { month, monthIdx: idx };
    categories.forEach((cat) => (row[cat] = 0));
    return row;
  });

  for (const expense of expenses) {
    const monthIdx = toDate(expense.date).getMonth();
    const cat = expense.mainCategory;
    const amount = expense.amountInCHF ?? expense.amount ?? 0;
    if (data[monthIdx][cat] === undefined) data[monthIdx][cat] = 0;
    data[monthIdx][cat] = Math.round((data[monthIdx][cat] + amount) * 100) / 100;
  }

  return data;
}

export function getUniqueYears(expenses) {
  const years = new Set(expenses.map((e) => toDate(e.date).getFullYear()));
  return [...years].sort((a, b) => b - a);
}

export function getTotalCHF(expenses) {
  return expenses.reduce((sum, e) => sum + (e.amountInCHF ?? e.amount ?? 0), 0);
}

export function aggregateByYear(expenses) {
  const categories = [...new Set(expenses.map((e) => e.mainCategory))];
  const row = { month: 'Total', monthIdx: null };
  categories.forEach((cat) => (row[cat] = 0));

  for (const expense of expenses) {
    const cat = expense.mainCategory;
    const amount = expense.amountInCHF ?? expense.amount ?? 0;
    if (row[cat] === undefined) row[cat] = 0;
    row[cat] = Math.round((row[cat] + amount) * 100) / 100;
  }

  return [row];
}

export function getCategoryBreakdownForMonth(expenses, monthIdx) {
  const filtered = expenses.filter(
    (e) => monthIdx === null || toDate(e.date).getMonth() === monthIdx
  );

  const breakdown = {};
  let total = 0;
  for (const e of filtered) {
    const amount = e.amountInCHF ?? e.amount ?? 0;
    breakdown[e.mainCategory] = (breakdown[e.mainCategory] ?? 0) + amount;
    total += amount;
  }

  return { breakdown, total };
}

export function getSubcategoryBreakdown(expenses, monthIdx, mainCategory) {
  const filtered = expenses.filter((e) => {
    const sameMonth = monthIdx === null || toDate(e.date).getMonth() === monthIdx;
    return e.mainCategory === mainCategory && sameMonth;
  });

  const breakdown = {};
  let total = 0;
  for (const e of filtered) {
    const amount = e.amountInCHF ?? e.amount ?? 0;
    breakdown[e.subCategory] = (breakdown[e.subCategory] ?? 0) + amount;
    total += amount;
  }

  return { breakdown, total };
}
