// Single source of truth for the shared top header bar's layout. Every page
// (except Login, which has no bar) splits its header into a left square, a
// center rectangle, and a right square of these exact dimensions — editing
// values here resizes/respaces the bar consistently across the whole app.
export const headerLayout = {
  height: 96,     // bar height (px)
  sideSize: 96,   // width/height of the left and right square slots (px)
  gap: 8,         // gap between the three slots (px)
  paddingX: 8,    // horizontal padding inside the bar (px)
};

// Single source of truth for the Login page's layout. Logo and Centwise
// text are grouped tightly together (logoTextGap) and the whole group is
// vertically centered on the page; the Google sign-in button sits below
// with a larger gap (buttonGap) separating it from the group.
export const loginLayout = {
  logo: { size: 200 },
  text: { size: 260 },
  logoTextGap: 8,
  buttonGap: 48,
  button: { width: 188, height: 56 },
};

// Single source of truth for the Main (landing) page's nav buttons —
// Add Expense, Expense Report, Expense History — stacked top to bottom.
// The three are grouped tightly together (gap) and the whole group is
// vertically centered in the space below the header; `size` is each
// button's rendered width/height (each button is a square).
export const mainLayout = {
  addExpense: { size: 160 },
  report: { size: 160 },
  history: { size: 160 },
  gap: 16,
};

// Single source of truth for the Add Expense page's form. Also applies to
// Edit Expense, which shares the same form. `justify` accepts any CSS
// flex justify-content value ('center', 'flex-start', 'flex-end',
// 'space-between', ...).
export const addExpenseLayout = {
  // Typography used across Input/Select/CurrencySelect: field labels
  // (Title, Amount, Date, Category, Subcategory, Currency), the value
  // typed/selected into each field, and validation error text.
  labelFontSize: 22,
  valueFontSize: 15,
  errorFontSize: 10,

  // Confirm/Cancel buttons at the bottom of the expense form itself.
  confirmCancel: {
    buttonSize: 80,    // each button's width/height (px)
    iconSize: 80,      // the icon rendered inside each button (px)
    gap: 12,           // space between the two buttons (px)
    justify: 'center', // flex justify-content of the button row
  },

  // Save/Cancel buttons on the inline Add Category / Add Subcategory form.
  addCategoryConfirmCancel: {
    buttonSize: 50,
    iconSize: 50,
    gap: 12,
    justify: 'center',
  },

  // "+" button next to the Category and Subcategory selects, used to open
  // the inline Add Category / Add Subcategory form above.
  plusButton: {
    buttonSize: 60, // width/height of the button box (px)
    iconSize: 60,   // the "+" icon rendered inside it (px)
  },
};

// Single source of truth for the Expense Report page's layout: font sizes,
// button sizes, and the size/shape of the year selector, chart, and
// category/subcategory breakdown boxes. Outline colors for these boxes
// live in colors.js under the Expense Report section (ER_year_selector_outline,
// ER_chart_outline, ER_breakdown_outline).
export const reportLayout = {
  // Typography
  totalFontSize: 30,          // the big CHF total figure
  labelFontSize: 15,          // "Total {year}", helper text, loading/empty states
  toggleFontSize: 14,         // Monthly/Yearly button text
  axisFontSize: 11,           // chart X/Y axis tick labels
  breakdownTitleFontSize: 16, // month/category name heading in a breakdown panel
  breakdownRowFontSize: 14,   // category/subcategory row name + amount
  breakdownPctFontSize: 12,   // row percentage text

  // Buttons
  toggleButton: { height: 44 },  // Monthly/Yearly buttons

  // Boxes
  yearSelector: { height: 44, borderRadius: 6, borderWidth: 1 },
  chartBox: { padding: 16, borderRadius: 6, borderWidth: 1 },
  breakdownBox: { padding: 16, borderRadius: 6, borderWidth: 1 },
};

// Single source of truth for the Expense History page's layout.
export const historyLayout = {
  // Typography on each expense card
  titleFontSize: 18,         // expense title
  amountFontSize: 15,        // amount figure (+ foreign currency conversion note)
  detailFontSize: 12,        // date, category/subcategory, loading state
  confirmPromptFontSize: 12, // "Delete this expense?" prompt

  // Empty state ("No expenses yet.")
  emptyTitleFontSize: 12,
  emptySubFontSize: 12,

  // Edit/Delete icon buttons on each card
  editDeleteButton: {
    buttonSize: 80, // each button's width/height (px)
    iconSize: 80,   // the icon rendered inside each button (px)
  },

  // Confirm/Cancel buttons in the delete-confirmation panel
  deleteConfirmCancel: {
    buttonSize: 50,   // each button's width/height (px)
    iconSize: 50,     // the icon rendered inside each button (px)
    gap: 8,           // space between the two buttons (px)
    justify: 'center', // flex justify-content of the button row
  },
};
