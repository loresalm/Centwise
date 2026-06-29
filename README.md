# Centwise

A personal expense tracker built for mobile — dark, minimal, and focused on what matters.

**Stack:** React 18 · Firebase Auth + Firestore · Recharts · Tailwind CSS · Vite  
**Deployment:** Vercel

---

## Concept

Centwise was designed as a single-user personal finance tool with one goal: make it effortless to log and review expenses on a phone, with no friction and no clutter.

**The core problems it solves:**
- Most expense apps are either too complex (full budgeting suites) or too simple (just a list). Centwise sits in the middle — structured categories and visual reports, but nothing more.
- Expenses often happen in foreign currencies. Centwise automatically converts everything to CHF at the current exchange rate, so your reports are always in one currency.
- Reports should be visual and interactive. Tapping a bar segment on the chart drills straight into the subcategory breakdown for that month.

**Design decisions:**
- **Mobile-first only.** Every touch target is at least 48px. The layout is a single column. No desktop-optimised views.
- **Dark fintech aesthetic.** Black/charcoal background, warm yellow as the primary accent, purple for secondary actions. No light mode toggle — dark is the only theme.
- **Google Sign-In only.** No email/password, no sign-up form. One tap to get in.
- **CHF as the reporting currency.** All chart values and totals are displayed in CHF regardless of the currency the expense was entered in.
- **Categories are hierarchical.** Every expense belongs to a main category and a subcategory. Five default main categories ship with the app; users can add custom ones from the expense form without leaving the page.

---

## Features

- Add, edit, and delete expenses
- Multi-currency input (CHF, EUR, USD, GBP) with automatic conversion via [open.er-api.com](https://open.er-api.com) — no API key required
- Custom main and subcategories (saved per user in Firestore)
- Yearly spending report — stacked bar chart by month, with % and CHF labels per segment
- Toggle between monthly view (12 bars) and yearly view (single bar)
- Tap any bar segment to see the subcategory breakdown
- Google Sign-In via Firebase Auth
- Data export script (JSON + CSV) for backups

---

## Project Structure

```
src/
├── firebase/         Firestore service functions (auth, expenses, categories)
├── contexts/         AuthContext (current user, loading state)
├── hooks/            useAuth, useCategories, useExchangeRate
├── constants/        Default categories, category colours
├── utils/            Currency formatting, date helpers, chart aggregation, exchange rate fetcher
└── components/
    ├── auth/         LoginPage, AuthGuard
    ├── landing/      LandingPage (3 main nav buttons)
    ├── expenses/     AddExpensePage, EditExpensePage, ExpenseForm, CategorySelect, CurrencySelect
    ├── history/      HistoryPage, ExpenseCard, ExpenseList
    ├── reports/      ReportPage, StackedBarChart, SubcategoryBreakdown, YearSelector
    └── ui/           Button, Input, Select (shared primitives)

scripts/
└── export.js         Node.js CLI to export all data to JSON/CSV via firebase-admin
```

---

## Default Categories

| Main | Subcategories |
|---|---|
| Vacations | Food, Accommodation, Transportation, Activities & Entertainment |
| Admin | Rent, Taxes, Transportation, Subscriptions, Utilities |
| Sport & Hobbies | Sport Equipment, Memberships, Books & Learning |
| Daily Life | Groceries, Drinks, Dinners, Event Tickets, Clothing |
| Misc | Gifts, Other |

Users can add custom main and subcategories from the Add Expense form.

---

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication → Google** sign-in provider
4. Create a **Firestore Database** (start in production mode)
5. In Project Settings → Web app → register a web app → copy the config values

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local` with your Firebase config:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### 4. Deploy Firestore security rules

**Option A — Firebase CLI:**

```bash
npm install -g firebase-tools
firebase login
firebase use YOUR_PROJECT_ID
firebase deploy --only firestore:rules
```

**Option B — Firebase Console:**

Paste the contents of `firestore.rules` into **Firestore → Rules** and click Publish.

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Deployment (Vercel)

1. Push this repo to GitHub
2. Import it on [vercel.com](https://vercel.com)
3. Add all `VITE_FIREBASE_*` environment variables in Vercel project settings
4. Deploy — `vercel.json` handles SPA routing automatically

---

## Currency Conversion

Exchange rates are fetched from [open.er-api.com](https://open.er-api.com) — free, no API key required. Rates are cached in `localStorage` for 24 hours per currency. If the API is unreachable, the app asks you to enter the CHF equivalent manually.

---

## Data Export

Requires `firebase-admin` (install separately):

```bash
npm install firebase-admin
```

Download a service account key from Firebase Console → Project Settings → Service Accounts.

```bash
node scripts/export.js \
  --uid=YOUR_FIREBASE_USER_ID \
  --keyFile=./serviceAccount.json \
  --output=backup.json \
  --csv
```

Outputs `backup.json` (all expenses + custom categories) and optionally a `backup.csv`.
