export function traction(team, action, ground) {
  return 0.52 * (ground + action.bracing) * (0.38 + team.grip / 100);
}
