// Self-check: EORTC 2006, CUETO 2009, EORTC-BCG 2016 scores, re-TURBT rule and data-table sanity.
const fs = require('fs'), assert = require('assert');
const html = fs.readFileSync(process.argv[2], 'utf8');
const src = html.split('/*LOGIC*/')[1].split('/*END*/')[0];
const M = new Function(src + 'return {eortc,cueto,ebcg,reTurbt,P,EO,CU,EB};')();
const base = { num: '1', rec: '0', big: 0, stage: 'Ta', cis: false, sex: 'M', age: 'a' };
const pt = (o) => Object.assign({}, base, o);
let n = 0;
const eq = (a, b, msg) => { assert.deepStrictEqual(a, b, msg); n++; };

// EORTC 2006 (Sylvester, Eur Urol 2006, tab. punteggi)
eq(M.eortc(base, 'G1'), { r: 0, p: 0, rg: 0, pg: 0 }, 'EORTC minimo');
eq(M.eortc(pt({ num: '8', big: 1, rec: '2', stage: 'T1', cis: true }), 'G3'), { r: 17, p: 23, rg: 3, pg: 3 }, 'EORTC massimo');
eq(M.eortc(pt({ big: 1, stage: 'T1' }), 'G3'), { r: 6, p: 12, rg: 2, pg: 2 }, 'EORTC T1G3 singolo >=3cm');
eq(M.eortc(base, 'G2'), { r: 1, p: 0, rg: 1, pg: 0 }, 'EORTC TaG2');
eq(M.eortc(pt({ num: '2' }), 'G1'), { r: 3, p: 3, rg: 1, pg: 1 }, 'EORTC 2-3 tumori = 2-7');
eq(M.eortc(pt({ num: '4', rec: '1' }), 'G1'), { r: 5, p: 5, rg: 2, pg: 1 }, 'EORTC 4-7 + <=1/anno');
eq(M.eortc(pt({ cis: true }), 'G1').p, 6, 'EORTC CIS progressione 6');

// CUETO 2009 (Fernandez-Gomez, J Urol 2009)
eq(M.cueto(base, 'G1'), { r: 0, p: 0, rg: 0, pg: 0 }, 'CUETO minimo');
eq(M.cueto(pt({ sex: 'F', age: 'c', rec: '1', num: '4', cis: true, stage: 'T1' }), 'G3'), { r: 16, p: 14, rg: 3, pg: 3 }, 'CUETO massimo');
eq(M.cueto(pt({ age: 'c', big: 1, stage: 'T1' }), 'G3'), { r: 5, p: 10, rg: 1, pg: 3 }, 'CUETO esempio');
eq(M.cueto(pt({ num: '2' }), 'G1').r, 0, 'CUETO 2-3 tumori = <=3');
eq(M.cueto(pt({ age: 'b' }), 'G2'), { r: 2, p: 2, rg: 0, pg: 0 }, 'CUETO 60-70 G2');
eq(M.cueto(pt({ stage: 'T1' }), 'G1').r, 0, 'CUETO T1 non pesa sulla recidiva');

// EORTC-BCG 2016 (Cambier)
eq(M.ebcg(pt({ rec: '2', num: '4' }), 'G1').rg, 3, '>1/anno e >=4');
eq(M.ebcg(pt({ rec: '1', num: '2' }), 'G1').rg, 0, '<=1/anno e <4');
eq(M.ebcg(pt({ rec: '0', num: '8' }), 'G1').rg, 1, 'primario e >=4');
eq(M.ebcg(pt({ rec: '2', num: '1' }), 'G1').rg, 2, '>1/anno e <4');
const pg = (st, g) => M.ebcg(pt({ stage: st }), g).pg;
eq([pg('Ta','G1'), pg('Ta','G2'), pg('T1','G1'), pg('Ta','G3'), pg('T1','G2'), pg('T1','G3')], [0, 1, 1, 2, 2, 3], 'gruppi progressione EORTC-BCG');

// re-TURBT (EAU: incompleta, senza detrusore salvo Ta LG/G1 e CIS primario, T1)
eq(M.reTurbt({ cmp: '1', mus: '1', stage: 'T1' }), ['tumore T1'], 'T1 sempre');
eq(M.reTurbt({ cmp: '1', mus: '0', stage: 'Ta', lowTa: true }), [], 'Ta LG senza detrusore: no');
eq(M.reTurbt({ cmp: '1', mus: '0', stage: 'Ta', lowTa: false }), ['assenza di muscolo detrusore nel campione'], 'Ta HG senza detrusore');
eq(M.reTurbt({ cmp: '0', mus: '1', stage: 'Ta' }), ['resezione incompleta'], 'incompleta');
eq(M.reTurbt({ cmp: '1', mus: '1', stage: 'Ta' }), [], 'nessuna indicazione');

// Tabelle: 4 gruppi, crescenti per EORTC/CUETO, IC che contengono la stima
for (const T of [M.EO, M.CU]) for (const k of ['r1', 'r5', 'p1', 'p5']) {
  assert.strictEqual(T[k].length, 4); assert.ok(T[k].every((v, i) => i === 0 || v > T[k][i - 1]), k + ' crescente'); n++;
}
for (const k of ['r1', 'r5', 'p1', 'p5']) for (const [v, lo, hi] of M.EB[k]) { assert.ok(lo <= v && v <= hi, 'EB ' + k); n++; }
for (const s of ['2004', '1973']) for (const g of 'LIHV') for (const [v, lo, hi] of M.P[s][g]) { assert.ok(+lo <= +v && +v <= +hi, `P ${s} ${g}`); n++; }

console.log(`ok: ${n} controlli`);
