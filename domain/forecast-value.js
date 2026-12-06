export function forecastValue(node, rules, forecast, reason) {
  const { state } = node;
  const own = state[forecast.side];
  const remote = state[forecast.side === 'left' ? 'right' : 'left'];
  const sign = forecast.side === 'left' ? -1 : 1;
  const position = sign * state.rope.position / rules.line;
  const momentum = sign * state.rope.speed / rules.line;
  const deficit = Math.max(0, forecast.reserve - own.stamina) / 100;
  const stamina = forecast.staminaWeight * (own.stamina - remote.stamina) / 100;
  const grip = (own.grip - remote.grip) / 200;
  const terms = { position, momentum: momentum * 0.4, stamina, grip, reservePenalty: -deficit * 2 };
  const winner = state.verdict.winner;
  // Outcome dominates non-terminal advantage. Earlier wins and later losses break ties.
  let terminal = winner ? (winner === forecast.side ? 100 + node.remaining : -100 - node.remaining) : 0;
  if (reason === '左队动作耗尽') terminal = forecast.side === 'left' ? -20 : 20;
  if (reason === '右队动作耗尽') terminal = forecast.side === 'right' ? -20 : 20;
  if (state.verdict.reason === 'draw') return { score: 0, terms, terminal: 0 };
  return { score: terminal + Object.values(terms).reduce((a,b) => a+b,0), terms, terminal };
}
