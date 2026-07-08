# Centwise — Design Redesign Specification
## Modern, Minimalist, Brutalist Aesthetic

---

## 🎨 Design Philosophy

**Goal:** Transform Centwise from playful/childish to modern, clean, and purposeful.

**Style:** Brutalist minimalism with functional design
- Minimal color palette (grayscale + one accent)
- Sharp, geometric corners (no rounded playfulness)
- Helvetica font family throughout
- Functional iconography (no decorative elements)
- Generous whitespace (or dark space)
- High contrast for readability
- Mobile-first, content-focused

**Inspiration:** Modern fintech apps (banking), minimalist design systems, brutalist web

---

## 📱 Mobile-First Focus

**This app is mobile-only.** All design decisions prioritize:
- Single-column layout (full width)
- Large, easy-to-tap elements (48px minimum touch targets)
- No desktop-specific layouts
- Optimal for 375px–430px viewport
- Scroll-friendly (no sideways scrolling)
- Top navigation always accessible (no scroll needed for critical actions)

---

## 🎯 Color Palette

### Reduce Colors Drastically

**Previous Palette:** Warm yellow, pinkish purple, multiple category colors = Too playful

**New Palette:**

| Element | Color | Hex | Purpose |
|---------|-------|-----|---------|
| Background | Dark Gray/Black | #0f0f0f | Main surface |
| Card Background | Slightly Lighter | #1a1a1a | Secondary surface |
| Borders | Very Dark Gray | #2a2a2a | Subtle dividers |
| Text (Primary) | Off-White | #f0f0f0 | Main content |
| Text (Secondary) | Light Gray | #9a9a9a | Helper text, dates |
| Accent Color | Bright Yellow | #ffd700 | Important actions only |
| Success | Green | #22c55e | Confirm buttons only |
| Danger | Red | #ef4444 | Delete buttons only |
| Charts | See below | | Category differentiation |

### Usage Rules

