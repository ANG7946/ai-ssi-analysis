// Engine tests. `npm test` runs synthetic tests only (no research data in this repo).
// `npm run test:workbook -- path/to/Coding_table_1207.xlsx` also checks the baseline
// figures of Coding_table_1207 under the team decisions of 2026-12-08 (14 articles; Try16 excluded;
// Try07 and Try15 not applicable on some dimensions, so denominators are 12–14).
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const ctx = {}; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(here, '..', 'engine.js'), 'utf8'), ctx);
const E = ctx.Engine;
let fails = 0, n = 0;
const eq = (name, got, exp) => { n++; if (JSON.stringify(got) !== JSON.stringify(exp)) { fails++; console.log('FAIL', name, 'got', JSON.stringify(got), 'expected', JSON.stringify(exp)); } };
const close = (name, got, exp) => { n++; if (exp === null ? got !== null : Math.abs(got - exp) > 1e-9) { fails++; console.log('FAIL', name, got, exp); } };

// T06 / T07 pairwise logic
const t6 = { ids: ['a', 'b', 'c', 'd'], val: (id, c) => ({ A: { a: 1, b: 1, c: 0, d: null }, B: { a: 1, b: 0, c: 1, d: 1 } })[c][id] };
const p6 = E.pair(t6, 'A', 'B'); eq('T06 2x2', [p6.validN, p6.n11, p6.n10, p6.n01, p6.n00], [3, 1, 1, 1, 0]); close('T06 J', p6.jaccard, 1 / 3);
const p7 = E.pair({ ids: ['a', 'b'], val: () => 0 }, 'A', 'B'); eq('T07 undefined', [p7.count, p7.jaccard, p7.pBA, p7.pAB], [0, null, null, null]);

// Synthetic workbook: T01, T02, T03, T08
const core = E.CORE, head = ['Article ID', 'Authors'].concat(core);
const row = (id, au, vals) => [id, au].concat(core.map(c => (c in vals ? vals[c] : null)));
const sheets = {
  'Coding Matrix': [head,
    row('Try01', 'A et al. (2025)', { 'EC-E': 1, 'EC-D': ' ', 'A-GQ': '1', 'A-AG': 1, 'I-PI': 1, 'I-PF': 1, 'I-EP': 1, 'I-EC': 1, 'I-EM': 1 }),
    row('Try02 (note)', 'B (in press)', { 'EC-E': 'N/A', 'EC-D': '?', 'EC-C': 'NR', 'EC-S': 'foo', 'A-GP': 2, 'A-GR': '1(x)' }),
    row('Try03', 'C (2024)', {})],
  'Code Reference': [['Code ID', 'Framework section', 'Category', 'Label', 'Operational definition', 'Coding rule or note']].concat(core.map(c => [c, '', '', c + ' label', '', ''])),
  'Coding Details': [['Article ID', 'h', 'f', 'e', 'p']]
};
const P = E.parseWorkbook(sheets); eq('parse ok', P.ok, true);
const ds = E.buildDataset(P, { defaultExcluded: {} });
eq('T01 blank→0', ds.byId.Try01.codes['EC-D'].value, 0); eq('T01 text 1', ds.byId.Try01.codes['A-GQ'].value, 1);
eq('T02 statuses', ['EC-E', 'EC-D', 'EC-C', 'EC-S', 'A-GP', 'A-GR'].map(c => ds.byId.Try02.codes[c].status), ['not_applicable', 'unresolved', 'not_reported', 'invalid', 'invalid', 'invalid']);
eq('T02 note', ds.byId.Try02.note, 'note'); eq('year in press', ds.byId.Try02.landscape.year.value, 'In press');
eq('T03 not coded', ds.byId.Try03.completed, false);
const v = E.makeView(ds, { included: ['Try01', 'Try03'], provisional: false, drafts: false });
eq('T03 not selectable', v.ids, ['Try01']);
const sk = E.sankey(v, ['algorithm', 'primary', 'epistemic'], 'fractional');
eq('T08 fractional conserved', sk.conserved, true); sk.layerTotals.forEach((x, k) => close('T08 total ' + k, x, 1));
close('T08 middle node', sk.nodes.find(n => n.key === '1|I-PI').weight, 0.5);
const skf = E.sankey(v, ['algorithm', 'primary', 'epistemic'], 'full');
eq('T08 full conserved', skf.conserved, true); skf.layerTotals.forEach((x, k) => close('T08 full total ' + k, x, 6));
close('T08 full middle', skf.nodes.find(n => n.key === '1|I-PI').weight, 3);
eq('T05 duplicate ID rejected', E.parseWorkbook({ ...sheets, 'Coding Matrix': [head, row('Try01', '', {}), row('Try01', '', {})] }).ok, false);

