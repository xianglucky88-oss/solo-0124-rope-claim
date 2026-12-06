import { clamp } from './bounds.js';
export function spend(team, action) {
  return clamp(team.stamina - action.cost, 0, 100);
}