- **Background:** One dark tone (#0f0f0f) for entire app
- **Text:** Mostly #f0f0f0 (white-ish)
- **Borders:** Minimal use, only #2a2a2a when needed (not everywhere)
- **Accent:** One color only: Bright Yellow (#ffd700)
  - Use only on: Primary action buttons, important highlights, category labels in charts
- **Success (Green):** Confirm buttons only
- **Danger (Red):** Delete buttons only
- **No category colors in UI:** Charts can have subtle category colors (dark grays, blues), but UI buttons/tags should not have rainbow colors

### Dark Mode Only

- No light mode toggle
- No system preference detection
- Hardcoded dark theme (class="dark" always applied)
- Reason: Simpler, brutalist aesthetic is darker by nature

---

## 🔤 Typography

### Font Stack

**Primary Font:** Helvetica (or Helvetica Neue)

```css
font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', 'Segoe UI', Arial, sans-serif;
```

This fallback chain ensures:
1. System fonts first (fastest, most native)
2. Helvetica Neue on macOS
3. Segoe UI on Windows
4. Generic sans-serif fallback

### Font Sizes & Weights

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| Page Title | 24px | 700 (Bold) | "Add Expense", "Spending Report" |
| Section Label | 14px | 500 (Medium) | "Title", "Amount", "Category" |
| Body Text | 14px | 400 (Regular) | Input values, expense descriptions |
| Helper Text | 12px | 400 (Regular) | Error messages, secondary info |
| Small Text | 11px | 400 (Regular) | Dates, category names |
| Button Text | 14px | 500 (Medium) | Action buttons |

### Line Height

- Headings: 1.2
- Body: 1.5
- Form fields: 1.4

### Elimination of Decorative Elements

- No shadows (except subtle elevation where needed)
- No gradients
- No rounded corners on text (all sharp)
- No animated hover effects (just color change)
- Clean, rectangular geometry

---

## 🎨 Component Redesign

### Button Styling

**General Button Rules:**
- No border-radius (sharp 90° corners)
- Minimum height: 48px (mobile touch target)
- No box-shadow (ever)
- Border: 1px solid #2a2a2a (except action buttons)
- Font: Helvetica, 14px, 500 weight
- Transition: color 0.2s ease (no animations)

#### Primary Action Button (Confirm)
- **Background:** #22c55e (green)
- **Text:** #0f0f0f (dark, for contrast)
- **Border:** None
- **Hover:** Background → #16a34a (darker green)
- **Usage:** "Confirm" in forms

#### Danger Button (Delete)
- **Background:** #ef4444 (red)
- **Text:** #f0f0f0 (light, for contrast)
- **Border:** None
- **Hover:** Background → #dc2626 (darker red)
- **Usage:** Delete actions

#### Secondary Button (Cancel, Go Back)
- **Background:** #1a1a1a
- **Text:** #f0f0f0
- **Border:** 1px solid #2a2a2a
- **Hover:** Border → #9a9a9a, Text → #f0f0f0
- **Usage:** Non-critical actions

#### Icon-Only Button
- **Size:** 48px × 48px (minimum touch target)
- **Background:** Transparent
- **Icon Color:** #ffd700 (yellow) for edit, #ef4444 (red) for delete
- **Hover:** Background → #1a1a1a (subtle background appears)
- **Border:** None
- **Padding:** Center the icon

### Input Fields

- **Background:** #1a1a1a
- **Text:** #f0f0f0
- **Border:** 1px solid #2a2a2a
- **Focus:** Border → #ffd700 (yellow accent)
- **Placeholder:** #6a6a6a (muted)
- **Padding:** 12px 14px (vertical/horizontal)
- **Font:** Helvetica, 14px, 400 weight
- **No border-radius** (sharp corners)
- **Height:** 40px–48px (touch-friendly)

### Dropdowns / Selects

- Same styling as input fields
- **Background:** #1a1a1a
- **Border:** 1px solid #2a2a2a
- **Focus:** Border → #ffd700
- **Arrow Icon:** #f0f0f0
- **No rounded corners**

### Cards / Containers

- **Background:** #1a1a1a
- **Border:** 1px solid #2a2a2a (optional, only if separation needed)
- **Padding:** 16px (mobile), 20px (desktop)
- **No box-shadow, no border-radius**
- **Minimal spacing between cards**

### Form Labels

- **Font:** Helvetica, 14px, 500 weight
- **Color:** #f0f0f0
- **Margin-bottom:** 8px
- **No extra styling**

### Error Messages

- **Color:** #ef4444 (red)
- **Font:** Helvetica, 12px, 400 weight
- **Display:** Inline below field
- **Margin-top:** 4px
- **Icon:** Optional, no color change

---

## 📍 Navigation & Layout

### Top Navigation Bar

**Always visible (never scrolled off):**
- Fixed position at top
- Height: 56px
- Background: #0f0f0f
- Border-bottom: 1px solid #2a2a2a

**Left Side:**
- App name: "Centwise" (Helvetica, 18px, 700 weight, #ffd700)

**Right Side:**
- "Logout" button OR user avatar (optional)
- Text-based (not icon-only for clarity)

**Mobile:** Full width, no horizontal padding

### Back Button (NEW — Always at Top)

**Location:** Top-left or top-right (accessible without scrolling)
- **Icon:** ← (back arrow) or custom SVG
- **Size:** 48px × 48px
- **Background:** Transparent
- **Icon Color:** #ffd700 (yellow)
- **Hover:** Background → #1a1a1a
- **Position:** Fixed or part of top bar

**Behavior:**
- Every page (except Landing) has a back button
- Clicking goes back one page (or to Landing)
- No scrolling required to access

### Landing Page Navigation (Buttons Instead of Top Bar)

**Three large buttons** (already good):
- "+" Add Expense (yellow #ffd700, text #0f0f0f)
- "📄" View Report (purple/accent, text #f0f0f0)
- "📋" Expense History (yellow #ffd700, text #0f0f0f)
- Keep full-width, stacked
- Height: 56px each
- Font: Helvetica, 16px, 500 weight
- No border-radius (sharp corners)
- Spacing: 12px between buttons

---

## 🎨 Icons Implementation

### Icon Style

- **Format:** SVG (no bitmap, scales cleanly)
- **Size:** 
  - Landing buttons: 24px × 24px (inside 56px button)
  - History edit/delete: 24px × 24px (inside 48px button)
  - Back button: 20px × 20px (inside 48px button)
  - Confirm icon: 20px × 20px
- **Color:**
  - Primary accent (landing buttons): #ffd700 (yellow)
  - Danger (delete): #ef4444 (red)
  - Edit: #ffd700 (yellow)
  - Back: #ffd700 (yellow)
  - Cancel: #f0f0f0 (light gray)

### Icon Placement

**Landing Page Buttons:**
- Icon on left, text on right (horizontally centered)
- OR icon above text (vertically centered)
- Padding around icon: 8px

**History Page (Edit/Delete):**
- Edit button: Pencil icon (#ffd700)
- Delete button: Minus icon (#ef4444)
- Icon-only (no text labels)
- 48px × 48px touch target
- Positioned on right side of expense card

**Form Buttons:**
- "Confirm": Checkmark icon (optional, can be text)
- "Cancel": X icon (optional, can be text)
- Button height: 48px, width: Full or half depending on layout

### Use Provided SVG Files

- **addexpense_icon_128.svg** → Landing "Add Expense" button
- **report_icon_128.svg** → Landing "View Report" button
- **expense_history_icon_128.svg** → Landing "Expense History" button
- **edit1_icon_64.svg** → History page edit button
- **back2_icon_64.svg** → Back button (top-left/top-right of all pages)
- **confirm_icon_64.svg** → Confirm button (optional)
- **cancel1_icon_64.svg** → Cancel button (optional)

**Icon Color Override:** Update SVG fill colors to match palette:
- Yellow icons: #ffd700
- Red icons: #ef4444
- Gray icons: #f0f0f0

---

## 📄 Page-Specific Designs

### Login Page
- Centered "Centwise" logo/text (Helvetica, 32px, 700 weight, #ffd700)
- Google Sign-In button below (full-width, 56px height)
  - **Background:** #f0f0f0 (light, for Google branding)
  - **Text:** #0f0f0f (dark)
  - **Font:** Helvetica, 14px, 500 weight
  - **No border-radius**
- No other styling

### Landing Page
- Top bar: "Centwise" + "Logout"
- Greeting: "Hello, Lorenzo" (Helvetica, 14px, 400 weight, #9a9a9a)
- Three buttons below (described above)
- No additional decorations

### Add Expense Page
- **Top bar:** Back button (left) + "Add Expense" title (center) + nothing (right)
- **Form fields:** Stacked vertically
  - Title, Amount + Currency (side-by-side on mobile if space allows), Date, Category, Subcategory
  - Each field with sharp corners, minimal spacing
  - Labels: Helvetica, 14px, 500 weight
  - Inputs: Helvetica, 14px, 400 weight
- **Buttons:** "Confirm" (green, full-width) + "Cancel" (secondary, full-width)
  - Stacked vertically
  - Spacing: 12px between buttons
- **No rounded corners anywhere**
- **Add Category Form:** Appears inline below Category/Subcategory dropdowns
  - Text input + Save/Cancel buttons (small, stacked)
  - Same styling as other inputs

### History Page
- **Top bar:** Back button (left) + "Expense History" title (center)
- **Expense cards:** 
  - Background: #1a1a1a
  - Border: 1px solid #2a2a2a
  - Padding: 14px
  - Margin-bottom: 12px
  - Layout:
    - Left side: Title (bold), Amount (yellow #ffd700), Date (gray #9a9a9a), Categories (gray, smaller)
    - Right side: Edit icon (yellow), Delete icon (red)
    - Icons: 24px × 24px, inside 48px × 48px touch targets
  - No rounded corners
- **Scrollable list** (no pagination for MVP)

### Report Page
- **Top bar:** Back button (left) + "Spending Report" title (center) + Year dropdown (right)
- **Yearly total card:**
  - Background: #1a1a1a
  - Border: 1px solid #2a2a2a
  - Text: "TOTAL 2026: CHF 896.23" (yellow #ffd700, Helvetica, 20px, 700 weight)
  - Padding: 16px
  - No rounded corners
- **Chart:**
  - StackedBarChart (Recharts)
  - Background: #1a1a1a
  - Bars: Minimal colors (shades of gray, one accent color for highlight)
  - No shadows or decorative elements
  - Grid lines: #2a2a2a (subtle)
  - Labels: Helvetica, 12px, #9a9a9a
- **Subcategory Breakdown Panel:**
  - Appears below chart (not modal)
  - Background: #1a1a1a
  - Border: 1px solid #2a2a2a
  - Close button (×): Top-right, #ffd700
  - List of subcategories with amounts + %
  - No rounded corners

---

## 🎨 Chart Styling (Recharts)

### Bar Chart Colors

**Palette for 5 categories (minimal, not rainbow):**

| Category | Color | Hex | Usage |
|----------|-------|-----|-------|
| Vacations | Bright Yellow | #ffd700 | Primary accent |
| Admin | Dark Gray | #3a3a3a | Neutral |
| Sport & Hobbies | Steel Gray | #4a4a4a | Neutral |
| Daily Life | Medium Gray | #5a5a5a | Neutral |
| Misc | Light Gray | #6a6a6a | Neutral |

**Rationale:** Only one bright color (yellow), rest are grayscale. This matches brutalist minimalism.

### Chart Elements

- **Grid lines:** #2a2a2a (subtle)
- **Axis labels:** #9a9a9a (Helvetica, 11px)
- **Legend:** #f0f0f0 text on #0f0f0f background
- **Hover tooltip:** #1a1a1a background, #f0f0f0 text
- **No shadows, no animations** (crisp, instant updates)

---

## ✨ General Rules (Brutalist Minimalism)

1. **No rounded corners anywhere** (border-radius: 0 or never specified)
2. **No box-shadows** (flat design)
3. **No gradients** (solid colors only)
4. **No animations on hover** (instant color change, or none)
5. **No decorative icons** (all icons are functional)
6. **No extra spacing** (compact, efficient layout)
7. **No borders unless necessary** (minimize visual noise)
8. **Helvetica font only** (no serif, no other sans-serif)
9. **High contrast text** (dark text on light, light text on dark)
10. **Functional color use only** (red = danger, green = confirm, yellow = important)
11. **No user-facing colors for categories** (grayscale in UI, colors only in charts for differentiation)

---

## 🎬 Implementation Checklist

### Tailwind Configuration
- [ ] Remove all border-radius utilities (set to 0)
- [ ] Update color palette (remove yellows, purples, keep only grayscale + accent)
- [ ] Set font-family to Helvetica stack
- [ ] Update button utilities (remove rounded, keep sharp)
- [ ] Verify dark mode is hardcoded (always active)

### Component Updates
- [ ] **Button.jsx:** Remove border-radius, update colors, add icon support
- [ ] **Input.jsx:** Remove border-radius, update focus state to yellow accent
- [ ] **Select.jsx:** Same as Input
- [ ] **LoginPage.jsx:** Simplify styling, use Helvetica
- [ ] **LandingPage.jsx:** Keep three buttons, add icons, remove playful colors
- [ ] **AddExpensePage.jsx:** Redesign form with sharp corners, top back button
- [ ] **ExpenseForm.jsx:** Update input styling, update button styling
- [ ] **CategorySelect.jsx:** Sharp corners, minimal colors
- [ ] **AddCategoryForm.jsx:** Inline form styling
- [ ] **HistoryPage.jsx:** Add top back button, redesign cards
- [ ] **ExpenseCard.jsx:** Sharp corners, icon buttons on right, yellow/red icons
- [ ] **DeleteConfirm.jsx:** Minimal styling, red/green buttons
- [ ] **ReportPage.jsx:** Add top back button, redesign year selector, update chart
- [ ] **StackedBarChart.jsx:** Update colors to grayscale + yellow, remove decorations
- [ ] **SubcategoryBreakdown.jsx:** Sharp corners, close button styled

### Icon Integration
- [ ] Replace text with SVG icons in landing buttons
- [ ] Add back button icon to all pages (top-left or top-right)
- [ ] Add edit/delete icons to history cards
- [ ] Update icon colors (yellow, red, gray as specified)
- [ ] Ensure 48px × 48px touch targets for all icon buttons

### CSS & Global Styles
- [ ] Set global font-family to Helvetica
- [ ] Remove all drop-shadows from Tailwind
- [ ] Remove all gradient utilities
- [ ] Set border-radius: 0 globally
- [ ] Update Tailwind config with new color palette
- [ ] Verify no rounded corners on any element

### Testing
- [ ] Test on mobile (375px–430px width)
- [ ] Verify all buttons are 48px × 48px minimum
- [ ] Verify back button is always accessible (no scroll)
- [ ] Verify colors match palette (yellow #ffd700 only, grayscale elsewhere)
- [ ] Verify Helvetica font is applied
- [ ] Verify no border-radius on any element
- [ ] Verify high contrast (text readable on all backgrounds)
- [ ] Test icon visibility and sizing
- [ ] Test chart colors (grayscale + yellow)

---

## 📐 Spacing & Layout

### Standard Spacing (Tailwind classes)
- **Container padding:** 16px (p-4 in Tailwind)
- **Form field spacing:** 12px vertical (space-y-3)
- **Card margin:** 12px (mb-3)
- **Button height:** 48px (h-12)
- **Icon button size:** 48px × 48px (w-12 h-12)

### No Rounding (Global Rule)
```css
* {
  border-radius: 0 !important;
}
```

Or in Tailwind config:
```js
borderRadius: {
  'none': '0px',
  'DEFAULT': '0px',
}
```

---

## 🎯 Summary

**Before:** Playful, colorful, bubbly, childish
- Multiple bright colors (yellow, purple, green)
- Rounded corners everywhere
- Lots of decorative styling

**After:** Modern, brutalist, minimalist, serious
- Mostly grayscale with one accent (yellow)
- Sharp 90° corners everywhere
- Functional design, no decorations
- Helvetica font, clean typography
- Mobile-first, efficient layout
- Dark theme only
- Icons instead of text where appropriate

**Aesthetic:** Modern fintech meets brutalist design. Clean, purposeful, professional. No distractions. Functional beauty through simplicity.

---

*This specification is final. Implement exactly as described. No deviations for design preference.*