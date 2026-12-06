export function verdict(rope, rules, elapsed) {
  if (rope.position <= -rules.line) return { winner: 'left', reason: 'line' };
  if (rope.position >= rules.line) return { winner: 'right', reason: 'line' };
  if (elapsed < rules.turns) return { winner: null, reason: 'open' };
  if (Math.abs(rope.position) < 1e-9) return { winner: null, reason: 'draw' };
  return { winner: rope.position < 0 ? 'left' : 'right', reason: 'time' };
}
