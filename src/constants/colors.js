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
export const componentColors = {
  // Login page
  login_logo: '#d186f6',     // pegasus logo icon
  login_CW_text: '#f3f31e',  // "Centwise" title icon (CTT_icon)

  // Main (landing) page — top bar
  main_CW_logo: '#e20f40',   // pegasus logo icon
  main_CW_text: '#f0950d',   // "Centwise" title icon (CTT_icon)
  main_logout: '#14cec8',    // logout icon button

  // Main (landing) page — nav buttons
  main_add_exp: '#42774b',   // Add Expense icon
  main_rep_exp: '#0fbe5a',   // View Report icon
  main_hist_exp: '#a3ea70',  // Expense History icon

  // Add Expense page — top bar
  AE_CW_logo: '#ebeb15',      // pegasus logo icon
  AE_add_exp_text: '#dc21b0', // "Add Expense" title icon (AE_icon)

  // Add Expense page — form text
  // Also used by Edit Expense, since both pages share the same form.
  AE_first_text: '#eeab47',   // main text color: labels, input/select values
  AE_second_text: '#c5c5f8',  // secondary text color: placeholders, helper text

  // Add Expense page — buttons
  // AE_confirm/AE_cancel are also used for the Add Category/Subcategory
  // Save/Cancel buttons, which share the same icon-only button style.
  AE_plus: '#d1d11c',         // "+" icon to add a category or subcategory
  AE_confirm: '#92ff15',      // confirm/save icon
  AE_cancel: '#e10a2e',       // cancel icon

  // Add Expense page — entry box outline
  // Also used by Edit Expense and the Add Category/Subcategory input,
  // since they all share the same field styling.
  AE_entry_outline: '#f0e7e7',          // border of an entry box (default)
  AE_entry_outline_selected: '#ffd700', // border of an entry box when focused

  // Expense Report page — top bar
  ER_go_back: '#f69c13',              // back button icon
  ER_spending_report_text: '#ee11b7', // "Spending Report" title icon (SR_icon)
  ER_CW_logo: '#f5f508',              // pegasus logo icon

  // Expense Report page — text
  ER_first_text: '#28c817',   // main text: total figure, category/subcategory rows
  ER_second_text: '#f35656',  // secondary text: labels, helper text, loading/empty states

  // Expense Report page — Monthly/Yearly toggle
  ER_MY_text_select: '#8181ec',    // selected button text
  ER_MY_text_notselect: '#8181ec', // unselected button text
  ER_MY_bg_select: '#dfdf0e',      // selected button background

  // Expense Report page — chart
  ER_axis_text: '#0ee7e3', // X/Y axis tick labels

  // Expense Report page — box outlines
  ER_year_selector_outline: '#f1eaea', // border around the year selector button
  ER_chart_outline: '#20c1e5',         // border around the chart panel
  ER_breakdown_outline: '#f20c0c',     // border around the category/subcategory breakdown boxes

  // Expense History page — top bar
  EH_go_back: '#da8d19',       // back button icon
  EH_exp_hist_text: '#7fe01e', // "Expense History" title icon (EH_icon)
  EH_CW_logo: '#a1a108',       // pegasus logo icon

  // Expense History page — text
  EH_first_text: '#f20bd3',   // main text: title, delete confirmation prompt, empty state
  EH_second_text: '#e1e11b',  // secondary text: amount figure
  EH_third_text: '#0e16ef',   // tertiary text: date, category/subcategory, loading state

  // Expense History page — buttons
  EH_edit: '#0bc6eb',         // edit icon
  EH_delete: '#FF3B63',       // delete icon
  EH_confirm_delete: '#89f70b', // confirm-delete icon
  EH_cancel_delete: '#e52908',  // cancel-delete icon
  // Editing an expense reuses the Add Expense page's own colors
  // (AE_CW_logo, AE_add_exp_text, AE_first_text, ...) rather than its own set.
};

export const CATEGORY_COLORS = {
  Vacations: '#FFC233',        // warm light orange — travel, leisure feel
  Admin: '#9ED66B',            // charcoal — serious, structural
  'Sport & Hobbies': '#6FA85A', // green — active, outdoorsy
  'Daily Life': '#D9BE6C',     // taupe — neutral, everyday
  Misc: '#D6E639',             // mid gray — catch-all
};

export const DEFAULT_CUSTOM_COLOR = '#7a7a7a';
