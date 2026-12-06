import { study } from './study.js';
import { readMatch } from './input.js';
import { replay } from './replay.js';
import { statusText, forceRows } from './reports.js';
export function run(raw) {
  const input = readMatch(raw);
  const outcome = replay(input);
  if (raw.study !== undefined) input.study = raw.study;
  return { input, ...outcome, status: statusText(outcome), rows: forceRows(outcome), ...(raw.study === undefined ? {} : { study: study(raw.study, outcome, input.rules) }) };
}
