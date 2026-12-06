import { clamp } from './bounds.js';
export function closeGrip(team, action, slipped) {
  return clamp(team.grip + action.grip - (slipped ? 8 : 0), 0, 100);
}
