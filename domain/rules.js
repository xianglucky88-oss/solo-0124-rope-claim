import { integer, object, within } from './validation.js';
export function readRules(value) {
  object(value, '赛制');
  return {
    line: within(value.line, 2, 20, '拉线距离'), turns: integer(value.turns, 3, 40, '轮数'),
    ground: within(value.ground, 0.45, 1, '地面抓地'), inertia: within(value.inertia, 0, 0.85, '绳惯性'),
  };
}
