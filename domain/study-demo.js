import { demo } from './demo.js';
export function studyDemo() {
  return { ...demo(), turns: [{ left: 'hold', right: 'pull' }, { left: 'pull', right: 'reset' }],
    study: { side: 'left', depth: 4, reserve: 45, staminaWeight: 0.7,
      left: { quota: { pull: 2, hold: 3, reset: 2 }, repeat: 2 },
      right: { quota: { pull: 2, hold: 2, reset: 3 }, repeat: 2 } } };
}
