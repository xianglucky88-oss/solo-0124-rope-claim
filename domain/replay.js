import { initialState } from './state.js';
import { round } from './round.js';
export function replay(match) {
  let state = initialState();
  const history = [];
  for (const action of match.turns) {
    if (state.verdict.reason !== 'open') throw Error('比赛已经结束，录像还有多余动作');
    const update = round(state, action, match.rules, history.length + 1);
    state = update.state;
    history.push(update.row);
  }
  return { state, history };
}
