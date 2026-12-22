'use strict';
// Checks every reference value in tests/fixtures/calculations.json (FR-5, FR-18, S2).
const path = require('path');
const fx = require(path.join(__dirname, '..', '..', '..', 'tests', 'fixtures', 'calculations.json'));
const f = require('../src/finance');

describe('reference calculations (tests/fixtures/calculations.json)', () => {
  test('installment "0%": overpayment and monthly payment, ±1 KZT', () => {
    const i = fx.installment_0_percent.input;
    const r = f.installmentZeroPercent({ priceInstallment: i.price_installment, priceCash: i.price_cash, firstPayment: i.first_payment, months: i.months });
    expect(Math.abs(r.monthlyPayment - fx.installment_0_percent.expected.monthly_payment)).toBeLessThanOrEqual(1);
    expect(r.overpayment).toBe(fx.installment_0_percent.expected.overpayment);
  });

  test('annuity loan: payment and total, ±1 KZT', () => {
    const i = fx.annuity_loan.input;
    const r = f.annuityLoan({ principal: i.principal, annualRatePercent: i.annual_rate_percent, months: i.months });
    expect(Math.abs(r.monthlyPayment - fx.annuity_loan.expected.monthly_payment)).toBeLessThanOrEqual(1);
    expect(Math.abs(r.totalPaid - fx.annuity_loan.expected.total_paid)).toBeLessThanOrEqual(1);
  });

  test('credit card, minimum payment 5% (not less than 3 000): ±1 month, ±1% of total', () => {
    const i = fx.credit_card_minimum_payment.input;
    const e = fx.credit_card_minimum_payment.expected;
    const r = f.creditCardRepayment({ debt: i.debt, annualRatePercent: i.annual_rate_percent, paymentFor: f.minimumPaymentRule(5, 3000) });
    expect(Math.abs(r.monthsToRepay - e.months_to_repay)).toBeLessThanOrEqual(1);
    expect(Math.abs(r.totalPaid - e.total_paid) / e.total_paid).toBeLessThanOrEqual(0.01);
  });

  test('credit card, fixed payment 15 000: ±1 month, ±1% of total', () => {
    const i = fx.credit_card_fixed_payment.input;
    const e = fx.credit_card_fixed_payment.expected;
    const r = f.creditCardRepayment({ debt: i.debt, annualRatePercent: i.annual_rate_percent, paymentFor: f.fixedPaymentRule(i.monthly_payment) });
    expect(Math.abs(r.monthsToRepay - e.months_to_repay)).toBeLessThanOrEqual(1);
    expect(Math.abs(r.totalPaid - e.total_paid) / e.total_paid).toBeLessThanOrEqual(0.01);
  });

  test('micro-loan interest, ±1 KZT', () => {
    const i = fx.micro_loan_interest.input;
    const r = f.microLoanInterest({ principal: i.principal, monthlyRatePercent: i.monthly_rate_percent, months: i.months });
    expect(Math.abs(r.interest - fx.micro_loan_interest.expected.interest)).toBeLessThanOrEqual(1);
  });

  test('inflation loss, ±1 KZT', () => {
    const i = fx.inflation_loss.input;
    const r = f.inflationLoss({ cash: i.cash, inflationPercent: i.inflation_percent });
    expect(Math.abs(r.lossPerYear - fx.inflation_loss.expected.loss_per_year)).toBeLessThanOrEqual(1);
  });

  test('deposit real return, ±1 KZT', () => {
    const i = fx.deposit_real_return.input;
    const r = f.depositRealReturn({ deposit: i.deposit, nominalPercent: i.nominal_percent, inflationPercent: i.inflation_percent });
    expect(r.nominalIncome).toBe(fx.deposit_real_return.expected.nominal_income);
    expect(Math.abs(r.realGain - fx.deposit_real_return.expected.real_gain)).toBeLessThanOrEqual(1);
  });

  test('pyramid monthly return, ±1 percentage point', () => {
    const i = fx.pyramid_monthly_return.input;
    const r = f.compoundedReturnPercent({ weeklyPercent: i.weekly_percent, weeks: i.weeks });
    expect(Math.abs(r.monthlyReturnPercent - fx.pyramid_monthly_return.expected.monthly_return_percent)).toBeLessThanOrEqual(1);
  });
});

describe('input validation', () => {
  test('negative principal is rejected', () => {
    expect(() => f.annuityLoan({ principal: -1, annualRatePercent: 25, months: 24 })).toThrow(RangeError);
  });
  test('zero months is rejected', () => {
    expect(() => f.installmentZeroPercent({ priceInstallment: 1, priceCash: 1, firstPayment: 0, months: 0 })).toThrow(RangeError);
  });
  test('zero interest annuity splits principal evenly', () => {
    expect(f.annuityLoan({ principal: 12000, annualRatePercent: 0, months: 12 }).monthlyPayment).toBe(1000);
  });
  test('payment that never covers interest is detected', () => {
    expect(() => f.creditCardRepayment({ debt: 150000, annualRatePercent: 45, paymentFor: f.fixedPaymentRule(1000) })).toThrow();
  });
});
