// Single source of truth for the app's theme colors. Also imported by
// tailwind.config.js, so editing values here restyles both Tailwind
// classes (bg-bg-primary, text-accent-yellow, ...) and any component
// that needs a raw hex value (e.g. Icon's mask-based color prop, or
// inline styles passed to Recharts).
export const colors = {
  bg: {
    primary: '#0E0E10',
    secondary: '#0E0E10',
    tertiary: '#0E0E10',
  },
  text: {
    primary: '#F0ECE6',
    secondary: '#545574',
  },
  accent: {
    yellow: '#ABABA0',
  },
  success: {
    DEFAULT: '#A8C686',
    dark: '#A8C686',
  },
  danger: {
    DEFAULT: '#FF3B63',
    dark: '#FF3B63',
  },
};

// Per-element color overrides, one named entry per icon/text element on a
// page. Names follow `<page>_<element>` (e.g. `login_logo` is the Centwise
// pegasus logo icon on the Login page) so each one can be recolored here
// independently of the shared semantic tokens above.
// Shared color for the pegasus logo icon everywhere it appears.
export const LOGO_COLOR = '#E4123F';

// Shared color for every other header element across the app: the
// "Centwise"/page-title text icon, and any button icon inside the fixed
// top bar (back, logout). Applies uniformly from the Login page through
// every PageHeader-based page (Add Expense, Report, History).
export const HEADER_TEXT_COLOR = '#F0ECE6';

// Shared color for the 3 nav buttons on the Main (landing) page
// (Add Expense, View Report, Expense History).
export const MAIN_NAV_COLOR = '#F0ECE6';

export const componentColors = {
  // Login page
  login_logo: LOGO_COLOR,            // pegasus logo icon
  login_CW_text: HEADER_TEXT_COLOR,  // "Centwise" title icon (CTT_icon)

  // Main (landing) page — top bar
  main_CW_logo: LOGO_COLOR,          // pegasus logo icon
  main_CW_text: HEADER_TEXT_COLOR,   // "Centwise" title icon (CTT_icon)
  main_logout: HEADER_TEXT_COLOR,    // logout icon button

  // Main (landing) page — nav buttons
  main_add_exp: MAIN_NAV_COLOR,   // Add Expense icon
  main_rep_exp: MAIN_NAV_COLOR,   // View Report icon
  main_hist_exp: MAIN_NAV_COLOR,  // Expense History icon

  // Add Expense page — top bar
  AE_CW_logo: LOGO_COLOR,            // pegasus logo icon
  AE_add_exp_text: HEADER_TEXT_COLOR, // "Add Expense" title icon (AE_icon)

  // Add Expense page — form text
  // Also used by Edit Expense, since both pages share the same form.
  AE_first_text: '#F0ECE6',   // main text color: labels, input/select values
  AE_second_text: '#F0ECE6',  // secondary text color: placeholders, helper text

  // Add Expense page — buttons
  // AE_confirm/AE_cancel are also used for the Add Category/Subcategory
  // Save/Cancel buttons, which share the same icon-only button style.
  AE_plus: '#F0ECE6',         // "+" icon to add a category or subcategory
  AE_confirm: '#F0ECE6',      // confirm/save icon
  AE_cancel: '#F0ECE6',       // cancel icon

  // Add Expense page — entry box outline
  // Also used by Edit Expense and the Add Category/Subcategory input,
  // since they all share the same field styling.
  AE_entry_outline: '#f0e7e7',          // border of an entry box (default)
  AE_entry_outline_selected: '#E4123F', // border of an entry box when focused

  // Expense Report page — top bar
  ER_go_back: HEADER_TEXT_COLOR,              // back button icon
  ER_spending_report_text: HEADER_TEXT_COLOR, // "Spending Report" title icon (SR_icon)
  ER_CW_logo: LOGO_COLOR,                     // pegasus logo icon

  // Expense Report page — text
  ER_first_text: '#F0ECE6',   // main text: total figure, category/subcategory rows
  ER_second_text: '#F0ECE6',  // secondary text: labels, helper text, loading/empty states

  // Expense Report page — Monthly/Yearly toggle
  ER_MY_text_select: '#000000',    // selected button text
  ER_MY_text_notselect: '#F0ECE6', // unselected button text
  ER_MY_bg_select: '#F0ECE6',      // selected button background

  // Expense Report page — chart
  ER_axis_text: '#F0ECE6', // X/Y axis tick labels

  // Expense Report page — box outlines
  ER_year_selector_outline: '#f1eaea', // border around the year selector button
  ER_chart_outline: '#F0ECE6',         // border around the chart panel
  ER_breakdown_outline: '#F0ECE6',     // border around the category/subcategory breakdown boxes

  // Expense History page — top bar
  EH_go_back: HEADER_TEXT_COLOR,       // back button icon
  EH_exp_hist_text: HEADER_TEXT_COLOR, // "Expense History" title icon (EH_icon)
  EH_CW_logo: LOGO_COLOR,              // pegasus logo icon

  // Expense History page — text
  EH_first_text: '#F0ECE6',   // main text: title, delete confirmation prompt, empty state
  EH_second_text: '#F0ECE6',  // secondary text: amount figure
  EH_third_text: '#F0ECE6',   // tertiary text: date, category/subcategory, loading state

  // Expense History page — buttons
  EH_edit: '#F0ECE6',         // edit icon
  EH_delete: '#F0ECE6',       // delete icon
  EH_confirm_delete: '#F0ECE6', // confirm-delete icon
  EH_cancel_delete: '#F0ECE6',  // cancel-delete icon
  // Editing an expense reuses the Add Expense page's own colors
  // (AE_CW_logo, AE_add_exp_text, AE_first_text, ...) rather than its own set.
};

export const CATEGORY_COLORS = {
  Vacations: '#FF4500',
  Admin: '#FFC233',
  'Sport & Hobbies': '#D6E639',
  'Daily Life': '#FF3B63',
  Misc: '#ABABA0',
};

export const DEFAULT_CUSTOM_COLOR = '#7a7a7a';

// Preset swatches offered when the user picks a color for a new main
// category (see AddCategoryForm). Kept separate from CATEGORY_COLORS so
// the default categories' colors above can drift independently of what's
// offered as a starting palette for custom ones.
export const CATEGORY_COLOR_PALETTE = [
  '#FF4500', '#FFC233', '#D6E639', '#FF3B63', '#ABABA0',
  '#6FA85A', '#9ED66B', '#D9BE6C', '#20C1E5', '#E4123F',
];
