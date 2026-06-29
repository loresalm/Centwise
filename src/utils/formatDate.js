export function formatDate(date) {
  if (!date) return '';
  const d = date instanceof Date ? date : date.toDate?.() ?? new Date(date);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function toLocalDateString(date) {
  const d = date instanceof Date ? date : date.toDate?.() ?? new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function fromDateInputString(str) {
  const [year, month, day] = str.split('-').map(Number);
  return new Date(year, month - 1, day);
}
