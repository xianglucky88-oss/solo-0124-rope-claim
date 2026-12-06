import { integer, object, within } from './validation.js';
import { moves } from './moves.js';
const keys = Object.keys(moves);
function policy(raw, side) {
  object(raw, `${side}侧策略`);
  const quota = Object.fromEntries(keys.map(key => [key, integer(raw.quota?.[key], 0, 8, `${side} ${key} 可用次数`)]));
  return { quota, repeat: integer(raw.repeat, 1, 6, '连续动作上限') };
}
export function readForecast(raw) {
  object(raw, '战术预判');
  if (raw.side !== 'left' && raw.side !== 'right') throw Error('选择己方队伍');
  return { side: raw.side, depth: integer(raw.depth, 1, 5, '预判轮数'),
    left: policy(raw.left, '左'), right: policy(raw.right, '右'),
    reserve: within(raw.reserve, 0, 100, '期望保留体力'),
    staminaWeight: within(raw.staminaWeight, 0, 2, '体力权重') };
}
