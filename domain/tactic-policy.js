import { moves } from './moves.js';
export function startPolicy(settings) {
  return { quota: { ...settings.quota }, repeat: settings.repeat, last: null, streak: 0 };
}
export function allowed(policy) {
  return Object.keys(moves).filter(key => policy.quota[key] > 0 &&
    (policy.last !== key || policy.streak < policy.repeat));
}
export function useMove(policy, key) {
  if (!allowed(policy).includes(key)) throw Error('策略动作超出配额');
  return { ...policy, quota: { ...policy.quota, [key]: policy.quota[key] - 1 },
    last: key, streak: policy.last === key ? policy.streak + 1 : 1 };
}
