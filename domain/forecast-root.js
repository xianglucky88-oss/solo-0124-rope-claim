import { makeForecastState, advance } from './forecast-state.js';
import { replies, simultaneous } from './forecast-choices.js';
import { stopReason } from './forecast-terminal.js';
import { search } from './forecast-search.js';
export function forecastRoot(outcome, rules, config) {
  const node = makeForecastState(outcome, config);
  const stats = { nodes: 0, leaves: 0, pruned: 0, stops: {} };
  if (stopReason(node)) return { candidates: [], recommendation: null, stats, terminal: stopReason(node) };
  const { own, opposite } = replies(node, config.side);
  // Every root response is searched with a full window so reported alternatives are exact.
  const candidates = own.map(action => {
    const outcomes = opposite.map(response => {
      const next = advance(node, simultaneous(config.side, action, response), rules);
      const result = search(next, rules, config, stats);
      return { response, ...result, line: [{ turn: next.turn, ...simultaneous(config.side, action, response),
        rope: next.state.rope, left: next.state.left, right: next.state.right }, ...result.line] };
    });
    const worst = outcomes.reduce((a,b) => a.score <= b.score ? a : b);
    const best = outcomes.reduce((a,b) => a.score >= b.score ? a : b);
    return { action, worst, best, outcomes, swing: best.score - worst.score };
  });
  const recommendation = candidates.reduce((a,b) => a.worst.score >= b.worst.score ? a : b).action;
  return { recommendation, candidates, stats, terminal: null };
}
