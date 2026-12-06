import { moves } from '../domain/moves.js';
export function playControls(ui, read, submit) {
  const selectors = ['左队', '右队'].map((side, index) => {
    const label = document.createElement('label');
    const box = document.createElement('select');
    box.setAttribute('aria-label', side);
    for (const [key, rule] of Object.entries(moves)) box.add(new Option(rule.label, key));
    box.value = index === 0 ? 'hold' : 'pull';
    label.append(`${side} `, box);
    ui.controls.append(label);
    return box;
  });
  const act = document.createElement('button');
  act.className = 'primary'; act.textContent = '同时拉绳'; act.disabled = true;
  ui.controls.append(act);
  act.addEventListener('click', async () => {
    const result = read();
    if (!result || result.state.verdict.reason !== 'open') return;
    const [left, right] = selectors.map(box => box.value);
    act.disabled = true;
    await submit({ ...result.input, turns: [...result.input.turns, { left, right }] });
    act.disabled = read()?.state.verdict.reason !== 'open';
  });
  return act;
}
