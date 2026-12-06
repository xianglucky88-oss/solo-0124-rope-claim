import { arena } from './arena.js';
import { playControls } from './play.js';
import { saveInput } from './download.js';
let button;
export function mount(ui, read, submit) { button = playControls(ui, read, submit); }
export function paint(ui, result) {
  const { rope, left, right, verdict } = result.state;
  arena(ui.preview, rope, result.input.rules.line, result.status);
  ui.view.textContent = `左队 体力 ${left.stamina}、握持 ${left.grip}　｜　右队 体力 ${right.stamina}、握持 ${right.grip}`;
  button.disabled = verdict.reason !== 'open';
  return `第 ${result.history.length} / ${result.input.rules.turns} 轮 · ${result.status}`;
}
export function saveAsset(ui, result) { saveInput(result.input, 'rope-claim-replay'); }
