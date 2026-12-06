import { object } from './validation.js';
import { readRules } from './rules.js';
import { readTurns } from './actions.js';
export function readMatch(source) {
  object(source, '比赛');
  if (source.version !== 1) throw Error('仅支持比赛版本 1');
  const rules = readRules(source.rules);
  return { version: 1, rules, turns: readTurns(source.turns, rules.turns) };
}
