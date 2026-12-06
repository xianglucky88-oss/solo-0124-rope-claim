import { allowed } from './tactic-policy.js';
export function replies(node, side) {
  const opponent = side === 'left' ? 'right' : 'left';
  return { own: allowed(node[side]), opposite: allowed(node[opponent]), opponent };
}
export function simultaneous(side, action, response) {
  return side === 'left' ? { left: action, right: response } : { left: response, right: action };
}
