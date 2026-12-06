import { allowed } from './tactic-policy.js';
export function stopReason(node) {
  if (node.state.verdict.reason !== 'open') return '终局';
  if (!node.remaining) return '预判边界';
  const left = allowed(node.left).length;
  const right = allowed(node.right).length;
  if (!left && !right) return '双方动作耗尽';
  if (!left) return '左队动作耗尽';
  if (!right) return '右队动作耗尽';
  return null;
}
