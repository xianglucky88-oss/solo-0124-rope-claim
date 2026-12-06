import { freshTeam } from './team.js';
export function initialState() {
  return { left: freshTeam(), right: freshTeam(), rope: { position: 0, speed: 0 }, verdict: { winner: null, reason: 'open' } };
}
