'use strict';
// Financial formulas used by the simulation service (FR-5, FR-9, FR-18).
// All money values are integer tenge (KZT). Rounding happens only at the
// boundaries described for each function, so results can be compared with
// tests/fixtures/calculations.json.

function assertNonNegative(name, value) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name} must be a non-negative finite number`);
  }
}

/** "0%" instalment: the overpayment is hidden in the price. */
function installmentZeroPercent({ priceInstallment, priceCash, firstPayment, months }) {
  assertNonNegative('priceInstallment', priceInstallment);
  assertNonNegative('priceCash', priceCash);
  assertNonNegative('firstPayment', firstPayment);
  if (!Number.isInteger(months) || months <= 0) throw new RangeError('months must be a positive integer');
  return {
    monthlyPayment: Math.round((priceInstallment - firstPayment) / months),
    overpayment: priceInstallment - priceCash,
  };
}

/** Annuity loan: pay = P * r / (1 - (1 + r)^-n), r = annual / 12 / 100. */
function annuityLoan({ principal, annualRatePercent, months }) {
  assertNonNegative('principal', principal);
  assertNonNegative('annualRatePercent', annualRatePercent);
  if (!Number.isInteger(months) || months <= 0) throw new RangeError('months must be a positive integer');
  const r = annualRatePercent / 12 / 100;
  const pay = r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months));
  return { monthlyPayment: Math.round(pay), totalPaid: Math.round(pay * months) };
}

/**
 * Credit card repayment. Each month interest is added to the balance, then the
 * payment is made. paymentFor(balance) returns the planned payment; the last
 * payment never exceeds the balance. Simplified model: no fees or penalties.
 */
function creditCardRepayment({ debt, annualRatePercent, paymentFor, maxMonths = 1200 }) {
  assertNonNegative('debt', debt);
  const r = annualRatePercent / 12 / 100;
  let balance = debt;
  let months = 0;
  let total = 0;
  while (balance > 0.005) {
    if (months >= maxMonths) throw new Error('debt is not repaid within maxMonths');
    balance += balance * r;
    const pay = Math.min(paymentFor(balance), balance);
    if (pay <= balance * r / (1 + r) && pay < balance) throw new Error('payment does not cover interest');
    balance -= pay;
    total += pay;
    months += 1;
  }
  return { monthsToRepay: months, totalPaid: Math.round(total) };
}

const minimumPaymentRule = (percent, floor) => (balance) => Math.max(floor, balance * percent / 100);
const fixedPaymentRule = (amount) => () => amount;

/** Micro-loan with simple monthly interest (no capitalisation). */
function microLoanInterest({ principal, monthlyRatePercent, months }) {
  assertNonNegative('principal', principal);
  return { interest: Math.round(principal * monthlyRatePercent / 100 * months) };
}

/** Purchasing power lost by cash in one year. */
function inflationLoss({ cash, inflationPercent }) {
  assertNonNegative('cash', cash);
  return { lossPerYear: Math.round(cash * inflationPercent / 100) };
}

/** Real gain of a deposit: deposit * ((1 + nominal) / (1 + inflation) - 1). */
function depositRealReturn({ deposit, nominalPercent, inflationPercent }) {
  assertNonNegative('deposit', deposit);
  const nominal = nominalPercent / 100;
  const inflation = inflationPercent / 100;
  return {
    nominalIncome: Math.round(deposit * nominal),
    realGain: Math.round(deposit * ((1 + nominal) / (1 + inflation) - 1)),
  };
}

/** Compounded "pyramid" return, in whole percent. */
function compoundedReturnPercent({ weeklyPercent, weeks }) {
  return { monthlyReturnPercent: Math.round((Math.pow(1 + weeklyPercent / 100, weeks) - 1) * 100) };
}

module.exports = {
  installmentZeroPercent,
  annuityLoan,
  creditCardRepayment,
  minimumPaymentRule,
  fixedPaymentRule,
  microLoanInterest,
  inflationLoss,
  depositRealReturn,
  compoundedReturnPercent,
};