// Optional: baseline figures of Coding_table_1207
const wi = process.argv.indexOf('--workbook');
if (wi > 0) {
  const file = process.argv[wi + 1];
  const XLSX = (await import('xlsx')).default;
  const wb = XLSX.read(fs.readFileSync(file));
  const sh = {}; wb.SheetNames.forEach(nm => (sh[nm] = XLSX.utils.sheet_to_json(wb.Sheets[nm], { header: 1, raw: true, defval: null })));
  const dec = JSON.parse(fs.readFileSync(path.join(here, '..', 'index.html'), 'utf8').match(/id="team-decisions">([\s\S]*?)<\/script>/)[1]);
  const D = E.buildDataset(E.parseWorkbook(sh), dec);
  const inc = D.articles.filter(a => a.completed && !dec.defaultExcluded[a.id]).map(a => a.id);
  const V = E.makeView(D, { included: inc, provisional: false, drafts: false });
  eq('N', inc.length, 14);
  eq('formal sample', inc.join(','), 'Try01,Try02,Try03,Try04,Try05,Try06,Try07,Try08,Try10,Try11,Try12,Try13,Try14,Try15');
  const F = { 'EC-E': [12, 13], 'EC-C': [11, 13], 'A-GQ': [6, 14], 'A-AG': [10, 14], 'A-AO': [3, 14], 'I-PI': [7, 12], 'I-PF': [4, 12], 'I-EC': [8, 12], 'I-EM': [4, 12], 'SSI-Aug': [5, 12], 'AI-K': [3, 12] };
  for (const c in F) { const f = E.freq(V, c); eq('freq ' + c, [f.frequency, f.validN], F[c]); }
  const cov = { phases: [13, 13], purpose: [6, 14], algorithm: [14, 14], primary: [12, 12], epistemic: [10, 12], ssi: [7, 12], literacy: [4, 12] };
  for (const k in cov) { const c = E.coverage(V, k); eq('coverage ' + k, [c.positive.length, c.validN], cov[k]); }
  const pf = E.pair(V, 'I-PF', 'SSI-Aug'); eq('I-PF×SSI-Aug 2x2', [pf.n11, pf.n10, pf.n01, pf.n00], [4, 0, 1, 7]);
  const net = E.network(V, 'primary', 'epistemic', 1, 'count'); eq('network edges', net.edges.length, 13); close('density', net.density, 0.65); eq('total weight', net.totalWeight, 25);
  [[2, 8], [3, 3], [4, 1]].forEach(([th, e]) => eq('edges ≥' + th, E.network(V, 'primary', 'epistemic', th, 'count').edges.length, e));
  const S = E.sankey(V, ['algorithm', 'primary', 'epistemic'], 'fractional'); eq('sankey conserved', S.conserved, true); eq('sankey links', S.links.length, 24);
  close('not-applicable node', S.nodes.find(x => x.key === '1|' + E.NAP).weight, 2);
  S.layerTotals.forEach((x, k) => close('layer total ' + k, x, 14));
  E.sankey(V, ['algorithm', 'primary', 'epistemic'], 'full').layerTotals.forEach((x, k) => close('full total ' + k, x, 29));
  const L = E.loo(V, 'I-PI', 'I-EC'); close('LOO base', L.base.jaccard, 4 / 11); close('LOO min', L.min.jaccard, 0.3); close('LOO max', L.max.jaccard, 0.4);
  const Z = E.makeView(D, { included: inc, provisional: false, drafts: false, naZero: true });
  eq('NA as 0: I-PI', [E.freq(Z, 'I-PI').frequency, E.freq(Z, 'I-PI').validN], [7, 14]); eq('NA as 0: EC-E validN', E.freq(Z, 'EC-E').validN, 14);
}
console.log(fails ? `${fails} of ${n} checks failed` : `All ${n} checks passed`);
process.exit(fails ? 1 : 0);
