import { moves } from './moves.js';
import { drive } from './intent.js';
import { traction } from './traction.js';
import { resolveTraction } from './slip.js';
import { spend } from './stamina.js';
import { closeGrip } from './grip.js';
export function resolveEffort(team, key, ground) {
  const action = moves[key];
  const requested = drive(team, action);
  const capacity = traction(team, action, ground);
  const { force, slipped } = resolveTraction(requested, capacity);
  return {
    requested, capacity, force, slipped,
    team: { stamina: spend(team, action), grip: closeGrip(team, action, slipped), slips: team.slips + Number(slipped) },
  };
}
