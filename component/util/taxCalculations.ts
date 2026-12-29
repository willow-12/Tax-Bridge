import {
    BUSINESS_TAX_BRACKETS,
    CORPORATE_TAX_RATE,
    DIVIDEND_WHT_RATE,
    EMPLOYMENT_TAX_BRACKETS,
    PENSION_RATE,
    TOT_SPECIAL_RATE,
    TOT_STANDARD_RATE,
    VAT_RATE,
    VAT_THRESHOLD,
    WITHHOLDING_TAX_RATE,
    WITHHOLDING_TAX_THRESHOLD,
} from '../constants/taxRates';

export function calculateEmploymentTax(grossSalary: number, includePension: boolean) {
  const pension = includePension ? grossSalary * PENSION_RATE : 0;
  const taxableIncome = grossSalary - pension;

  const bracket = EMPLOYMENT_TAX_BRACKETS.find(
    (b) => taxableIncome >= b.min && taxableIncome <= b.max
  );

  const incomeTax = bracket ? Math.max(0, taxableIncome * bracket.rate - bracket.deduction) : 0;
  const netPay = grossSalary - pension - incomeTax;

  return {
    grossSalary,
    pension: Math.round(pension * 100) / 100,
    taxableIncome: Math.round(taxableIncome * 100) / 100,
    incomeTax: Math.round(incomeTax * 100) / 100,
    netPay: Math.round(netPay * 100) / 100,
    bracket: bracket ? `${(bracket.rate * 100).toFixed(0)}%` : '0%',
  };
}

export function calculateBusinessTax(annualRevenue: number, allowableExpenses: number) {
  const netProfit = annualRevenue - allowableExpenses;
  if (netProfit <= 0) return { annualRevenue, allowableExpenses, netProfit: 0, taxAmount: 0, afterTaxProfit: 0, rate: '0%' };

  const bracket = BUSINESS_TAX_BRACKETS.find((b) => netProfit >= b.min && netProfit <= b.max);
  const taxAmount = bracket ? Math.max(0, netProfit * bracket.rate - bracket.deduction) : 0;

  return {
    annualRevenue,
    allowableExpenses,
    netProfit: Math.round(netProfit * 100) / 100,
    taxAmount: Math.round(taxAmount * 100) / 100,
    afterTaxProfit: Math.round((netProfit - taxAmount) * 100) / 100,
    rate: bracket ? `${(bracket.rate * 100).toFixed(0)}%` : '0%',
  };
}

export function calculateVAT(priceExclVAT: number) {
  const vatAmount = priceExclVAT * VAT_RATE;
  return {
    priceExclVAT: Math.round(priceExclVAT * 100) / 100,
    vatAmount: Math.round(vatAmount * 100) / 100,
    totalPrice: Math.round((priceExclVAT + vatAmount) * 100) / 100,
  };
}

export function calculateVATReverse(priceInclVAT: number) {
  const priceExcl = priceInclVAT / (1 + VAT_RATE);
  const vatAmount = priceInclVAT - priceExcl;
  return {
    priceExclVAT: Math.round(priceExcl * 100) / 100,
    vatAmount: Math.round(vatAmount * 100) / 100,
    totalPrice: priceInclVAT,
  };
}

export function determineVATorTOT(annualTurnover: number, isSpecialService: boolean = false) {
  if (annualTurnover >= VAT_THRESHOLD) {
    return { type: 'VAT', rate: VAT_RATE, taxAmount: null, message: 'You must register for VAT. Rate: 15% on taxable supplies.' };
  }
  const rate = isSpecialService ? TOT_SPECIAL_RATE : TOT_STANDARD_RATE;
  return {
    type: 'TOT',
    rate,
    taxAmount: Math.round(annualTurnover * rate * 100) / 100,
    message: isSpecialService
      ? 'You fall under TOT at 10% (special services e.g. tractors, heavy machinery)'
      : 'You fall under TOT at 2% (standard local goods & services)',
  };
}

export function calculateCorporateTax(netProfit: number, dividendDeclared: number = 0) {
  const corporateTax = netProfit * CORPORATE_TAX_RATE;
  const afterTaxProfit = netProfit - corporateTax;
  const dividendWHT = dividendDeclared * DIVIDEND_WHT_RATE;

  return {
    netProfit: Math.round(netProfit * 100) / 100,
    corporateTax: Math.round(corporateTax * 100) / 100,
    afterTaxProfit: Math.round(afterTaxProfit * 100) / 100,
    dividendDeclared: Math.round(dividendDeclared * 100) / 100,
    dividendWHT: Math.round(dividendWHT * 100) / 100,
    netDividend: Math.round((dividendDeclared - dividendWHT) * 100) / 100,
    totalTax: Math.round((corporateTax + dividendWHT) * 100) / 100,
  };
}

export function calculateWithholdingTax(purchaseAmount: number) {
  if (purchaseAmount <= WITHHOLDING_TAX_THRESHOLD) {
    return { purchaseAmount, whtAmount: 0, netPayable: purchaseAmount, applies: false };
  }
  const whtAmount = purchaseAmount * WITHHOLDING_TAX_RATE;
  return {
    purchaseAmount: Math.round(purchaseAmount * 100) / 100,
    whtAmount: Math.round(whtAmount * 100) / 100,
    netPayable: Math.round((purchaseAmount - whtAmount) * 100) / 100,
    applies: true,
  };
}
