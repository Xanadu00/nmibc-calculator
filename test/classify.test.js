// Self-check: classify() against every row of EAU Table 6.2 (Sylvester 2021).
const fs = require('fs'), assert = require('assert');
const html = fs.readFileSync(process.argv[2], 'utf8');
const src = html.split('/*LOGIC*/')[1].split('/*END*/')[0];
const classify = new Function(src + 'return classify;')();
const c = (gr, stage, n, o = {}) => {
  const f = { age: +(n >= 1), mult: +(n >= 2), big: +(n >= 3), stage, cis: !!o.cis, rec: !!o.rec };
  return classify(gr, f)[0];
};
const cases = [
  ['LG','Ta',0,{},'L'], ['LG','Ta',1,{},'L'], ['LG','Ta',2,{},'I'], ['LG','Ta',3,{},'H'],
  ['G1','Ta',1,{},'L'], ['G1','Ta',3,{},'I'], ['G2','Ta',2,{},'I'], ['G2','Ta',3,{},'H'],
  ['G1','T1',0,{},'L'], ['G1','T1',1,{},'I'], ['G1','T1',3,{},'H'],
  ['LG','T1',0,{},'L'], ['LG','T1',1,{},'I'], ['LG','T1',2,{},'H'],
  ['HG','Ta',1,{},'I'], ['HG','Ta',2,{},'H'], ['G3','Ta',3,{},'H'],
  ['G2','T1',0,{},'I'], ['G2','T1',1,{},'H'],
  ['HG','T1',0,{},'H'], ['G3','T1',2,{},'H'], ['HG','T1',3,{},'V'],
  ['HG','Ta',2,{cis:1},'H'], ['G3','Ta',3,{cis:1},'V'], ['LG','Ta',3,{cis:1},'H'],
  ['G2','T1',1,{cis:1},'H'], ['G2','T1',2,{cis:1},'V'], ['G1','T1',3,{cis:1},'H'],
  ['HG','T1',0,{cis:1},'H'], ['G3','T1',1,{cis:1},'V'],
  ['LG','Ta',0,{rec:1},'I'], ['G1','T1',0,{rec:1},'I'], ['LG','Ta',3,{rec:1},'H'], ['HG','T1',3,{rec:1},'V'],
];
for (const [gr, st, n, o, want] of cases) assert.strictEqual(c(gr, st, n, o), want, `${st} ${gr} n=${n} ${JSON.stringify(o)}`);
// mixed factors: size only should behave like age only
assert.strictEqual(classify('LG', { age:0, mult:0, big:1, stage:'Ta', cis:false, rec:false })[0], 'L');
console.log(`ok: ${cases.length + 1} casi`);
