import assert from 'node:assert/strict';
import { demo } from '../domain/demo.js';
import { run } from '../domain/run.js';
const checks = {
  empty() {
    assert.equal(run(demo()).state.rope.position, 0);
  },
  symmetry() {
    const x=demo();
    x.turns=[{left:'hold',right:'hold'}];
    assert.equal(run(x).state.rope.position,0);
  },
  slip() {
    const x=demo();
    x.rules.ground=.45;
    x.turns=[{left:'pull',right:'reset'}];
    assert.equal(run(x).history[0].left.slipped,true);
  },
  recovery() {
    const x=demo();
    x.turns=[{left:'pull',right:'pull'},{left:'reset',right:'reset'}];
    const out=run(x);
    assert.equal(out.state.left.stamina,97);
    assert.ok(out.state.left.grip>out.history[0].left.team.grip);
  },
  line() {
    const x=demo();
    x.rules.line=2;
    x.turns=Array.from({length:4},()=>({left:'hold',right:'reset'}));
    const out=run(x);
    assert.deepEqual(out.state.verdict,{winner:'left',reason:'line'});
  },
  time() {
    const x=demo();
    x.rules.turns=3;
    x.turns=Array.from({length:3},()=>({left:'hold',right:'reset'}));
    assert.deepEqual(run(x).state.verdict,{winner:'left',reason:'time'});
  },
  draw() {
    const x=demo();
    x.rules.turns=3;
    x.turns=Array.from({length:3},()=>({left:'hold',right:'hold'}));
    assert.equal(run(x).state.verdict.reason,'draw');
  },
  finished() {
    const x=demo();
    x.rules.line=2;
    x.turns=Array.from({length:8},()=>({left:'hold',right:'reset'}));
    assert.throws(()=>run(x),/已经结束/);
  },
  invalid() {
    const x=demo();
    x.turns=[{left:'toString',right:'pull'}];
    assert.throws(()=>run(x),/未知招式/);
  },
  roundtrip() {
    const x=demo();
    x.turns=[{left:'reset',right:'hold'}];
    assert.deepEqual(run(JSON.parse(JSON.stringify(x))),run(x));
  },
};
const chosen = process.argv[2];
if (chosen && !Object.hasOwn(checks, chosen)) throw Error(`未知流程 ${chosen}`);
for (const [id, check] of Object.entries(checks)) {
  if (chosen && id !== chosen) continue;
  check();
  console.log(`流程通过 ${id}`);
}
