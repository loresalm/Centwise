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

// Single source of truth for the Login page's layout. The page is one
// full-height column split into 3 vertical zones — logo, Centwise text,
// Google sign-in button — stacked top to bottom. Each zone's `flex` value
// is its share of the available vertical space (e.g. a zone with flex: 2
// takes twice the height of a zone with flex: 1); `size` controls the
// rendered element itself within its zone.
export const loginLayout = {
  logo: { flex: 1, size: 200 },
  text: { flex: 1, size: 260 },
  button: { flex: 1, width: 188, height: 56 },
};

// Single source of truth for the Main (landing) page's nav buttons. The
// space below the header is split into 3 vertical zones — Add Expense,
// Expense Report, Expense History — stacked top to bottom. Each zone's
// `flex` value is its share of the available vertical space (the header's
// own height is excluded); `size` is the button's rendered width/height
// (each button is a square).
export const mainLayout = {
  addExpense: { flex: 1, size: 160 },
  report: { flex: 1, size: 160 },
  history: { flex: 1, size: 160 },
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
