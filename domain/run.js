import { readMatch } from './input.js';
import { replay } from './replay.js';
import { statusText, forceRows } from './reports.js';
export function run(raw) {
  const input = readMatch(raw);
  const outcome = replay(input);
  return { input, ...outcome, status: statusText(outcome), rows: forceRows(outcome) };
}
