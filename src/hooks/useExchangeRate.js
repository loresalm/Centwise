import { useState } from 'react';
import { getExchangeRate, applyRate } from '../utils/exchangeRate';

export function useExchangeRate() {
  const [converting, setConverting] = useState(false);
  const [conversionFailed, setConversionFailed] = useState(false);

  const convert = async (amount, currency) => {
    if (currency === 'CHF') {
      return { amountInCHF: amount, conversionRate: 1, failed: false };
    }

    setConverting(true);
    setConversionFailed(false);
    try {
      const rate = await getExchangeRate(currency);
      const amountInCHF = applyRate(amount, rate);
      return { amountInCHF, conversionRate: rate, failed: false };
    } catch {
      setConversionFailed(true);
      return { failed: true };
    } finally {
      setConverting(false);
    }
  };

  const resetConversion = () => setConversionFailed(false);

  return { convert, converting, conversionFailed, resetConversion };
}
