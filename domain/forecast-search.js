import { advance } from './forecast-state.js';
import { stopReason } from './forecast-terminal.js';
import { forecastValue } from './forecast-value.js';
import { replies, simultaneous } from './forecast-choices.js';
export function search(node, rules, config, stats, floor = -Infinity, ceiling = Infinity) {
  stats.nodes += 1;
  const reason = stopReason(node);
  if (reason) {
    stats.leaves += 1;
    stats.stops[reason] = (stats.stops[reason] ?? 0) + 1;
    const value = forecastValue(node, rules, config, reason);
    return { ...value, reason, line: [], end: node.state };
  }
  const { own, opposite } = replies(node, config.side);
  let best = null;
  for (const action of own) {
    let worst = null;
    let responseCeiling = ceiling;
    for (const response of opposite) {
      const moves = simultaneous(config.side, action, response);
      const next = advance(node, moves, rules);
      const result = search(next, rules, config, stats, floor, responseCeiling);
      if (!worst || result.score < worst.score) {
        worst = { ...result, line: [{ turn: next.turn, ...moves, rope: next.state.rope,
          left: next.state.left, right: next.state.right }, ...result.line] };
      }
      responseCeiling = Math.min(responseCeiling, worst.score);
      if (responseCeiling <= floor) { stats.pruned += 1; break; }
    }
    if (!best || worst.score > best.score) best = worst;
    floor = Math.max(floor, best.score);
    if (floor >= ceiling) { stats.pruned += 1; break; }
  }
  return best;
}
