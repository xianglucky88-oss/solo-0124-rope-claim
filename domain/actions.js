import { moves } from './moves.js';
import { object } from './validation.js';
export function readTurns(turns, cap) {
  if (!Array.isArray(turns) || turns.length > cap) throw Error('出招记录超过轮数上限');
  return turns.map((pair, i) => {
    object(pair, `第 ${i + 1} 轮`);
    if (!Object.hasOwn(moves, pair.left) || !Object.hasOwn(moves, pair.right)) throw Error(`第 ${i + 1} 轮有未知招式`);
    return { left: pair.left, right: pair.right };
  });
}
