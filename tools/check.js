import { studyDemo } from '../domain/study-demo.js';
import { readForecast } from '../domain/forecast-input.js';
import { makeForecastState, advance } from '../domain/forecast-state.js';
import { stopReason } from '../domain/forecast-terminal.js';
import { forecastValue } from '../domain/forecast-value.js';
import { replies, simultaneous } from '../domain/forecast-choices.js';
import assert from 'node:assert/strict';
import { demo } from '../domain/demo.js';
import { run } from '../domain/run.js';
const checks = {
  forecast_exact() {
    const x=studyDemo(); x.study.depth=3;
    const result=run(x);
    const config=readForecast(x.study), node=makeForecastState(result,config);
    function exhaustive(n) {
      const reason=stopReason(n);
      if(reason) return forecastValue(n,result.input.rules,config,reason).score;
      const {own,opposite}=replies(n,config.side);
      return Math.max(...own.map(a=>Math.min(...opposite.map(b=>exhaustive(advance(n,simultaneous(config.side,a,b),result.input.rules))))));
    }
    for(const c of result.study.candidates) for(const o of c.outcomes) assert.equal(o.score,exhaustive(advance(node,simultaneous(config.side,c.action,o.response),result.input.rules)));
  },
  forecast_quota() {
    const x=studyDemo(); x.study.left.quota={pull:0,hold:0,reset:2}; x.study.left.repeat=1;
    const out=run(x).study;
    assert.deepEqual(out.candidates.map(c=>c.action),['reset']);
    assert.equal(out.candidates[0].worst.reason,'左队动作耗尽');
  },
  forecast_terminal() {
    const x=studyDemo(); x.rules.turns=3; x.turns=Array.from({length:3},()=>({left:'hold',right:'hold'}));
    assert.equal(run(x).study.recommendation,null);
  },
  forecast_symmetry() {
    const x=studyDemo(); x.turns=[]; x.study.right=structuredClone(x.study.left); x.study.depth=2;
    const a=run(x).study; x.study.side='right'; const b=run(x).study;
    assert.equal(a.recommendation,b.recommendation); assert.deepEqual(a.candidates.map(c=>c.worst.score),b.candidates.map(c=>c.worst.score));
  },
  forecast_roundtrip() {
    const x=studyDemo(); const a=run(x); assert.ok(a.study.stats.pruned>0); assert.deepEqual(run(a.input),a);
  },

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
