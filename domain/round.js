import { resolveEffort } from './effort.js';
import { nextRope } from './rope.js';
import { verdict } from './verdict.js';
export function round(state, actions, rules, turn) {
  const left = resolveEffort(state.left, actions.left, rules.ground);
  const right = resolveEffort(state.right, actions.right, rules.ground);
  const rope = nextRope(state.rope, left.force, right.force, rules.inertia);
  return {
    state: { left: left.team, right: right.team, rope, verdict: verdict(rope, rules, turn) },
    row: { turn, left, right, position: rope.position, speed: rope.speed },
  };
}
