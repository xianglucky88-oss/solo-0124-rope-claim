export function resolveTraction(requested, capacity) {
  if (requested <= capacity) return { force: requested, slipped: false };
  return { force: Math.max(capacity * 0.28, capacity - (requested - capacity) * 0.32), slipped: true };
}
