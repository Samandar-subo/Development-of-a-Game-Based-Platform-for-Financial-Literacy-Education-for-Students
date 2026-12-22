'use strict';
// Simulation service: applies a player's choice to the session state on the
// server (FR-9, NFR-4). The client never sends balances; it sends only
// { stepId, optionId } and receives the recalculated state and feedback.
const finance = require('./finance');

const clamp0 = (n) => (n < 0 ? 0 : Math.round(n));

function freeAmount(profile) {
  return Math.max(0, profile.income - profile.expenses);
}

/** Pure function: (state, effect, profile) -> new state. */
function applyEffect(state, effect, profile) {
  const free = freeAmount(profile);
  const s = { ...state };
  switch (effect.type) {
    case 'none':
      break;
    case 'spend_free':
      s.balance -= free;
      break;
    case 'save_percent_of_free': {
      const amount = Math.round(free * effect.percent / 100);
      s.balance -= amount;
      s.savings += amount;
      break;
    }
    case 'pay_from_own': {
      // Savings first, then the card; whatever is missing becomes debt.
      let rest = effect.cost;
      const fromSavings = Math.min(rest, s.savings);
      rest -= fromSavings;
      const fromBalance = Math.min(rest, Math.max(0, s.balance));
      rest -= fromBalance;
      s.savings -= fromSavings;
      s.balance -= fromBalance;
      s.debt += rest;
      break;
    }
    case 'micro_loan': {
      const { interest } = finance.microLoanInterest(effect);
      s.debt += effect.principal + interest;
      break;
    }
    case 'add_debt':
      s.debt += effect.amount;
      break;
    default:
      throw new Error(`unknown effect type: ${effect.type}`);
  }
  return { balance: clamp0(s.balance), savings: clamp0(s.savings), debt: clamp0(s.debt), points: state.points };
}

function initialState(profile) {
  return { balance: freeAmount(profile), savings: profile.savings, debt: profile.debt, points: 0 };
}

/** Public view of a step: the client gets ids and labels, not effects or scores. */
function publicStep(scenario, stepId) {
  if (!stepId) return null;
  const step = scenario.steps[stepId];
  return {
    id: stepId,
    text: step.text,
    options: Object.entries(step.options).map(([id, o]) => ({ id, label: o.label })),
  };
}

function decide(scenario, session, stepId, optionId) {
  if (session.status !== 'active') return { error: 'session_finished', status: 409 };
  if (stepId !== session.currentStep) return { error: 'wrong_step', status: 409 };
  const option = scenario.steps[stepId].options[optionId];
  if (!option) return { error: 'unknown_option', status: 400 };

  const after = applyEffect(session.state, option.effect, session.profile);
  after.points = session.state.points + option.points;
  const decision = {
    stepId, optionId, good: option.good, points: option.points,
    error: option.error || null, why: option.why, stateAfter: after,
  };
  session.decisions.push(decision);
  session.state = after;
  session.currentStep = option.next;
  if (!option.next) session.status = 'finished';
  return { decision };
}

function summary(session) {
  const d = session.decisions;
  return {
    state: session.state,
    goodDecisions: d.filter((x) => x.good).length,
    totalDecisions: d.length,
    errors: [...new Set(d.filter((x) => x.error).map((x) => x.error))],
  };
}

module.exports = { applyEffect, initialState, publicStep, decide, summary, freeAmount };
