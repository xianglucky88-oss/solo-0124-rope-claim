import { round } from './round.js';
import { startPolicy, useMove } from './tactic-policy.js';
export function makeForecastState(outcome, forecast) {
  return { state: outcome.state, turn: outcome.history.length,
    remaining: forecast.depth, left: startPolicy(forecast.left), right: startPolicy(forecast.right) };
}
export function advance(node, choices, rules) {
  if (node.state.verdict.reason !== 'open' || node.remaining <= 0) throw Error('预判节点已结束');
  const result = round(node.state, choices, rules, node.turn + 1);
  return { state: result.state, turn: node.turn + 1, remaining: node.remaining - 1,
    left: useMove(node.left, choices.left), right: useMove(node.right, choices.right) };
}
