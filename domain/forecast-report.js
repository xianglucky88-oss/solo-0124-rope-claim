import { moves } from './moves.js';
export function forecastReport(result) {
  if (!result.recommendation) return { ...result, summary: `无法继续预判：${result.terminal}`, rows: [] };
  return { ...result, summary: `稳健建议：${moves[result.recommendation].label}，展开 ${result.stats.nodes} 个节点`,
    rows: result.candidates.map(candidate => ({ 动作: moves[candidate.action].label,
      最差响应: moves[candidate.worst.response].label, 最差得分: candidate.worst.score.toFixed(3),
      最佳得分: candidate.best.score.toFixed(3), 条件波动: candidate.swing.toFixed(3),
      停止原因: candidate.worst.reason, 最差绳位: candidate.worst.end.rope.position.toFixed(3) })) };
}
