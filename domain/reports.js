import { sides, reasons } from './labels.js';
export function statusText({ state }) {
  const { winner, reason } = state.verdict;
  return winner ? `${sides[winner]}获胜 · ${reasons[reason]}` : reasons[reason];
}
export function forceRows({ history }) {
  return history.map(({ turn, left, right, position, speed }) => ({
    轮次: turn, 左队拉力: left.force.toFixed(3), 右队拉力: right.force.toFixed(3),
    左队滑脱: left.slipped ? '是' : '否', 右队滑脱: right.slipped ? '是' : '否',
    绳位: position.toFixed(3), 速度: speed.toFixed(3),
  }));
}
