export function drive(team, action) {
  return action.drive * (0.27 + 0.73 * (team.stamina / 100));
}
