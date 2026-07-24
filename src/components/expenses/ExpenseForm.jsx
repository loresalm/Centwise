import { useState } from 'react';
import Input from '../ui/Input';
import Icon from '../ui/Icon';
import { componentColors } from '../../constants/colors';
import { addExpenseLayout } from '../../constants/layout';
import CategorySelect from './CategorySelect';
import CurrencySelect from './CurrencySelect';
import { useExchangeRate } from '../../hooks/useExchangeRate';
import { fromDateInputString } from '../../utils/formatDate';

const todayStr = () => new Date().toISOString().split('T')[0];

const EMPTY = {
  title: '',
  amount: '',
  currency: 'CHF',
  date: todayStr(),
  mainCategory: '',
  subCategory: '',
};

function validate(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'Title is required';
  else if (values.title.length > 50) errors.title = 'Max 50 characters';

  const amt = parseFloat(values.amount);
  if (!values.amount || isNaN(amt) || amt <= 0) errors.amount = 'Must be greater than 0';

  if (!values.date) errors.date = 'Date is required';
  if (!values.mainCategory) errors.mainCategory = 'Category is required';
  if (!values.subCategory) errors.subCategory = 'Subcategory is required';
  return errors;
}

export default function ExpenseForm({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Confirm',
}) {
  const [values, setValues] = useState(initialValues ?? EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Manual CHF fallback state (shown when exchange rate API is unavailable)
  const [showManualCHF, setShowManualCHF] = useState(false);
  const [manualCHF, setManualCHF] = useState('');
  const [manualCHFError, setManualCHFError] = useState('');

  const { convert, converting, conversionFailed } = useExchangeRate();

  const set = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    // Reset manual fallback if the user changes any rate-relevant field
    if (field === 'currency' || field === 'date' || field === 'amount') {
      setShowManualCHF(false);
      setManualCHF('');
      setManualCHFError('');
    }
  };

  const setMain = (main) => {
    setValues((prev) => ({ ...prev, mainCategory: main, subCategory: '' }));
  };
  const setSub = (sub) => setValues((prev) => ({ ...prev, subCategory: sub }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate(values);
    if (Object.keys(newErrors).length) { setErrors(newErrors); return; }

    setSubmitting(true);
    try {
      const amount = parseFloat(values.amount);
      let amountInCHF, conversionRate;

      if (showManualCHF) {
        // User is providing the CHF amount manually after API failure
        const manual = parseFloat(manualCHF);
        if (!manualCHF || isNaN(manual) || manual <= 0) {
          setManualCHFError('Please enter a valid CHF amount');
          return;
        }
        amountInCHF = Math.round(manual * 100) / 100;
        conversionRate = Math.round((manual / amount) * 10000) / 10000;
      } else {
        const result = await convert(amount, values.currency);
        if (result.failed) {
          // API unavailable — ask user for manual CHF amount
          setShowManualCHF(true);
          return;
        }
        amountInCHF = result.amountInCHF;
        conversionRate = result.conversionRate;
      }

      await onSubmit({
        title: values.title.trim(),
        amount,
        currency: values.currency,
        amountInCHF,
        conversionRate,
        date: fromDateInputString(values.date),
        mainCategory: values.mainCategory,
        subCategory: values.subCategory,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const isForeignCurrency = values.currency !== 'CHF';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Input
        label="Title"
        value={values.title}
        onChange={set('title')}
        placeholder="e.g., Dinner with friends"
        maxLength={50}
        error={errors.title}
      />

      <div className="flex gap-3 items-start">
        <div className="flex-1">
          <Input
            label="Amount"
            type="number"
            step="0.01"
            min="0.01"
            value={values.amount}
            onChange={set('amount')}
            placeholder="0.00"
            error={errors.amount}
          />
        </div>
        <CurrencySelect value={values.currency} onChange={set('currency')} />
      </div>

      <Input
        label="Date"
        type="date"
        value={values.date}
        onChange={set('date')}
        error={errors.date}
      />

      <CategorySelect
        mainCategory={values.mainCategory}
        subCategory={values.subCategory}
        onMainChange={setMain}
        onSubChange={setSub}
        mainError={errors.mainCategory}
        subError={errors.subCategory}
      />

      {/* Manual CHF fallback — shown when exchange rate API is unreachable */}
      {showManualCHF && isForeignCurrency && (
        <div className="bg-bg-secondary border border-accent-yellow p-4 flex flex-col gap-3">
          <div className="flex items-start gap-2">
            <span className="text-accent-yellow text-lg leading-none mt-0.5">⚠</span>
            <p className="text-accent-yellow text-sm font-medium">
              Exchange rate unavailable for {values.currency} on this date.
            </p>
          </div>
          <p className="text-sm" style={{ color: componentColors.AE_second_text }}>
            Please enter the equivalent amount in CHF manually.
          </p>
          <Input
            label={`${values.amount} ${values.currency} = ? CHF`}
            type="number"
            step="0.01"
            min="0.01"
            value={manualCHF}
            onChange={(e) => {
              setManualCHF(e.target.value);
              setManualCHFError('');
            }}
            placeholder="0.00"
            error={manualCHFError}
            autoFocus
          />
        </div>
      )}

      {conversionFailed && !showManualCHF && (
        <p className="text-accent-yellow text-sm bg-bg-secondary px-3 py-2">
          ⚠ Exchange rate API unreachable. Click Confirm to enter CHF amount manually.
        </p>
      )}

      <div
        className="flex flex-row mt-2"
        style={{ gap: addExpenseLayout.confirmCancel.gap, justifyContent: addExpenseLayout.confirmCancel.justify }}
      >
        <button
          type="submit"
          disabled={submitting || converting}
          aria-label={submitLabel}
          style={{ width: addExpenseLayout.confirmCancel.buttonSize, height: addExpenseLayout.confirmCancel.buttonSize }}
          className="
            flex items-center justify-center
            transition-opacity hover:opacity-70 active:opacity-50
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          {submitting || converting ? (
            <span className="font-medium text-sm" style={{ color: componentColors.AE_confirm }}>
              {converting ? 'Fetching rate…' : 'Saving…'}
            </span>
          ) : (
            <Icon
              src="/icons/confirm_icon_64.svg"
              size={addExpenseLayout.confirmCancel.iconSize}
              color={componentColors.AE_confirm}
              alt={submitLabel}
            />
          )}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel"
            style={{ width: addExpenseLayout.confirmCancel.buttonSize, height: addExpenseLayout.confirmCancel.buttonSize }}
            className="
              flex items-center justify-center
              transition-opacity hover:opacity-70 active:opacity-50
            "
          >
            <Icon
              src="/icons/cancel1_icon_64.svg"
              size={addExpenseLayout.confirmCancel.iconSize}
              color={componentColors.AE_cancel}
              alt="Cancel"
            />
          </button>
        )}
      </div>
    </form>
  );
}
