{
'use strict';
const E = window.Engine;

/* ---------------- i18n ---------------- */
const T = {
  en: {
    overview: 'Overview', landscape: 'Research Landscape', coding: 'Coding Distribution', association: 'Association Analysis',
    network: 'Network Analysis', sankey: 'Sankey & Configurations', sensitivity: 'Sensitivity & Research Gaps', explorer: 'Data Explorer', discussion: 'Research Discussion',
    sample: 'Sample', import: 'Import .xlsx', export: 'Export', lang: '繁體中文',
    analysed: 'articles analysed', records: 'records in the workbook', excluded: 'excluded by default', coreCodes: 'core codes', zeroCodes: 'codes with no positive article',
    coverageTitle: 'Coverage of the seven coding dimensions', coverageNote: 'Articles with at least one positive code in each dimension. Others labels (A-GO, SSI-OT, *_Others) are not counted.',
    topCodes: 'Most frequent code in each dimension', scenario: 'Current scenario', baseline: 'Baseline', changed: 'Differs from baseline',
    provisional: 'Provisional zeros → 1', drafts: 'Show Others draft subcategories', removeT16: 'Exclude Try16 (companion report of Try04; team decision)', reset: 'Reset to baseline',
    close: 'Close', copy: 'Copy', copied: 'Copied', copyCsv: 'Copy CSV', copySvg: 'Copy SVG', showPng: 'Show PNG',
    count: 'Count', percent: 'Percent', hideZero: 'Hide zero codes', jaccard: 'Jaccard', pBA: 'P(col | row)', pAB: 'P(row | col)',
    preset: 'Matrix', custom: 'Custom', rows: 'Rows', cols: 'Columns', metric: 'Value', supportIds: 'Supporting articles', validN: 'valid N',
    minSupport: 'Minimum support', weight: 'Edge weight', showZeroNodes: 'Show zero-frequency nodes', edges: 'edges', density: 'density', totalWeight: 'total weight', allPositive: 'all positive links',
    layers: 'Layers', addLayer: 'Add layer', removeLayer: 'Remove last layer', fractional: 'Fractional (each article = 1)', full: 'Full configuration', conserved: 'Flow conservation check', passed: 'passed', failed: 'failed',
    configs: 'Configurations', filter: 'Filter', pairA: 'Code A', pairB: 'Code B', presets: 'Preset pairs', looTitle: 'Leave-one-out range of the Jaccard coefficient', removed: 'Removed', notCI: 'The range shows what single articles do to the value; it is not a confidence interval.',
    try16Title: 'With and without Try16', provTitle: 'Provisional zeros scenario', gapTitle: 'Research gaps', zeroList: 'Codes with no positive article',
    search: 'Search ID or text', dimension: 'Dimension', value: 'Value', any: 'Any', unknown: 'Unknown', raw: 'Raw', normalized: 'Normalized',
    matrixTab: 'Coding Matrix', refTab: 'Code Reference', detailsTab: 'Coding Details', validTab: 'Validation report',
    status: 'Status', included: 'Included', excludedS: 'Excluded', incomplete: 'Not coded', reason: 'Reason',
    noEvidence: 'No evidence note recorded', evidence: 'Coding Details evidence', metadata: 'Bibliographic and study landscape fields', codesT: 'Core codes', othersT: 'Others labels (not counted)',
    notes: 'Discussion notes', addNote: 'Add note', nickname: 'Your name', noteText: 'Note', relCodes: 'Related codes', remember: 'Keep notes in this browser', exportJson: 'Copy JSON', exportMd: 'Copy Markdown', importNotes: 'Import notes', clearNotes: 'Clear notes',
    hypothesis: 'Interpretive hypothesis', baselineData: 'Baseline dataset', currentData: 'Current scenario', limitations: 'Limitations', pending: 'Decisions still pending',
    empty: 'No articles selected. Open Sample to include articles.', apply: 'Apply', cancel: 'Cancel'
  },
  zh: {
    overview: '總覽', landscape: '研究概況', coding: '編碼分布', association: '關聯分析', network: '網絡分析', sankey: '桑基圖與組態', sensitivity: '敏感度與研究缺口', explorer: '資料檢視', discussion: '研究討論',
    sample: '樣本', import: '匯入 .xlsx', export: '匯出', lang: 'English',
    analysed: '篇納入分析', records: '筆工作表紀錄', excluded: '篇預設排除', coreCodes: '個核心代碼', zeroCodes: '個代碼無任何文獻',
    coverageTitle: '七個編碼構面的涵蓋情形', coverageNote: '各構面至少有一個正向代碼的文獻篇數。Others 標註（A-GO、SSI-OT、*_Others）不計入。',
    topCodes: '各構面出現最多的代碼', scenario: '目前情境', baseline: '基準', changed: '與基準不同',
    provisional: '暫編 0 改為 1', drafts: '顯示 Others 次類別草案', removeT16: '排除 Try16（Try04 的伴隨報告；團隊決定）', reset: '回到基準',
    close: '關閉', copy: '複製', copied: '已複製', copyCsv: '複製 CSV', copySvg: '複製 SVG', showPng: '顯示 PNG',
    count: '篇數', percent: '百分比', hideZero: '隱藏零代碼', jaccard: 'Jaccard', pBA: 'P(欄 | 列)', pAB: 'P(列 | 欄)',
    preset: '矩陣', custom: '自訂', rows: '列', cols: '欄', metric: '數值', supportIds: '支持文獻', validN: '有效 N',
    minSupport: '最低共現篇數', weight: '連結權重', showZeroNodes: '顯示零頻節點', edges: '條連結', density: '密度', totalWeight: '總權重', allPositive: '全部正向連結',
    layers: '層', addLayer: '新增一層', removeLayer: '移除最後一層', fractional: '分數計數（每篇 = 1）', full: '完整組態計數', conserved: '流量守恆檢查', passed: '通過', failed: '未通過',
    configs: '編碼組態', filter: '篩選', pairA: '代碼 A', pairB: '代碼 B', presets: '預設配對', looTitle: 'Jaccard 係數的逐篇排除範圍', removed: '排除', notCI: '範圍呈現單篇文獻對數值的影響，不是信賴區間。',
    try16Title: '納入與排除 Try16 的比較', provTitle: '暫編 0 情境', gapTitle: '研究缺口', zeroList: '無任何正向文獻的代碼',
    search: '搜尋 ID 或文字', dimension: '構面', value: '值', any: '全部', unknown: '未知', raw: '原始值', normalized: '正規化',
    matrixTab: '編碼矩陣', refTab: '編碼簿', detailsTab: '編碼細節', validTab: '資料驗證',
    status: '狀態', included: '納入', excludedS: '排除', incomplete: '未編碼', reason: '理由',
    noEvidence: '未記錄證據說明', evidence: 'Coding Details 證據', metadata: '書目與研究概況欄位', codesT: '核心代碼', othersT: 'Others 標註（不計入）',
    notes: '討論筆記', addNote: '新增筆記', nickname: '你的名字', noteText: '筆記', relCodes: '相關代碼', remember: '在此瀏覽器保留筆記', exportJson: '複製 JSON', exportMd: '複製 Markdown', importNotes: '匯入筆記', clearNotes: '清除筆記',
    hypothesis: '詮釋性假設', baselineData: '基準資料', currentData: '目前情境', limitations: '限制', pending: '尚待決定事項',
    empty: '目前沒有選取文獻。請開啟「樣本」納入文獻。', apply: '套用', cancel: '取消'
  }
};
const MODS = [['overview', '0'], ['landscape', '1'], ['coding', '2'], ['association', '3'], ['network', '4'], ['sankey', '5'], ['sensitivity', '6'], ['explorer', '7'], ['discussion', '8']];
let lang = 'en';
const t = k => (T[lang][k] !== undefined ? T[lang][k] : k);
const dimName = d => (lang === 'zh' ? d.zh : d.en);

/* ---------------- helpers ---------------- */
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat(Infinity)) if (k !== null && k !== undefined && k !== false) el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return el;
}
const SVGNS = 'http://www.w3.org/2000/svg';
function s(tag, attrs, text) { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text !== undefined) e.textContent = text; return e; }
const fmt = (x, d = 1) => (x === null || x === undefined || Number.isNaN(x) ? '—' : Number(x).toFixed(d));
const fmtW = x => (Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : x.toFixed(3));
const dimColor = id => `var(--c-${id})`;
function csvCell(v) { let x = v === null || v === undefined ? '' : String(v); if (/^[=+\-@\t\r]/.test(x)) x = "'" + x; return /[",\n\r]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }
const toCSV = rows => '﻿' + rows.map(r => r.map(csvCell).join(',')).join('\r\n');
async function copyText(txt, btn) {
  try { await navigator.clipboard.writeText(txt); if (btn) { const o = btn.textContent; btn.textContent = t('copied'); setTimeout(() => (btn.textContent = o), 1400); } }
  catch (e) { showText(btn ? btn.textContent : 'Copy', txt); }
}
function showText(title, txt) {
  const ta = h('textarea', { readonly: true, 'aria-label': title }); ta.value = txt;
  openDlg(h('div', null, h('h3', null, title), h('p', { class: 'note' }, lang === 'zh' ? '選取全部文字後複製。' : 'Select all and copy.'), ta,
    h('div', { class: 'ctrl' }, h('button', { class: 'btn', type: 'button', onclick: closeDlg }, t('close')))));
  ta.focus(); ta.select();
}
function openDlg(node) { const b = document.getElementById('dlgbox'); b.replaceChildren(node); document.getElementById('dlg').classList.add('on'); }
function closeDlg() { document.getElementById('dlg').classList.remove('on'); }
document.getElementById('dlg').addEventListener('click', e => { if (e.target.id === 'dlg') closeDlg(); });
function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
function storeDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

/* ---------------- state ---------------- */
let DATA = null, DS = null, BASE = null;
const ui = { assoc: { preset: 1, a: 'primary', b: 'epistemic', metric: 'count', hideZero: false, sel: null },
  net: { a: 'primary', b: 'epistemic', min: 1, w: 'count', zero: true, focus: null, sel: null },
  sk: { layers: ['algorithm', 'primary', 'epistemic'], mode: 'fractional', sel: null, filter: '' },
  sens: { a: 'I-PF', b: 'SSI-Aug' }, cod: { pct: false, hideZero: false, open: {} }, land: { raw: false, open: null },
  exp: { tab: 'matrix', q: '', dim: 'all', val: 'any', raw: false } };
let state = null;
let notes = [], remember = false;
const PRESETS = [['algorithm', 'primary'], ['primary', 'epistemic'], ['primary', 'ssi'], ['epistemic', 'ssi'], ['primary', 'literacy'], ['epistemic', 'literacy']];
const PAIRS = [['I-PF', 'SSI-Aug'], ['I-PC', 'I-EP'], ['I-PF', 'I-EV'], ['I-PI', 'I-EC'], ['I-PI', 'I-EM']];

function baselineState() {
  return { included: DS.articles.filter(a => a.completed && !DS.decisions.defaultExcluded[a.id]).map(a => a.id), provisional: false, drafts: false, naZero: false };
}
function view(st) { return E.makeView(DS, st || state); }
function isBaseline() { const b = baselineState(); return state.included.slice().sort().join() === b.included.slice().sort().join() && !state.provisional && !state.drafts && !state.naZero; }
function label(c) { if (DS.decisions.othersDrafts && DS.decisions.othersDrafts.codes[c]) return DS.decisions.othersDrafts.codes[c][lang === 'zh' ? 'zh' : 'en']; return DS.ref[c] ? DS.ref[c].label : c; }

function load(data) {
  const parsed = E.parseWorkbook(data.sheets);
  if (!parsed.ok) return parsed;
  DATA = data; DS = E.buildDataset(parsed, data.decisions);
  state = baselineState();
  return parsed;
}

/* ---------------- chrome ---------------- */
function renderChrome() {
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant-TW' : 'en';
  document.body.classList.toggle('zh', lang === 'zh');
  const cur = route();
  const rail = document.getElementById('rail');
  rail.replaceChildren(...MODS.map(([id, k]) => h('a', { href: '#' + id, 'aria-current': cur === id ? 'page' : null }, h('span', { class: 'k' }, k === '0' ? '' : k), t(id))));
  document.getElementById('btnSample').hidden = false; document.getElementById('btnExport').hidden = false;
  document.getElementById('btnSample').textContent = t('sample') + ' · N = ' + state.included.length;
  document.getElementById('btnImport').textContent = t('import');
  document.getElementById('btnExport').textContent = t('export');
  document.getElementById('btnLang').textContent = t('lang');
  document.getElementById('prelim').textContent = lang === 'zh' ? '初步分析：不對外公開' : 'Preliminary Analysis — Not for public dissemination';
  document.getElementById('dsbadge').textContent = DATA.filename + ' · ' + DATA.sha256.slice(0, 8);
  document.getElementById('dsbadge').title = 'SHA-256 ' + DATA.sha256;
  const nb = document.getElementById('nbadge');
  nb.textContent = 'N = ' + state.included.length + (isBaseline() ? '' : ' · ' + t('changed'));
  nb.className = isBaseline() ? 'badge' : 'badge warn';
}
function route() { const r = (location.hash || '#overview').slice(1); return MODS.some(m => m[0] === r) ? r : 'overview'; }
function render() {
  if (!DS) { landing(); return; }
  renderChrome();
  const main = document.getElementById('main');
  const r = route();
  const fn = { overview: pOverview, landscape: pLandscape, coding: pCoding, association: pAssociation, network: pNetwork, sankey: pSankey, sensitivity: pSensitivity, explorer: pExplorer, discussion: pDiscussion }[r];
  main.replaceChildren();
  if (!state.included.length && r !== 'explorer' && r !== 'discussion') { main.append(h('h1', null, t(r)), h('p', { class: 'panel' }, t('empty'))); return; }
  fn(main);
}
function scenarioLine() {
  if (isBaseline()) return h('p', { class: 'note' }, (lang === 'zh' ? '基準樣本：N = ' : 'Baseline sample: N = ') + state.included.length);
  const b = baselineState(), add = state.included.filter(x => !b.included.includes(x)), rm = b.included.filter(x => !state.included.includes(x));
  const bits = [];
  if (rm.length) bits.push((lang === 'zh' ? '移除 ' : 'removed ') + rm.join(', '));
  if (add.length) bits.push((lang === 'zh' ? '加入 ' : 'added ') + add.join(', '));
  if (state.provisional) bits.push(t('provisional'));
  if (state.drafts) bits.push(t('drafts'));
  if (state.naZero) bits.push(lang === 'zh' ? '不適用改為 0' : 'not applicable → 0');
  return h('p', { class: 'note' }, h('span', { class: 'status bad' }, t('changed')), ' N = ' + state.included.length + ' · ' + bits.join(' · '));
}
function validIdsFor(v, dims) {
  return v.ids.filter(id => dims.every(d => E.DIMS.find(x => x.id === d).codes.every(c => { const x = v.val(id, c); return x === 0 || x === 1; })));
}
function nLine(v, ids, what) {
  const out = v.ids.filter(id => !ids.includes(id));
  const zh = lang === 'zh';
  return h('p', { class: 'note' }, h('b', null, (zh ? (what || '本分析') + '有效 N = ' : (what || 'This analysis') + ': valid N = ') + ids.length),
    out.length ? (zh ? '（不適用而未計入：' : ' (left out as not applicable: ') + out.join(', ') + (zh ? '）' : ')') : '');
}
function idChips(ids) { return h('div', { class: 'chips' }, ids.length ? ids.map(id => h('button', { class: 'chip', type: 'button', onclick: () => openArticle(id) }, id)) : h('span', { class: 'mute small' }, '—')); }
function head(main, key, sub) { main.append(h('h1', null, t(key))); if (sub) main.append(h('p', { class: 'mute' }, sub)); main.append(scenarioLine()); }
function exportBar(getCsv, getSvg) {
  return h('div', { class: 'ctrl' },
    getCsv ? h('button', { class: 'btn sm', type: 'button', onclick: e => copyText(toCSV(getCsv()), e.target) }, t('copyCsv')) : null,
    getSvg ? h('button', { class: 'btn sm', type: 'button', onclick: e => copyText(svgString(getSvg()), e.target) }, t('copySvg')) : null,
    getSvg ? h('button', { class: 'btn sm', type: 'button', onclick: () => showPng(getSvg()) }, t('showPng')) : null);
}
function svgString(svg) {
  const c = svg.cloneNode(true); c.setAttribute('xmlns', SVGNS);
  const cs = getComputedStyle(document.body);
  const style = s('style', {}, `text{font-family:Source Sans 3,Noto Sans TC,sans-serif;font-size:13px;fill:${cs.color}}`);
  c.insertBefore(style, c.firstChild);
  const cap = s('text', { x: 8, y: +c.getAttribute('height') - 6, 'font-size': 11 }, `${DATA.filename} · ${DATA.sha256.slice(0, 8)} · N=${state.included.length}`);
  c.appendChild(cap);
  return new XMLSerializer().serializeToString(c).replace(/var\(--([a-z0-9-]+)\)/g, (m, n) => cs.getPropertyValue('--' + n).trim() || '#555');
}
function showPng(svg) {
  const str = svgString(svg); const img = new Image(); const w = +svg.getAttribute('width'), hh = +svg.getAttribute('height');
  img.onload = () => { const cv = document.createElement('canvas'); cv.width = w * 2; cv.height = hh * 2; const x = cv.getContext('2d'); x.fillStyle = getComputedStyle(document.body).backgroundColor; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(img, 0, 0, cv.width, cv.height);
    const out = h('img', { src: cv.toDataURL('image/png'), alt: 'Chart image', style: 'max-width:100%;border:1px solid var(--line)' });
    openDlg(h('div', null, h('h3', null, 'PNG'), h('p', { class: 'note' }, lang === 'zh' ? '在圖片上按右鍵（或長按）另存。' : 'Right-click (or long-press) the image to save it.'), out, h('div', { class: 'ctrl' }, h('button', { class: 'btn', type: 'button', onclick: closeDlg }, t('close'))))); };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(str);
}
function tipFor(box) {
  const tip = h('div', { class: 'tip', hidden: true }); box.append(tip);
  box.addEventListener('pointermove', e => {
    const tg = e.target.closest && e.target.closest('[data-tip]');
    if (!tg || !box.contains(tg)) { tip.hidden = true; return; }
    tip.textContent = tg.getAttribute('data-tip'); tip.hidden = false;
    const R = box.getBoundingClientRect(); let x = e.clientX - R.left + 12; const y = e.clientY - R.top + 14;
    if (x + tip.offsetWidth > R.width) x = Math.max(0, e.clientX - R.left - tip.offsetWidth - 12);
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  });
  box.addEventListener('pointerleave', () => (tip.hidden = true));
}
function barRows(rows, onClick) {
  // rows: [{label, sub, value, max, text, cls, color, key}]
  return h('div', { class: 'rows' }, rows.map(r => h('div', { class: 'r ' + (r.cls || ''), tabindex: 0, role: 'button', onclick: () => onClick && onClick(r), onkeydown: e => { if (e.key === 'Enter') onClick && onClick(r); } },
    h('div', { class: 'lab', title: r.label + (r.sub ? ' ' + r.sub : '') }, r.label, r.sub ? h('small', null, r.sub) : null),
    h('div', { class: 'trk' }, h('div', { class: 'fil', style: `width:${r.max ? (100 * r.value / r.max) : 0}%;background:${r.color || 'var(--lead)'}` })),
    h('div', { class: 'v' }, r.text), r.extra || null)));
}


/* ---------------- method notes ---------------- */
const REFS = {
  bip: 'Borgatti, S. P., & Everett, M. G. (1997). Network analysis of 2-mode data. Social Networks, 19(3), 243–269.',
  frac: 'Perianes-Rodriguez, A., Waltman, L., & van Eck, N. J. (2016). Constructing bibliometric networks: A comparison between full and fractional counting. Journal of Informetrics, 10(4), 1178–1195.',
  loo: 'Viechtbauer, W., & Cheung, M. W.-L. (2010). Outlier and influence diagnostics for meta-analysis. Research Synthesis Methods, 1(2), 112–125.',
  egm: 'Snilstveit, B., Vojtkova, M., Bhavsar, A., Stevenson, J., & Gaarder, M. (2016). Evidence & gap maps: A tool for promoting evidence informed policy and strategic research agendas. Journal of Clinical Epidemiology, 79, 120–129.',
  ena: 'Shaffer, D. W., Collier, W., & Ruis, A. R. (2016). A tutorial on epistemic network analysis. Journal of Learning Analytics, 3(3), 9–45.'
};
ui.methods = ui.methods || {};
function methodBox(key, sections, refs) {
  const zh = lang === 'zh';
  const d = h('details', { class: 'method', id: 'method-' + key, open: !!ui.methods[key] },
    h('summary', null, zh ? '方法說明：這是怎麼算的？' : 'Method: how is this calculated?'),
    sections.map(([title, body]) => h('div', { class: 'msec' }, h('h4', null, title), [].concat(body).map(b => (b instanceof Node ? b : h('p', null, b))))),
    refs && refs.length ? h('div', { class: 'msec' }, h('h4', null, zh ? '可引用文獻（引用前請核對原文）' : 'References you may cite (check the originals first)'), h('ul', { class: 'refs' }, refs.map(r => h('li', null, REFS[r])))) : null);
  d.addEventListener('toggle', () => { ui.methods[key] = d.open; });
  return d;
}
const fx = (...parts) => h('p', { class: 'fx' }, ...parts);
function mCoding() {
  const zh = lang === 'zh';
  return methodBox('coding', [
    [zh ? '算法' : 'Calculation', [fx(zh ? '百分比 = 編到該代碼的篇數 ÷ 有效分母' : 'Percent = articles coded 1 ÷ valid N'),
      zh ? '有效分母只計可判定為 0 或 1 的文獻；N/A、?、NR 不計入，所以各構面的分母可能不同（Try07、Try15 在部分構面為不適用）。覆蓋率是該構面「至少有一個代碼為 1」的篇數。' : 'Valid N counts only articles whose value is 0 or 1; N/A, ? and NR are left out, so dimensions can have different denominators (Try07 and Try15 are not applicable on some). Coverage is the number of articles with at least one code of the dimension coded 1.']],
    [zh ? '怎麼讀、不能怎麼讀' : 'How to read it', [zh ? '互動、認識論實踐與成效可多重編碼，同一構面的百分比加總可以超過 100%；AI 目的是單選，加總不會超過 100%（A-GO 不計時會小於 100%）。' : 'Interaction, epistemic and outcome codes can co-occur, so a dimension can sum past 100%; Purpose of AI is single best fit and stays at or below 100% (below when A-GO is not counted).',
      zh ? '代碼為 0 只代表本輪沒有正向編碼，不代表確認不存在；成效代碼記錄「有沒有測量」，不是效果方向。' : 'A zero means no positive code this round, not confirmed absence; outcome codes record whether something was measured, not the direction of an effect.']]
  ]);
}
function mAssociation(v) {
  const zh = lang === 'zh', sel = ui.assoc.sel && ui.assoc.sel[0] ? ui.assoc.sel : ['I-PF', 'SSI-Aug'];
  const p = E.pair(v, sel[0], sel[1]), A = sel[0], B = sel[1], un = p.n11 + p.n10 + p.n01;
  const smc = p.validN ? (p.n11 + p.n00) / p.validN : null;
  return methodBox('association', [
    [zh ? '2×2 列聯表' : 'The 2×2 table', [zh ? '任兩個代碼 A、B，數出四種文獻：兩者皆有（n₁₁）、只有 A（n₁₀）、只有 B（n₀₁）、兩者皆無（n₀₀）。任一代碼為未知的文獻不計入，所以每格各有自己的有效 N。' : 'For any two codes A and B, count four kinds of article: both (n₁₁), A only (n₁₀), B only (n₀₁), neither (n₀₀). Articles with an unknown value on either code are left out, so each cell has its own valid N.']],
    ['Jaccard', [fx('J = n₁₁ ÷ (n₁₁ + n₁₀ + n₀₁)'),
      zh ? '意思是：至少出現其中一個代碼的文獻中，兩者同時出現的比例。範圍 0–1，對稱，J(A,B) = J(B,A)。' : 'Among articles with at least one of the two codes, the share that has both. It runs from 0 to 1 and is symmetric: J(A,B) = J(B,A).',
      zh ? '不計 n₀₀，因為多數代碼在多數文獻中都是 0；把「兩者皆無」算成相似會高估關聯。' : 'n₀₀ is left out because most codes are 0 in most articles; counting shared absence as similarity would inflate every pair.']],
    [zh ? '條件比例' : 'Conditional proportions', [fx(`P(B | A) = n₁₁ ÷ (n₁₁ + n₁₀)`), fx(`P(A | B) = n₁₁ ÷ (n₁₁ + n₀₁)`),
      zh ? '分子相同、分母不同（分別是 A 與 B 的出現篇數），所以有方向性；只有兩代碼篇數相同時兩者才相等。Jaccard 一定不大於兩者中較小的一個。' : 'Same numerator, different denominators (the counts of A and of B), so the measure has a direction; the two are equal only when both codes are equally common. Jaccard never exceeds the smaller of the two.']],
    [(zh ? '目前資料：' : 'With the current data: ') + `${A} × ${B}`, [
      fx(`n₁₁ = ${p.n11}, n₁₀ = ${p.n10}, n₀₁ = ${p.n01}, n₀₀ = ${p.n00}  (${t('validN')} ${p.validN})`),
      fx(`J = ${p.n11} ÷ ${un} = ${fmt(p.jaccard, 3)} · P(${B} | ${A}) = ${p.n11} ÷ ${p.n11 + p.n10} = ${fmt(p.pBA, 3)} · P(${A} | ${B}) = ${p.n11} ÷ ${p.n11 + p.n01} = ${fmt(p.pAB, 3)}`),
      zh ? `若把兩者皆無也算成相同（簡單配對係數），會得到 (${p.n11} + ${p.n00}) ÷ ${p.validN} = ${fmt(smc, 3)}，看起來關聯更強，但其中 ${p.n00} 篇和這兩個代碼都無關。` : `Counting shared absence as agreement (simple matching) would give (${p.n11} + ${p.n00}) ÷ ${p.validN} = ${fmt(smc, 3)}, which looks stronger although ${p.n00} of those articles have neither code.`,
      h('p', { class: 'small mute' }, zh ? '點選矩陣中任一格，這裡的例子會換成那一格。' : 'Select any cell in the matrix to use it as the example here.')]],
    [zh ? '怎麼讀、不能怎麼讀' : 'How to read it', [zh ? '這是文獻層級的共現：兩個代碼出現在同一篇，不代表發生在同一活動或同一學生身上，也不是因果。只有 1–2 篇支持的格子以虛線標示；分母為 0 時標為未定義，不當作 0。' : 'This is article-level co-occurrence: two codes in one article need not occur in the same activity or student, and nothing here is causal. Cells backed by only 1–2 articles are dashed; a zero denominator is shown as undefined, not as 0.']]
  ]);
}
function mNetwork(net, N) {
  const zh = lang === 'zh';
  const nodes = Object.values(net.nodes).filter(n => n.frequency > 0).sort((a, b) => b.strength - a.strength);
  const top = nodes[0];
  return methodBox('network', [
    [zh ? '雙部網絡' : 'Two-mode (bipartite) network', [zh ? '節點分成兩組，各來自一個構面；連結只畫在兩組之間，同一構面內的代碼不相連。兩個代碼的共現篇數達到門檻，就畫一條邊；邊的權重可選共現篇數或 Jaccard。' : 'Nodes come in two sets, one per dimension, and edges only run between the sets. An edge is drawn when two codes co-occur in at least the chosen number of articles; its weight is the count or the Jaccard coefficient.']],
    [zh ? '指標' : 'Measures', [fx(zh ? '度數 = 連到另一構面的代碼數' : 'Degree = number of codes linked in the other dimension'), fx(zh ? '加權度數 = 該代碼所有連結權重的總和' : 'Strength = sum of the weights of its edges'), fx(zh ? '密度 = 實際邊數 ÷（左側代碼數 × 右側代碼數）' : 'Density = edges ÷ (left codes × right codes)')]],
    [zh ? '目前資料' : 'With the current data', [fx(`${zh ? '密度' : 'Density'} = ${net.edges.length} ÷ (${net.left.length} × ${net.right.length}) = ${fmt(net.density, 3)}  (${t('minSupport')} ${N.min})`),
      top ? (zh ? `加權度數最高的是 ${top.code}：連到 ${top.degree} 個代碼，權重總和 ${fmtW(top.strength)}。` : `${top.code} has the highest strength: linked to ${top.degree} codes with total weight ${fmtW(top.strength)}.`) : '—']],
    [zh ? '怎麼讀、不能怎麼讀' : 'How to read it', [zh ? '連結沒有方向，也不代表因果。篇數少時中心性很不穩定，所以這裡只報告度數與加權度數，不做中心性推論或社群偵測。這也不是 ENA：ENA 以對話段落（stanza）為窗口累積共現並做降維投影，回顧編碼一篇只有一列，沒有這種結構。' : 'Edges have no direction and imply no causation. With few articles, centrality is unstable, so only degree and strength are reported, with no centrality inference or community detection. This is not ENA, which accumulates co-occurrence within moving stanza windows and projects it; a review coding table has one row per article and no such structure.']]
  ], ['bip', 'ena']);
}
function mSankey(sk) {
  const zh = lang === 'zh';
  const ex = sk.contributions.find(c => c.paths > 1 && c.sets.some(x => x.length > 1)) || sk.contributions[0];
  const ln = ex ? ex.sets.map(x => x.length) : [];
  return methodBox('sankey', [
    [zh ? '分數計數（預設）' : 'Fractional counting (default)', [fx(zh ? '節點權重 = 1 ÷ 該文獻在這一層的代碼數' : 'Node weight = 1 ÷ number of the article’s codes in that layer'), fx(zh ? '連結權重 = 1 ÷（相鄰兩層代碼數相乘）' : 'Link weight = 1 ÷ (codes in one layer × codes in the next)'),
      zh ? '每篇文獻在每一層的總權重都是 1，所以每層寬度合計等於文獻篇數，編碼較多的文獻不會被放大。網站每次都檢查流入與流出是否守恆，未通過就不顯示圖形。' : 'Each article weighs 1 in every layer, so every layer sums to the number of articles and richly coded articles are not inflated. The site checks that inflow equals outflow and withholds the chart if it does not.']],
    [zh ? '目前資料的例子' : 'Example from the current data', ex ? [fx(`${ex.id}: ` + ex.sets.map((x, k) => `${dimName(E.DIMS.find(d => d.id === sk.layers[k]))} {${x.map(nodeLabel).join(', ')}}`).join(' → ')),
      zh ? `各層代碼數為 ${ln.join('、')}，所以節點權重分別是 ${ln.map(n => '1/' + n).join('、')}；完整組態計數會把它算成 ${ex.paths} 條路徑。` : `It has ${ln.join(', ')} codes per layer, so its node weights are ${ln.map(n => '1/' + n).join(', ')}; full-configuration counting would count it as ${ex.paths} paths.`] : '—'],
    [zh ? '完整組態計數' : 'Full-configuration counting', [zh ? '把每篇文獻各層代碼的所有組合都當成一條路徑，權重各為 1。編碼較多的文獻權重較大，總和不再是篇數；適合看組合，不適合比較篇數。' : 'Every combination of an article’s codes across layers is one path of weight 1. Richly coded articles weigh more and totals are no longer article counts; use it to see combinations, not to compare counts.']],
    [zh ? '怎麼讀、不能怎麼讀' : 'How to read it', [zh ? '層的順序只是視覺安排，不代表時間先後或因果。「無納入的正向代碼」是佔位類別，代表該層沒有正向編碼。' : 'Layer order is visual only, with no time sequence or causation. “No included positive code” is a placeholder for an article with nothing coded 1 in that layer.']]
  ], ['frac']);
}
function mLoo(L, S) {
  const zh = lang === 'zh';
  const groups = {};
  L.runs.forEach(r => { const k = r.jaccard === null ? 'undef' : r.jaccard.toFixed(3); (groups[k] = groups[k] || []).push(r.removed); });
  const un = L.base.n11 + L.base.n10 + L.base.n01;
  return methodBox('sensitivity', [
    [zh ? '逐篇排除（leave-one-out）' : 'Leave-one-out', [zh ? '輪流假設「少了這一篇」，用其餘文獻重算 Jaccard。N 篇文獻就重算 N 次，再看最小值、最大值，以及拿掉哪一篇時變動最大。' : 'Drop one article at a time and recompute Jaccard from the rest: N articles give N recalculations. Report the minimum, the maximum and which removal moves the value most.']],
    [(zh ? '目前資料：' : 'With the current data: ') + `${S.a} × ${S.b}`, [fx(`${zh ? '基準' : 'Baseline'} J = ${L.base.n11} ÷ ${un} = ${fmt(L.base.jaccard, 3)}`),
      h('ul', null, Object.keys(groups).sort().map(k => h('li', null, `J = ${k === 'undef' ? (zh ? '未定義' : 'undefined') : k}${zh ? '：拿掉 ' : ': removing '}${groups[k].length > 4 ? groups[k].slice(0, 4).join(', ') + (zh ? ` 等 ${groups[k].length} 篇` : ` and ${groups[k].length - 4} more`) : groups[k].join(', ')}`))),
      zh ? '拿掉兩個代碼都有的文獻會降低 J；拿掉只有其中一個代碼的文獻會提高 J；拿掉兩者都沒有的文獻，J 不變。' : 'Removing an article with both codes lowers J; removing one with only one of them raises J; removing one with neither leaves J unchanged.']],
    [zh ? '情境比較' : 'Scenario comparisons', [zh ? 'Try16：與 Try04 為同一樣本的伴隨報告，團隊決定只保留 Try04；這個比較呈現若把 Try16 也算進來，結果會怎麼變。暫編 0 改為 1：把 Coding Details 中標為「暫編 0」的 15 格改成 1 再重算，檢查尚未定案的編碼是否改變結論。' : 'Try16: a companion report of Try04 on the same sample; the team keeps only Try04, and this comparison shows how the results would change if Try16 were counted too. Provisional zeros → 1: recode the 15 cells marked as provisional zeros in Coding Details and recompute, to see whether undecided coding changes the picture.']],
    [zh ? '怎麼讀、不能怎麼讀' : 'How to read it', [zh ? '範圍窄代表結論不依賴特定一篇；範圍寬代表結果由少數文獻撐起，解讀要保守，並回頭確認那幾篇的編碼。這是影響力診斷，不是信賴區間：信賴區間依抽樣理論推估母群值，這裡只回答「這個數字是否被某一篇文獻撐起」。' : 'A narrow range means the result does not hinge on one article; a wide range means a few articles carry it, so read it cautiously and recheck their coding. This is an influence diagnostic, not a confidence interval: it asks whether one article holds the number up, not where a population value lies.']]
  ], ['loo']);
}
function mGaps() {
  const zh = lang === 'zh';
  return methodBox('gaps', [
    [zh ? '算法' : 'Calculation', [zh ? '列出沒有任何文獻編到的代碼，並用交叉矩陣（互動 × SSI 成效、互動 × AI 素養、認識論實踐 × SSI 成效）數出每個組合的篇數；0 的格子就是尚無文獻涵蓋的組合，概念上類似證據缺口圖。' : 'List the codes no article carries, and count articles for every combination in three cross matrices (interaction × SSI outcomes, interaction × AI literacy, epistemic practice × SSI outcomes); zero cells are combinations no article covers, as in an evidence gap map.']],
    [zh ? '怎麼讀、不能怎麼讀' : 'How to read it', [zh ? '缺口指「本組文獻沒有涵蓋」，不代表 AI 無效，也不代表其他研究沒有證據。SSI-OT 不計入時，部分成效可能被遮蔽。' : 'A gap means this set of articles does not cover the combination; it does not mean AI is ineffective or that no evidence exists elsewhere. Leaving SSI-OT out may hide some outcomes.']]
  ], ['egm']);
}

/* ---------------- 0 overview ---------------- */
function pOverview(main) {
  const v = view();
  head(main, 'overview', lang === 'zh' ? 'AI × SSI 系統性回顧的探索性分析，供研究團隊討論。每個數字都可以點開查看背後的文獻與證據。' : 'Exploratory analysis for the AI × SSI systematic review, built for team discussion. Every number opens onto the articles and evidence behind it.');
  const zero = E.CORE.filter(c => E.freq(v, c).frequency === 0);
  const nEx = DS.articles.length - state.included.length;
  main.append(h('div', { class: 'kpis' },
    h('div', { class: 'kpi' }, h('b', null, state.included.length), h('span', null, t('analysed') + (Object.keys(DS.decisions.notApplicable || {}).some(id => state.included.includes(id)) && !state.naZero ? (lang === 'zh' ? '（各構面 ' : ' (') + Math.min(...E.DIMS.map(d => E.coverage(v, d.id).validN)) + '–' + Math.max(...E.DIMS.map(d => E.coverage(v, d.id).validN)) + (lang === 'zh' ? ' 篇）' : ' per dimension)') : ''))),
    h('div', { class: 'kpi' }, h('b', null, DS.articles.length), h('span', null, t('records'))),
    h('div', { class: 'kpi' }, h('b', null, nEx), h('span', null, t('excluded'))),
    h('div', { class: 'kpi' }, h('b', null, E.CORE.length), h('span', null, t('coreCodes'))),
    h('div', { class: 'kpi' }, h('b', null, zero.length), h('span', null, t('zeroCodes')))));
  const g = h('div', { class: 'grid2' });
  const covRows = v.dims.map(d => { const c = E.coverage(v, d.id); return { label: dimName(d), value: c.positive.length, max: c.validN || 1, text: `${c.positive.length}/${c.validN}`, color: dimColor(d.id), key: d.id, cov: c }; });
  const p1 = h('section', { class: 'panel' }, h('h3', null, t('coverageTitle')), h('p', { class: 'note' }, t('coverageNote')),
    barRows(covRows, r => { location.hash = '#coding'; }));
  const tops = v.dims.map(d => { const fs = d.codes.filter(c => !v.isDraft(c)).map(c => E.freq(v, c)).sort((a, b) => b.frequency - a.frequency); return [d, fs[0]]; });
  const p2 = h('section', { class: 'panel' }, h('h3', null, t('topCodes')), h('div', { class: 'tw' }, h('table', null,
    h('thead', null, h('tr', null, h('th', null, t('dimension')), h('th', null, 'Code'), h('th', { class: 'n' }, 'n'))),
    h('tbody', null, tops.map(([d, f]) => h('tr', null, h('td', null, h('span', { class: 'cv', style: `background:${dimColor(d.id)}` }), dimName(d)), h('td', null, f.code + ' ', h('span', { class: 'mute' }, label(f.code))), h('td', { class: 'n' }, `${f.frequency}/${f.validN}`)))))));
  g.append(p1, p2); main.append(g);
  main.append(h('h2', null, lang === 'zh' ? '排除的紀錄' : 'Excluded records'),
    h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'ID'), h('th', null, t('reason')))),
      h('tbody', null, DS.articles.filter(a => !state.included.includes(a.id)).map(a => h('tr', null, h('td', null, h('button', { class: 'chip', type: 'button', onclick: () => openArticle(a.id) }, a.id)), h('td', null, exReason(a))))))));
  main.append(h('h2', null, lang === 'zh' ? '六類分析' : 'Six analyses'), h('div', { class: 'grid' }, MODS.slice(1, 7).map(([id, k]) => h('a', { class: 'panel', href: '#' + id, style: 'text-decoration:none;color:inherit' }, h('h3', null, k + ' ' + t(id)), h('p', { class: 'note' }, modBlurb(id))))));
}
function exReason(a) { const d = DS.decisions.defaultExcluded[a.id]; if (!a.completed) return t('incomplete') + (d ? ' · ' + d[lang === 'zh' ? 'zh' : 'en'] : ''); if (d) return d[lang === 'zh' ? 'zh' : 'en']; return lang === 'zh' ? '使用者在樣本中取消勾選' : 'Unselected in Sample'; }
function modBlurb(id) {
  const zh = { landscape: '出版年份、國家、教育階段、場域、研究設計與 AI 工具。', coding: '七個構面的次數、百分比、覆蓋率與零代碼。', association: '六組跨構面共現矩陣，可切換 Jaccard 與條件比例。', network: '雙部加權網絡，可選構面、門檻與權重。', sankey: '分數計數桑基圖與編碼組態。', sensitivity: '逐篇排除、移除 Try16、暫編 0 與研究缺口。' };
  const en = { landscape: 'Year, country, level, setting, design and AI tools.', coding: 'Frequencies, percentages, coverage and zero codes across seven dimensions.', association: 'Six cross-dimension co-occurrence matrices with Jaccard and conditional rates.', network: 'Bipartite weighted network with adjustable dimensions, threshold and weight.', sankey: 'Fractional Sankey flows and coding configurations.', sensitivity: 'Leave-one-out, removing Try16, provisional zeros and research gaps.' };
  return (lang === 'zh' ? zh : en)[id];
}

/* ---------------- 1 landscape ---------------- */
const LVARS = [['year', 'Publication year', '出版年份'], ['type', 'Publication type', '出版類型'], ['field', 'Outlet field (multi-label)', '期刊領域（可複選）'], ['country', 'Country / region', '國家／地區'], ['collab', 'International collaboration', '跨國合作'], ['level', 'Educational level', '教育階段'], ['setting', 'Learning setting', '學習場域'], ['design', 'Research design', '研究設計']];
function pLandscape(main) {
  head(main, 'landscape', lang === 'zh' ? '各類別顯示篇數、有效分母與缺漏；點選長條可查看文獻。分類為暫定的描述性歸類。' : 'Counts, valid denominators and missing values per category; select a bar to see the articles. Categories are provisional descriptive groupings.');
  main.append(h('div', { class: 'ctrl' }, h('div', { class: 'seg', role: 'group' },
    h('button', { type: 'button', 'aria-pressed': String(!ui.land.raw), onclick: () => { ui.land.raw = false; render(); } }, t('normalized')),
    h('button', { type: 'button', 'aria-pressed': String(ui.land.raw), onclick: () => { ui.land.raw = true; render(); } }, t('raw')))));
  const g = h('div', { class: 'grid' });
  LVARS.forEach(([k, en, zh]) => {
    const L = E.landscapeCounts(DS, state.included, k);
    const max = Math.max(1, ...L.rows.map(r => r.n));
    const rows = L.rows.map(r => ({ label: ui.land.raw && k !== 'year' ? r.category + (r.raw.length ? ' ← ' + r.raw.join(' / ') : '') : r.category, value: r.n, max, text: String(r.n), key: k + '|' + r.category, ids: r.ids, cls: r.n === 0 ? 'zero' : '' }));
    if (L.missing.length) rows.push({ label: lang === 'zh' ? '缺漏' : 'Missing', value: L.missing.length, max, text: String(L.missing.length), key: k + '|missing', ids: L.missing, color: 'var(--grey)' });
    rows.forEach(r => { if (ui.land.open === r.key) { r.cls = (r.cls || '') + ' open'; r.extra = h('div', { class: 'exp' }, idChips(r.ids)); } });
    const notes = [];
    if (k === 'year') { const ov = state.included.filter(id => DS.byId[id].landscape.year.note); if (ov.length) notes.push((lang === 'zh' ? '年份由團隊確認：' : 'Year confirmed by the team: ') + ov.join(', ')); }
    if (k === 'design') notes.push(lang === 'zh' ? '研究設計與資料取向混合，非互斥的理論分類。' : 'Design and data approach are mixed here; not a mutually exclusive typology.');
    g.append(h('section', { class: 'panel', id: 'land-' + k }, h('h3', null, lang === 'zh' ? zh : en), h('p', { class: 'note' }, `${t('validN')} ${L.validN} / ${state.included.length}` + (L.missing.length ? ` · ${lang === 'zh' ? '缺漏' : 'missing'} ${L.missing.length}` : '')),
      barRows(rows, r => { ui.land.open = ui.land.open === r.key ? null : r.key; render(); }), notes.map(n => h('p', { class: 'note' }, n))));
  });
  main.append(g);
  main.append(h('h2', null, lang === 'zh' ? 'AI 工具、模型、介入時間與樣本（原始文字）' : 'AI tool, model, duration and sample (raw text)'),
    h('p', { class: 'note' }, lang === 'zh' ? '這些欄位以原文呈現，不合併不同工具，也不加總不同單位的樣本。' : 'Shown as recorded; tools are not merged and samples with different units are not summed.'));
  const rows = state.included.map(id => { const L = DS.byId[id].landscape; return [id, L['SL-AI'].value, L['SL-AV'].value, L['SL-DUR'].value, L['SL-N'].value]; });
  main.append(exportBar(() => [['Article ID', 'AI tool (SL-AI)', 'Model (SL-AV)', 'Duration (SL-DUR)', 'Sample (SL-N)']].concat(rows)),
    h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, ['ID', 'AI tool', 'Model / version', 'Duration', 'Sample'].map(x => h('th', null, x)))),
      h('tbody', null, rows.map(r => h('tr', null, h('td', null, h('button', { class: 'chip', type: 'button', onclick: () => openArticle(r[0]) }, r[0])), r.slice(1).map(x => h('td', null, x === null ? '—' : x))))))));
}

/* ---------------- 2 coding ---------------- */
function pCoding(main) {
  const v = view();
  head(main, 'coding', lang === 'zh' ? '百分比 = 正向篇數 ÷ 有效分母。多重編碼的百分比可加總超過 100%。零代碼只代表本輪沒有正向編碼。' : 'Percent = positive articles ÷ valid N. Multi-coded dimensions can sum past 100%. A zero only means no positive code in this round.');
  main.append(mCoding());
  main.append(h('div', { class: 'ctrl' },
    h('div', { class: 'seg', role: 'group' }, h('button', { type: 'button', 'aria-pressed': String(!ui.cod.pct), onclick: () => { ui.cod.pct = false; render(); } }, t('count')), h('button', { type: 'button', 'aria-pressed': String(ui.cod.pct), onclick: () => { ui.cod.pct = true; render(); } }, t('percent'))),
    h('label', null, h('input', { type: 'checkbox', id: 'codHide', checked: ui.cod.hideZero, onchange: e => { ui.cod.hideZero = e.target.checked; render(); } }), t('hideZero')),
    h('label', null, h('input', { type: 'checkbox', id: 'codDraft', checked: state.drafts, onchange: e => { state.drafts = e.target.checked; render(); } }), t('drafts'))));
  const all = [];
  const g = h('div', { class: 'grid' });
  v.dims.forEach(d => {
    const cov = E.coverage(v, d.id);
    const fs = d.codes.map(c => E.freq(v, c));
    fs.forEach(f => all.push([dimName(d), f.code, label(f.code), f.frequency, f.validN, fmt(f.percent), f.ids.join(' ')]));
    const rows = fs.filter(f => !(ui.cod.hideZero && f.frequency === 0)).map(f => {
      const r = { label: f.code, sub: label(f.code), value: ui.cod.pct ? (f.percent || 0) : f.frequency, max: ui.cod.pct ? 100 : Math.max(1, f.validN), text: ui.cod.pct ? fmt(f.percent) + '%' : `${f.frequency}/${f.validN}`, color: dimColor(d.id), key: f.code, cls: (f.frequency === 0 && !v.isDraft(f.code) ? 'zero ' : '') + (v.isDraft(f.code) ? 'draft' : '') };
      if (ui.cod.open[f.code]) { const ref = DS.ref[f.code]; r.cls += ' open'; r.extra = h('div', { class: 'exp' }, ref ? h('div', null, ref.definition) : h('div', null, lang === 'zh' ? '依 Others 文字歸納的草案，未經兩位編碼者確認。' : 'Draft grouping of Others text; not yet confirmed by both coders.'), ref && ref.rule ? h('div', { class: 'small' }, ref.rule) : null, h('div', { class: 'small' }, t('supportIds') + ':'), idChips(f.ids)); }
      return r;
    });
    g.append(h('section', { class: 'panel', id: 'dim-' + d.id }, h('h3', null, h('span', { class: 'cv', style: `background:${dimColor(d.id)}` }), dimName(d)),
      h('p', { class: 'note' }, (lang === 'zh' ? '覆蓋率 ' : 'Coverage ') + `${cov.positive.length}/${cov.validN} (${fmt(cov.percent)}%)` + (cov.unknown.length ? (lang === 'zh' ? ' · 不適用：' : ' · not applicable: ') + cov.unknown.join(', ') : '') + (d.id === 'purpose' ? (lang === 'zh' ? ' · 單選（best fit）；A-GO 不計' : ' · single best fit; A-GO not counted') : '') + (d.id === 'ssi' ? (lang === 'zh' ? ' · SSI-OT 不計' : ' · SSI-OT not counted') : '')),
      barRows(rows, r => { ui.cod.open[r.key] = !ui.cod.open[r.key]; render(); })));
  });
  main.append(exportBar(() => [['Dimension', 'Code', 'Label', 'Frequency', 'Valid N', 'Percent', 'Supporting IDs']].concat(all)), g);
}

/* ---------------- 3 association ---------------- */
function dimSelect(id, val, onch, exclude) {
  return h('select', { id, onchange: e => onch(e.target.value) }, E.DIMS.filter(d => d.id !== exclude).map(d => h('option', { value: d.id, selected: d.id === val }, dimName(d))));
}
function heatColor(x, max, metric) { if (x === null) return null; const p = metric === 'count' ? (max ? x / max : 0) : x; return p <= 0 ? 'var(--bg)' : `color-mix(in srgb, var(--lead) ${Math.round(12 + 80 * p)}%, var(--bg))`; }
function pAssociation(main) {
  const v = view(), A = ui.assoc;
  head(main, 'association', lang === 'zh' ? '文章層級的共現；不代表同一活動、階段或學生實際同時發生，也不是因果。虛線框為僅 1–2 篇支持的低支持格。' : 'Article-level co-occurrence: it does not show that codes happened in the same activity or student, and it is not causal. Dashed cells have low support (1–2 articles).');
  main.append(mAssociation(v));
  main.append(h('div', { class: 'ctrl' },
    h('label', null, t('preset'), h('select', { id: 'asPreset', onchange: e => { const i = +e.target.value; A.preset = i; if (i >= 0) { A.a = PRESETS[i][0]; A.b = PRESETS[i][1]; } A.sel = null; render(); } },
      PRESETS.map((p, i) => h('option', { value: i, selected: A.preset === i }, dimName(E.DIMS.find(d => d.id === p[0])) + ' × ' + dimName(E.DIMS.find(d => d.id === p[1])))), h('option', { value: -1, selected: A.preset === -1 }, t('custom')))),
    A.preset === -1 ? h('label', null, t('rows'), dimSelect('asA', A.a, x => { A.a = x; A.sel = null; render(); }, A.b)) : null,
    A.preset === -1 ? h('label', null, t('cols'), dimSelect('asB', A.b, x => { A.b = x; A.sel = null; render(); }, A.a)) : null,
    h('div', { class: 'seg', role: 'group', 'aria-label': t('metric') }, [['count', t('count')], ['jaccard', t('jaccard')], ['pBA', t('pBA')], ['pAB', t('pAB')]].map(([k, l]) => h('button', { type: 'button', 'aria-pressed': String(A.metric === k), onclick: () => { A.metric = k; render(); } }, l))),
    h('label', null, h('input', { type: 'checkbox', id: 'asHide', checked: A.hideZero, onchange: e => { A.hideZero = e.target.checked; render(); } }), t('hideZero'))));
  const mIds = validIdsFor(v, [A.a, A.b]);
  main.append(nLine(v, mIds, lang === 'zh' ? '本矩陣' : 'This matrix'));
  const M = E.matrix(v, A.a, A.b, mIds);
  let ri = M.rows.map((_, i) => i), ci = M.cols.map((_, j) => j);
  if (A.hideZero) { ri = ri.filter(i => E.freq(v, M.rows[i], mIds).frequency > 0); ci = ci.filter(j => E.freq(v, M.cols[j], mIds).frequency > 0); }
  const max = Math.max(1, ...M.cells.flat().map(c => c.count));
  const valOf = c => (A.metric === 'count' ? c.count : c[A.metric]);
  const wrap = h('div', { class: 'grid2' });
  const grid = h('div', { class: 'heat', role: 'table', style: `grid-template-columns:minmax(70px,auto) repeat(${ci.length},minmax(44px,1fr))` });
  grid.append(h('div', { class: 'h' }));
  ci.forEach(j => grid.append(h('div', { class: 'h', title: label(M.cols[j]) }, M.cols[j], h('br'), h('span', null, E.freq(v, M.cols[j], mIds).frequency))));
  ri.forEach(i => {
    grid.append(h('div', { class: 'rl', title: label(M.rows[i]) }, M.rows[i] + ' (' + E.freq(v, M.rows[i], mIds).frequency + ')'));
    ci.forEach(j => {
      const c = M.cells[i][j], x = valOf(c);
      const bg = heatColor(x, max, A.metric);
      const dark = x !== null && (A.metric === 'count' ? x / max : x) > 0.55;
      const cls = 'c' + (x === null ? ' undef' : '') + (c.count > 0 && c.count <= 2 ? ' low' : '') + (A.sel && A.sel[0] === M.rows[i] && A.sel[1] === M.cols[j] ? ' sel' : '');
      grid.append(h('div', { class: cls, role: 'button', tabindex: 0, style: bg ? `background:${bg};color:${dark ? 'var(--bg)' : 'var(--ink)'}` : '', title: `${M.rows[i]} × ${M.cols[j]}: n=${c.count}, J=${fmt(c.jaccard, 3)}`,
        onclick: () => { A.sel = [M.rows[i], M.cols[j]]; render(); }, onkeydown: e => { if (e.key === 'Enter') { A.sel = [M.rows[i], M.cols[j]]; render(); } } }, x === null ? '—' : (A.metric === 'count' ? x : x.toFixed(2))));
    });
  });
  const left = h('section', { class: 'panel' }, h('div', { style: 'overflow-x:auto' }, grid),
    h('p', { class: 'note' }, A.metric === 'count' ? (lang === 'zh' ? `色階 0–${max} 篇` : `Colour scale 0–${max} articles`) : (lang === 'zh' ? '色階 0–1；斜線格為未定義（分母為 0）' : 'Colour scale 0–1; hatched cells are undefined (zero denominator)')),
    exportBar(() => { const out = [['Row', 'Col', 'n11', 'n10', 'n01', 'n00', 'Valid N', 'Jaccard', 'P(col|row)', 'P(row|col)', 'Supporting IDs']]; M.rows.forEach((r, i) => M.cols.forEach((c, j) => { const x = M.cells[i][j]; out.push([r, c, x.n11, x.n10, x.n01, x.n00, x.validN, x.jaccard === null ? '' : x.jaccard.toFixed(6), x.pBA === null ? '' : x.pBA.toFixed(6), x.pAB === null ? '' : x.pAB.toFixed(6), x.ids.join(' ')]); })); return out; }));
  wrap.append(left, cellDetail(v));
  main.append(wrap);
}
function cellDetail(v) {
  const sel = ui.assoc.sel;
  if (!sel) return h('section', { class: 'panel' }, h('h3', null, lang === 'zh' ? '儲存格細節' : 'Cell detail'), h('p', { class: 'note' }, lang === 'zh' ? '點選任一格，查看 2×2 表、Jaccard、條件比例與支持文獻。' : 'Select any cell to see its 2×2 table, Jaccard, conditional rates and supporting articles.'));
  const p = E.pair(v, sel[0], sel[1]);
  return h('section', { class: 'panel' }, h('h3', null, `${sel[0]} × ${sel[1]}`), h('p', { class: 'note' }, label(sel[0]) + ' × ' + label(sel[1])),
    h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, h('th'), h('th', { class: 'n' }, sel[1] + ' = 1'), h('th', { class: 'n' }, sel[1] + ' = 0'))),
      h('tbody', null, h('tr', null, h('td', null, sel[0] + ' = 1'), h('td', { class: 'n' }, p.n11), h('td', { class: 'n' }, p.n10)), h('tr', null, h('td', null, sel[0] + ' = 0'), h('td', { class: 'n' }, p.n01), h('td', { class: 'n' }, p.n00))))),
    h('p', null, `${t('validN')} ${p.validN} · Jaccard ${fmt(p.jaccard, 3)} · P(${sel[1]}|${sel[0]}) ${fmt(p.pBA, 3)} · P(${sel[0]}|${sel[1]}) ${fmt(p.pAB, 3)}`),
    p.count > 0 && p.count <= 2 ? h('p', { class: 'note' }, lang === 'zh' ? '低支持：僅 1–2 篇文獻。' : 'Low support: only 1–2 articles.') : null,
    h('div', { class: 'small' }, t('supportIds') + ':'), idChips(p.ids),
    p.excluded.length ? h('p', { class: 'note' }, (lang === 'zh' ? '因未知值排除：' : 'Excluded for unknown values: ') + p.excluded.join(', ')) : null);
}

/* ---------------- 4 network ---------------- */
function pNetwork(main) {
  const v = view(), N = ui.net;
  head(main, 'network', lang === 'zh' ? '雙部共現網絡：只連接兩個不同構面的代碼。這不是正式的 ENA，連結無方向、無因果；不做社群偵測或中心性推論。' : 'Bipartite co-occurrence network: edges only join codes from two different dimensions. This is not a formal ENA; edges are undirected and not causal, with no community detection or centrality inference.');
  const nIds = validIdsFor(v, [N.a, N.b]);
  const net0 = E.network(v, N.a, N.b, 1, N.w, nIds);
  if (N.min > Math.max(1, net0.maxCount)) N.min = Math.max(1, net0.maxCount);
  const net = E.network(v, N.a, N.b, N.min, N.w, nIds);
  main.append(h('div', { class: 'ctrl' },
    h('label', null, lang === 'zh' ? '左' : 'Left', dimSelect('nA', N.a, x => { N.a = x; N.focus = null; N.sel = null; render(); }, N.b)),
    h('label', null, lang === 'zh' ? '右' : 'Right', dimSelect('nB', N.b, x => { N.b = x; N.focus = null; N.sel = null; render(); }, N.a)),
    h('label', null, t('minSupport'), h('input', { type: 'range', id: 'nMin', min: 1, max: Math.max(1, net0.maxCount), value: N.min, oninput: e => { N.min = +e.target.value; render(); } }), h('b', { class: 'num' }, N.min)),
    h('div', { class: 'seg', role: 'group', 'aria-label': t('weight') }, [['count', t('count')], ['jaccard', 'Jaccard']].map(([k, l]) => h('button', { type: 'button', 'aria-pressed': String(N.w === k), onclick: () => { N.w = k; render(); } }, l))),
    h('label', null, h('input', { type: 'checkbox', id: 'nZero', checked: N.zero, onchange: e => { N.zero = e.target.checked; render(); } }), t('showZeroNodes')),
    N.focus ? h('button', { class: 'btn sm', type: 'button', onclick: () => { N.focus = null; render(); } }, (lang === 'zh' ? '清除焦點 ' : 'Clear focus ') + N.focus) : null));
  main.append(nLine(v, nIds, lang === 'zh' ? '本網絡' : 'This network'));
  main.append(h('p', null, h('b', { class: 'num' }, net.edges.length), ' ' + t('edges') + ' · ' + t('density') + ' ', h('b', { class: 'num' }, fmt(net.density, 3)), ` (${net.left.length}×${net.right.length})` + ' · ' + t('totalWeight') + ' ', h('b', { class: 'num' }, fmtW(net.totalWeight)), ' · ' + t('allPositive') + ' ', h('b', { class: 'num' }, net.allPositive)));
  main.append(mNetwork(net, N));
  if (!net.edges.length) main.append(h('p', { class: 'panel' }, lang === 'zh' ? '在此門檻下沒有連結。' : 'No edges at this threshold.'));
  const box = h('div', { class: 'fig panel', style: 'padding:8px' });
  const L = net.left.filter(c => N.zero || net.nodes[c].frequency > 0), R = net.right.filter(c => N.zero || net.nodes[c].frequency > 0);
  const W = Math.max(520, Math.min(980, (document.getElementById('main').clientWidth || 900) - 40)), rowH = 46, H = Math.max(L.length, R.length) * rowH + 60;
  const svg = s('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Bipartite network ' + N.a + ' × ' + N.b });
  const xL = Math.min(240, W * 0.3), xR = W - xL;
  const pos = {}; L.forEach((c, i) => (pos[c] = [xL, 40 + (i + 0.5) * (H - 60) / L.length])); R.forEach((c, i) => (pos[c] = [xR, 40 + (i + 0.5) * (H - 60) / R.length]));
  svg.append(s('text', { x: xL, y: 18, 'text-anchor': 'middle', fill: dimColor(N.a) }, dimName(E.DIMS.find(d => d.id === N.a))), s('text', { x: xR, y: 18, 'text-anchor': 'middle' }, dimName(E.DIMS.find(d => d.id === N.b))));
  const maxW = Math.max(1e-9, ...net.edges.map(e => e.weight));
  net.edges.forEach(e => {
    if (!pos[e.a] || !pos[e.b]) return;
    const [x1, y1] = pos[e.a], [x2, y2] = pos[e.b], mx = (x1 + x2) / 2;
    const dim = N.focus && N.focus !== e.a && N.focus !== e.b;
    const p = s('path', { d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`, fill: 'none', stroke: 'var(--lead)', 'stroke-width': 1.5 + 7 * e.weight / maxW, 'stroke-opacity': dim ? 0.06 : (0.25 + 0.55 * e.weight / maxW), 'stroke-dasharray': e.count <= 2 ? '5 4' : '', 'data-tip': `${e.a} — ${e.b}\nn = ${e.count}, Jaccard ${fmt(e.jaccard, 3)}\n${e.ids.join(', ')}`, style: 'cursor:pointer', tabindex: 0 });
    p.addEventListener('click', () => { N.sel = e; render(); });
    svg.append(p);
  });
  const maxF = Math.max(1, ...Object.values(net.nodes).map(n => n.frequency));
  L.concat(R).forEach(c => {
    const n = net.nodes[c], [x, y] = pos[c], r = n.frequency ? 6 + 12 * Math.sqrt(n.frequency / maxF) : 4;
    const dim = N.focus && N.focus !== c && !net.edges.some(e => (e.a === N.focus && e.b === c) || (e.b === N.focus && e.a === c));
    const g = s('g', { style: 'cursor:pointer', tabindex: 0, 'data-tip': `${c} ${label(c)}\nn = ${n.frequency}; degree ${n.degree}; strength ${fmtW(n.strength)}`, opacity: dim ? 0.25 : 1 });
    g.append(s('circle', { cx: x, cy: y, r, fill: n.frequency ? dimColor(n.side ? N.b : N.a) : 'var(--bg)', stroke: n.frequency ? 'var(--bg)' : 'var(--grey)', 'stroke-width': 2 }));
    g.append(s('text', { x: n.side ? x + r + 8 : x - r - 8, y: y + 4, 'text-anchor': n.side ? 'start' : 'end' }, `${c} (${n.frequency})`));
    g.addEventListener('click', () => { N.focus = N.focus === c ? null : c; render(); });
    g.addEventListener('keydown', ev => { if (ev.key === 'Enter') { N.focus = N.focus === c ? null : c; render(); } });
    svg.append(g);
  });
  box.append(h('div', { style: 'overflow-x:auto' }, svg)); tipFor(box);
  main.append(box, h('p', { class: 'note' }, lang === 'zh' ? '節點面積與篇數成正比（最小半徑 6），虛線為僅 1–2 篇支持的連結。點選節點可聚焦。' : 'Node area is proportional to frequency (minimum radius 6); dashed edges have only 1–2 supporting articles. Select a node to focus it.'),
    exportBar(() => [['Source', 'Target', 'Count', 'Jaccard', 'Weight', 'Supporting IDs']].concat(net.edges.map(e => [e.a, e.b, e.count, e.jaccard === null ? '' : e.jaccard.toFixed(6), e.weight, e.ids.join(' ')])), () => svg));
  if (N.sel) main.append(h('section', { class: 'panel' }, h('h3', null, `${N.sel.a} — ${N.sel.b}`), h('p', null, `n = ${N.sel.count} · Jaccard ${fmt(N.sel.jaccard, 3)}`), idChips(N.sel.ids)));
  const g2 = h('div', { class: 'grid' });
  g2.append(h('section', null, h('h2', null, lang === 'zh' ? '節點指標' : 'Node metrics'), h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Code'), h('th', { class: 'n' }, 'n'), h('th', { class: 'n' }, lang === 'zh' ? '度數' : 'Degree'), h('th', { class: 'n' }, lang === 'zh' ? '加權度數' : 'Strength'))),
    h('tbody', null, L.concat(R).map(c => { const n = net.nodes[c]; return h('tr', null, h('td', null, c), h('td', { class: 'n' }, n.frequency), h('td', { class: 'n' }, n.degree), h('td', { class: 'n' }, fmtW(n.strength))); }))))));
  g2.append(h('section', null, h('h2', null, lang === 'zh' ? '連結' : 'Edges'), h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Edge'), h('th', { class: 'n' }, 'n'), h('th', { class: 'n' }, 'J'), h('th', null, 'IDs'))),
    h('tbody', null, net.edges.slice().sort((a, b) => b.count - a.count).map(e => h('tr', null, h('td', null, `${e.a} — ${e.b}`), h('td', { class: 'n' }, e.count), h('td', { class: 'n' }, fmt(e.jaccard, 3)), h('td', { class: 'small' }, e.ids.join(', ')))))))));
  main.append(g2);
}

/* ---------------- 5 sankey ---------------- */
const PH = { [E.NONE]: ['No included positive code', '無納入的正向代碼'], [E.UNK]: ['Unknown / incomplete', '未知／不完整'], [E.NAP]: ['Not applicable', '不適用'] };
const nodeLabel = c => (PH[c] ? PH[c][lang === 'zh' ? 1 : 0] : c);
function pSankey(main) {
  const v = view(), S = ui.sk;
  head(main, 'sankey', lang === 'zh' ? '層的順序只是視覺安排，不代表時序或因果。分數計數下每篇文獻在每層的總權重為 1；完整組態計數下編碼較多的文獻權重較大，總和不是篇數。' : 'Layer order is visual only: no time sequence or causation. In fractional mode each article weighs 1 in every layer; in full-configuration mode richly coded articles weigh more and totals are not article counts.');
  const ctr = h('div', { class: 'ctrl' });
  S.layers.forEach((l, i) => ctr.append(h('label', null, `${t('layers')} ${i + 1}`, h('select', { id: 'skL' + i, onchange: e => { const nv = e.target.value; const j = S.layers.indexOf(nv); if (j >= 0) S.layers[j] = S.layers[i]; S.layers[i] = nv; S.sel = null; render(); } }, E.DIMS.map(d => h('option', { value: d.id, selected: d.id === l }, dimName(d)))))));
  if (S.layers.length < 4) ctr.append(h('button', { class: 'btn sm', type: 'button', onclick: () => { const nx = E.DIMS.map(d => d.id).find(d => !S.layers.includes(d)); S.layers.push(nx); render(); } }, t('addLayer')));
  if (S.layers.length > 2) ctr.append(h('button', { class: 'btn sm', type: 'button', onclick: () => { S.layers.pop(); S.sel = null; render(); } }, t('removeLayer')));
  ctr.append(h('div', { class: 'seg', role: 'group' }, [['fractional', t('fractional')], ['full', t('full')]].map(([k, l]) => h('button', { type: 'button', 'aria-pressed': String(S.mode === k), onclick: () => { S.mode = k; S.sel = null; render(); } }, l))));
  main.append(ctr);
  const sk = E.sankey(v, S.layers, S.mode);
  main.append(mSankey(sk));
  main.append(h('p', { class: 'note' }, h('b', null, (lang === 'zh' ? '本圖納入 N = ' : 'This chart: N = ') + state.included.length), lang === 'zh' ? '（每篇在每一層都有去處；不適用的層流向灰色「不適用」節點）' : ' (every article appears in every layer; layers that do not apply flow to the grey “Not applicable” node)'));
  main.append(h('p', null, t('conserved') + ': ', h('span', { class: sk.conserved ? 'ok' : 'no' }, sk.conserved ? t('passed') : t('failed')), ' · ' + (lang === 'zh' ? '各層總權重 ' : 'layer totals ') + sk.layerTotals.map(fmtW).join(' / ')));
  if (!sk.conserved) { main.append(h('p', { class: 'panel no' }, lang === 'zh' ? '流量守恆檢查未通過，不顯示圖形。' : 'Flow conservation failed; the chart is withheld.')); return; }
  const box = h('div', { class: 'fig panel', style: 'padding:8px' });
  const W = Math.max(680, Math.min(1100, (document.getElementById('main').clientWidth || 900) - 40));
  const byL = S.layers.map((l, k) => { const order = v.dim(l).codes.concat([E.NONE, E.UNK, E.NAP]); return sk.nodes.filter(n => n.layer === k).sort((a, b) => order.indexOf(a.code) - order.indexOf(b.code)); });
  const maxNodes = Math.max(...byL.map(x => x.length)), H = Math.max(420, maxNodes * 34 + 60), top = 30, pad = 8, nw = 14;
  const total = sk.layerTotals[0] || 1, scale = Math.min(...byL.map(ns => (H - top - 10 - pad * (ns.length - 1)) / total));
  const colX = k => 120 + k * (W - 260) / (S.layers.length - 1);
  const P = {};
  byL.forEach((ns, k) => { const used = ns.reduce((a, n) => a + n.weight * scale, 0) + pad * (ns.length - 1); let y = top + (H - top - 10 - used) / 2; ns.forEach(n => { P[n.key] = { x: colX(k), y, h: n.weight * scale, n }; y += n.weight * scale + pad; }); });
  const svg = s('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Sankey ' + S.layers.join(' → ') });
  S.layers.forEach((l, k) => svg.append(s('text', { x: colX(k) + nw / 2, y: 16, 'text-anchor': 'middle' }, dimName(E.DIMS.find(d => d.id === l)))));
  const lk = sk.links.slice().sort((a, b) => P[a.source].y - P[b.source].y || P[a.target].y - P[b.target].y);
  const so = {}, to = {};
  const geo = lk.map(l => { const w = l.weight * scale; const y0 = P[l.source].y + (so[l.source] || 0) + w / 2; so[l.source] = (so[l.source] || 0) + w; return { l, w, y0 }; });
  geo.slice().sort((a, b) => P[a.l.target].y - P[b.l.target].y || P[a.l.source].y - P[b.l.source].y).forEach(g => { g.y1 = P[g.l.target].y + (to[g.l.target] || 0) + g.w / 2; to[g.l.target] = (to[g.l.target] || 0) + g.w; });
  geo.forEach(g => {
    const x0 = P[g.l.source].x + nw, x1 = P[g.l.target].x, mx = (x0 + x1) / 2;
    const selOn = S.sel && (S.sel === g.l.key || S.sel === g.l.source || S.sel === g.l.target);
    const p = s('path', { d: `M${x0},${g.y0} C${mx},${g.y0} ${mx},${g.y1} ${x1},${g.y1}`, fill: 'none', stroke: 'var(--lead)', 'stroke-opacity': S.sel ? (selOn ? 0.55 : 0.08) : 0.25, 'stroke-width': Math.max(1, g.w), style: 'cursor:pointer',
      'data-tip': `${nodeLabel(P[g.l.source].n.code)} → ${nodeLabel(P[g.l.target].n.code)}\n${S.mode === 'full' ? (lang === 'zh' ? '組態權重 ' : 'configuration weight ') : (lang === 'zh' ? '分數權重 ' : 'fractional weight ')}${fmtW(g.l.weight)} · ${g.l.ids.length} ${lang === 'zh' ? '篇' : 'articles'}` });
    p.addEventListener('click', () => { S.sel = g.l.key; render(); });
    svg.append(p);
  });
  Object.values(P).forEach(o => {
    const ph = !!PH[o.n.code];
    const r = s('rect', { x: o.x, y: o.y, width: nw, height: Math.max(1, o.h), rx: 2, fill: ph ? 'var(--grey)' : (v.isDraft(o.n.code) ? 'color-mix(in srgb, var(--lead) 50%, var(--bg))' : dimColor(S.layers[o.n.layer])), style: 'cursor:pointer',
      'data-tip': `${nodeLabel(o.n.code)}${ph ? '' : ' ' + label(o.n.code)}\n${fmtW(o.n.weight)} · ${o.n.ids.length} ${lang === 'zh' ? '篇' : 'articles'}` });
    r.addEventListener('click', () => { S.sel = o.n.key; render(); });
    svg.append(r);
    const right = o.n.layer < S.layers.length - 1;
    svg.append(s('text', { x: right ? o.x - 6 : o.x + nw + 6, y: o.y + o.h / 2 + 4, 'text-anchor': right ? 'end' : 'start' }, `${ph ? (lang === 'zh' ? '無' : 'None') : o.n.code} (${o.n.ids.length})`));
  });
  box.append(h('div', { style: 'overflow-x:auto' }, svg)); tipFor(box);
  main.append(box, h('p', { class: 'note' }, lang === 'zh' ? '括號為涉及篇數；寬度為權重。灰色節點為「無納入的正向代碼」等佔位類別。' : 'Brackets give the number of articles; widths are weights. Grey nodes are placeholders such as “No included positive code”.'),
    exportBar(() => [['Layer', 'Source', 'Target', 'Weight', 'Articles', 'Supporting IDs']].concat(sk.links.map(l => [l.layer + 1, l.source.split('|')[1], l.target.split('|')[1], l.weight.toFixed(6), l.ids.length, l.ids.join(' ')]))
      .concat([[], ['Article', 'Paths', 'Weight'].concat(S.layers)]).concat(sk.contributions.map(c => [c.id, c.paths, c.weight].concat(c.sets.map(x => x.join(' + '))))), () => svg));
  if (S.sel) {
    const n = sk.nodes.find(x => x.key === S.sel), l = sk.links.find(x => x.key === S.sel);
    const it = n || l;
    if (it) main.append(h('section', { class: 'panel' }, h('h3', null, n ? nodeLabel(n.code) : `${nodeLabel(l.source.split('|')[1])} → ${nodeLabel(l.target.split('|')[1])}`),
      h('p', null, (lang === 'zh' ? '權重 ' : 'Weight ') + fmtW(it.weight) + ' · ' + it.ids.length + (lang === 'zh' ? ' 篇' : ' articles')),
      h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'ID'), h('th', { class: 'n' }, lang === 'zh' ? '組態數' : 'Paths'), S.layers.map(x => h('th', null, dimName(E.DIMS.find(d => d.id === x)))))),
        h('tbody', null, sk.contributions.filter(c => it.ids.includes(c.id)).map(c => h('tr', null, h('td', null, h('button', { class: 'chip', type: 'button', onclick: () => openArticle(c.id) }, c.id)), h('td', { class: 'n' }, c.paths), c.sets.map(x => h('td', null, x.map(nodeLabel).join(' + ')))))))),
      h('button', { class: 'btn sm', type: 'button', onclick: () => { S.sel = null; render(); } }, t('close'))));
  }
  const cf = E.configurations(v, S.layers);
  main.append(h('h2', null, t('configs')), h('p', { class: 'note' }, (lang === 'zh' ? `${state.included.length} 篇文獻共有 ${cf.length} 種組態。代表性組態名稱僅供討論，非已驗證的分類。` : `${state.included.length} articles form ${cf.length} distinct configurations. Any configuration names are for discussion only, not a validated typology.`)),
    h('div', { class: 'ctrl' }, h('label', null, t('filter'), h('input', { type: 'search', id: 'skFilter', value: S.filter, placeholder: 'e.g. I-PF', oninput: e => { S.filter = e.target.value; const tb = document.getElementById('cfgBody'); if (tb) tb.replaceChildren(...cfgRows(cf)); } }))));
  main.append(h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, S.layers.map(x => h('th', null, dimName(E.DIMS.find(d => d.id === x)))), h('th', { class: 'n' }, 'n'), h('th', null, 'IDs'))), h('tbody', { id: 'cfgBody' }, cfgRows(cf)))));
}
function cfgRows(cf) {
  const q = ui.sk.filter.trim().toLowerCase().split(/[\s,]+/).filter(Boolean);
  return cf.filter(g => q.every(x => g.signature.join(' ').toLowerCase().includes(x))).map(g => h('tr', null, g.signature.map(x => h('td', null, x.split(' + ').map(nodeLabel).join(' + '))), h('td', { class: 'n' }, g.ids.length), h('td', null, idChips(g.ids))));
}

/* ---------------- 6 sensitivity & gaps ---------------- */
function codeSelect(id, val, onch) { return h('select', { id, onchange: e => onch(e.target.value) }, E.DIMS.map(d => h('optgroup', { label: dimName(d) }, d.codes.map(c => h('option', { value: c, selected: c === val }, c))))); }
function pSensitivity(main) {
  const v = view(), S = ui.sens;
  head(main, 'sensitivity');
  main.append(h('h2', null, t('looTitle')), h('div', { class: 'ctrl' },
    h('label', null, t('pairA'), codeSelect('sA', S.a, x => { S.a = x; render(); })), h('label', null, t('pairB'), codeSelect('sB', S.b, x => { S.b = x; render(); })),
    h('label', null, t('presets'), h('select', { id: 'sPre', onchange: e => { if (e.target.value) { const p = PAIRS[+e.target.value]; S.a = p[0]; S.b = p[1]; render(); } } }, h('option', { value: '' }, '—'), PAIRS.map((p, i) => h('option', { value: i }, p.join(' × ')))))));
  const lIds = validIdsFor(v, [E.DIM_OF[S.a], E.DIM_OF[S.b]]);
  const L = E.loo(v, S.a, S.b, lIds);
  main.append(nLine(v, lIds, lang === 'zh' ? '本配對' : 'This pair'));
  main.append(mLoo(L, S));
  const box = h('div', { class: 'fig panel', style: 'padding:8px' });
  const W = Math.max(340, Math.min(900, (document.getElementById('main').clientWidth || 800) - 40)), rowH = 24, H = L.runs.length * rowH + 50, lx = 90;
  const X = x => lx + x * (W - lx - 30);
  const svg = s('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Leave-one-out Jaccard for ' + S.a + ' × ' + S.b });
  [0, 0.25, 0.5, 0.75, 1].forEach(x => { svg.append(s('line', { x1: X(x), x2: X(x), y1: 20, y2: H - 24, stroke: 'var(--line)' }), s('text', { x: X(x), y: H - 8, 'text-anchor': 'middle' }, x)); });
  if (L.base.jaccard !== null) svg.append(s('line', { x1: X(L.base.jaccard), x2: X(L.base.jaccard), y1: 14, y2: H - 24, stroke: 'var(--ink)', 'stroke-dasharray': '4 3' }), s('text', { x: X(L.base.jaccard), y: 12, 'text-anchor': 'middle' }, (lang === 'zh' ? '基準 ' : 'baseline ') + fmt(L.base.jaccard, 3)));
  L.runs.forEach((r, i) => {
    const y = 28 + i * rowH;
    svg.append(s('text', { x: lx - 10, y: y + 4, 'text-anchor': 'end' }, '− ' + r.removed));
    if (r.jaccard === null) svg.append(s('text', { x: lx + 4, y: y + 4 }, 'undefined'));
    else { const c = s('circle', { cx: X(r.jaccard), cy: y, r: 6, fill: Math.abs(r.jaccard - (L.base.jaccard || 0)) > 1e-9 ? 'var(--lead2)' : 'var(--grey)', 'data-tip': `${t('removed')} ${r.removed}\nJ = ${fmt(r.jaccard, 3)}, n = ${r.count}, ${t('validN')} ${r.validN}` }); svg.append(c); }
  });
  box.append(h('div', { style: 'overflow-x:auto' }, svg)); tipFor(box);
  main.append(h('p', null, `${S.a} × ${S.b}: n = ${L.base.count}, J = ${fmt(L.base.jaccard, 3)} · ${lang === 'zh' ? '範圍' : 'range'} ${L.min ? fmt(L.min.jaccard, 3) + ' (−' + L.min.removed + ')' : '—'} – ${L.max ? fmt(L.max.jaccard, 3) + ' (−' + L.max.removed + ')' : '—'}` + (L.undefinedRuns ? ` · ${L.undefinedRuns} undefined` : '')),
    box, h('p', { class: 'note' }, t('notCI')), exportBar(() => [['Removed', 'Count', 'Jaccard', 'Valid N']].concat(L.runs.map(r => [r.removed, r.count, r.jaccard === null ? '' : r.jaccard.toFixed(6), r.validN])), () => svg));

  // Try16 comparison (team decision: Try16 excluded; show the effect of counting it)
  if (DS.byId.Try16 && DS.byId.Try16.completed) {
    const idsA = state.included.filter(x => x !== 'Try16'), ids16 = idsA.concat(['Try16']);
    const changed = E.CORE.map(c => [c, E.freq(v, c, idsA), E.freq(v, c, ids16)]).filter(([, a, b]) => a.frequency !== b.frequency);
    main.append(h('h2', null, t('try16Title')), h('p', { class: 'note' }, lang === 'zh' ? 'Try16 與 Try04 為同一樣本，團隊決定排除 Try16。下表呈現若把 Try16 也算進來（重複計入同一樣本）會如何改變結果。' : 'Try16 reports the same sample as Try04 and is excluded by team decision. The tables show how the results would change if Try16 were counted as well (double-counting one sample).'),
      h('div', { class: 'grid' },
        h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Pair'), h('th', { class: 'n' }, (lang === 'zh' ? '不含 Try16' : 'without Try16') + ' (N=' + idsA.length + ')'), h('th', { class: 'n' }, (lang === 'zh' ? '含 Try16' : 'with Try16') + ' (N=' + ids16.length + ')'), h('th', { class: 'n' }, 'Δ'))),
          h('tbody', null, PAIRS.map(([a, b]) => { const x = E.pair(v, a, b, idsA), y = E.pair(v, a, b, ids16); return h('tr', null, h('td', null, a + ' × ' + b), h('td', { class: 'n' }, fmt(x.jaccard, 3)), h('td', { class: 'n' }, fmt(y.jaccard, 3)), h('td', { class: 'n' }, x.jaccard === null || y.jaccard === null ? '—' : (y.jaccard - x.jaccard >= 0 ? '+' : '') + (y.jaccard - x.jaccard).toFixed(3))); })))),
        h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, lang === 'zh' ? '篇數改變的代碼' : 'Codes whose count changes'), h('th', { class: 'n' }, (lang === 'zh' ? '不含 Try16' : 'without Try16') + ' (N=' + idsA.length + ')'), h('th', { class: 'n' }, (lang === 'zh' ? '含 Try16' : 'with Try16') + ' (N=' + ids16.length + ')'))),
          h('tbody', null, changed.map(([c, a, b]) => h('tr', null, h('td', null, c + ' ', h('span', { class: 'mute' }, label(c))), h('td', { class: 'n' }, `${a.frequency} (${fmt(a.percent)}%)`), h('td', { class: 'n' }, `${b.frequency} (${fmt(b.percent)}%)`))))))));
  }
  // not applicable vs 0
  const naIds = Object.keys(DS.decisions.notApplicable || {}).filter(id => state.included.includes(id));
  if (naIds.length) {
    const v0 = E.makeView(DS, Object.assign({}, state, { naZero: false })), v1 = E.makeView(DS, Object.assign({}, state, { naZero: true }));
    const nc = E.CORE.map(c => [c, E.freq(v0, c), E.freq(v1, c)]).filter(([, a, b]) => a.validN !== b.validN && a.frequency > 0);
    main.append(h('h2', null, lang === 'zh' ? '不適用與補 0 的比較' : 'Not applicable vs. counted as 0'),
      h('p', { class: 'note' }, (lang === 'zh' ? '團隊判定部分構面不適用的文獻：' : 'Articles judged not applicable on some dimensions: ') + naIds.map(id => id + ' (' + DS.decisions.notApplicable[id].map(d => dimName(E.DIMS.find(x => x.id === d))).join(', ') + ')').join('; ') + (lang === 'zh' ? '。下表比較把這些格子排除在分母外（目前做法）與當作 0 的結果。' : '. The table compares leaving these cells out of the denominator (current approach) with counting them as 0.')),
      h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Code'), h('th', { class: 'n' }, lang === 'zh' ? '不適用（排除）' : 'Not applicable (left out)'), h('th', { class: 'n' }, lang === 'zh' ? '當作 0' : 'Counted as 0'), h('th', { class: 'n' }, 'Δ pp'))),
        h('tbody', null, nc.map(([c, a, b]) => h('tr', null, h('td', null, c + ' ', h('span', { class: 'mute' }, label(c))), h('td', { class: 'n' }, `${a.frequency}/${a.validN} (${fmt(a.percent)}%)`), h('td', { class: 'n' }, `${b.frequency}/${b.validN} (${fmt(b.percent)}%)`), h('td', { class: 'n' }, fmt(b.percent - a.percent))))))),
      h('div', { class: 'ctrl' }, h('label', null, h('input', { type: 'checkbox', id: 'sNaZero', checked: !!state.naZero, onchange: e => { state.naZero = e.target.checked; render(); } }), lang === 'zh' ? '在整個網站把不適用改為 0' : 'Apply site-wide: count not-applicable as 0')));
  }
  // provisional zeros
  const vb = E.makeView(DS, Object.assign({}, state, { provisional: false })), vp = E.makeView(DS, Object.assign({}, state, { provisional: true }));
  const pz = DS.decisions.provisionalZeros || {};
  const pc = E.CORE.map(c => [c, E.freq(vb, c), E.freq(vp, c)]).filter(([, a, b]) => a.frequency !== b.frequency);
  main.append(h('h2', null, t('provTitle')), h('p', { class: 'note' }, (lang === 'zh' ? 'Coding Details 標為「暫編 0」的儲存格：' : 'Cells marked as provisional zeros in Coding Details: ') + Object.keys(pz).map(id => id + ' ' + pz[id].join(', ')).join('; ') + (lang === 'zh' ? '。下表比較維持 0 與改為 1 的結果（只影響目前納入的文獻）。' : '. The table compares keeping them at 0 with recoding them as 1 (included articles only).')),
    h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Code'), h('th', { class: 'n' }, lang === 'zh' ? '維持 0' : 'Kept at 0'), h('th', { class: 'n' }, lang === 'zh' ? '改為 1' : 'Recoded as 1'), h('th', { class: 'n' }, 'Δ pp'))),
      h('tbody', null, pc.map(([c, a, b]) => h('tr', null, h('td', null, c + ' ', h('span', { class: 'mute' }, label(c))), h('td', { class: 'n' }, `${a.frequency} (${fmt(a.percent)}%)`), h('td', { class: 'n' }, `${b.frequency} (${fmt(b.percent)}%)`), h('td', { class: 'n' }, '+' + fmt(b.percent - a.percent))))))),
    h('div', { class: 'ctrl' }, h('label', null, h('input', { type: 'checkbox', id: 'sProv', checked: state.provisional, onchange: e => { state.provisional = e.target.checked; render(); } }), (lang === 'zh' ? '在整個網站套用：' : 'Apply site-wide: ') + t('provisional'))));
  // gaps
  const zero = E.CORE.filter(c => E.freq(v, c).frequency === 0);
  const nOT = state.included.filter(id => { const x = DS.byId[id].others['SSI-OT']; return x !== null && x !== undefined && String(x).trim() !== '' && String(x).trim() !== '0'; });
  main.append(h('h2', null, t('gapTitle')), h('p', { class: 'note' }, lang === 'zh' ? '以下是本組文獻的涵蓋缺口，不代表 AI 無效，也不代表其他地方沒有研究證據。' : 'These are coverage gaps in this set of articles; they do not mean AI is ineffective or that no evidence exists elsewhere.'),
    h('p', null, h('b', null, t('zeroList') + ': '), zero.map(c => c + ' (' + label(c) + ')').join(', ') || '—'),
    h('p', { class: 'note' }, (lang === 'zh' ? `另有 ${nOT.length} 篇的成效編在 SSI-OT（不計入），可能藏有其他成果：` : `${nOT.length} articles carry outcomes coded as SSI-OT (not counted), which may hide other outcomes: `) + nOT.join(', ')));
  const gg = h('div', { class: 'grid' });
  [['primary', 'ssi'], ['primary', 'literacy'], ['epistemic', 'ssi']].forEach(([a, b]) => {
    const gIds = validIdsFor(v, [a, b]);
    const M = E.matrix(v, a, b, gIds);
    const grid = h('div', { class: 'heat', style: `grid-template-columns:minmax(60px,auto) repeat(${M.cols.length},minmax(30px,1fr))` });
    grid.append(h('div', { class: 'h' })); M.cols.forEach(c => grid.append(h('div', { class: 'h', title: label(c) }, c)));
    M.rows.forEach((r, i) => { grid.append(h('div', { class: 'rl', title: label(r) }, r)); M.cols.forEach((c, j) => { const x = M.cells[i][j]; grid.append(h('div', { class: 'c' + (x.count > 0 && x.count <= 2 ? ' low' : ''), title: `${r} × ${c}: ${x.count}; ${x.ids.join(', ')}`, style: x.count === 0 ? 'border:1px dashed var(--bad);color:var(--bad)' : `background:${heatColor(x.count, 5, 'count')}` , onclick: () => { ui.assoc.preset = -1; ui.assoc.a = a; ui.assoc.b = b; ui.assoc.sel = [r, c]; location.hash = '#association'; } }, x.count)); }); });
    gg.append(h('section', { class: 'panel' }, h('h3', null, dimName(E.DIMS.find(d => d.id === a)) + ' × ' + dimName(E.DIMS.find(d => d.id === b))), h('p', { class: 'note' }, (lang === 'zh' ? '有效 N = ' : 'Valid N = ') + gIds.length), h('div', { style: 'overflow-x:auto' }, grid)));
  });
  main.append(mGaps());
  main.append(gg, h('p', { class: 'note' }, lang === 'zh' ? '紅色虛線框的 0 為尚無文獻涵蓋的組合；點格可到關聯分析查看細節。' : 'Red dashed zeros are combinations no article covers; select a cell to open it in Association Analysis.'));
}

/* ---------------- 7 explorer ---------------- */
function pExplorer(main) {
  const X = ui.exp;
  head(main, 'explorer', lang === 'zh' ? '所有原始資料與正規化結果；原始 Excel 不會被修改。' : 'All raw data and normalised values; the original workbook is never changed.');
  main.append(h('div', { class: 'tabs', role: 'tablist' }, [['matrix', t('matrixTab')], ['ref', t('refTab')], ['details', t('detailsTab')], ['valid', t('validTab')]].map(([k, l]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(X.tab === k), onclick: () => { X.tab = k; render(); } }, l))));
  if (X.tab === 'matrix') {
    main.append(h('div', { class: 'ctrl' },
      h('input', { type: 'search', id: 'exQ', placeholder: t('search'), value: X.q, oninput: e => { X.q = e.target.value; const tb = document.getElementById('exBody'); if (tb) tb.replaceChildren(...exRows()); } }),
      h('label', null, t('dimension'), h('select', { id: 'exDim', onchange: e => { X.dim = e.target.value; render(); } }, h('option', { value: 'all', selected: X.dim === 'all' }, t('any')), E.DIMS.map(d => h('option', { value: d.id, selected: X.dim === d.id }, dimName(d))), h('option', { value: 'others', selected: X.dim === 'others' }, 'Others'))),
      h('label', null, t('value'), h('select', { id: 'exVal', onchange: e => { X.val = e.target.value; render(); } }, [['any', t('any')], ['1', '1'], ['0', '0'], ['unk', t('unknown')]].map(([k, l]) => h('option', { value: k, selected: X.val === k }, l)))),
      h('div', { class: 'seg', role: 'group' }, h('button', { type: 'button', 'aria-pressed': String(!X.raw), onclick: () => { X.raw = false; render(); } }, t('normalized')), h('button', { type: 'button', 'aria-pressed': String(X.raw), onclick: () => { X.raw = true; render(); } }, t('raw')))));
    const cols = exCols();
    main.append(exportBar(() => [['Article ID', 'Raw ID', 'Status'].concat(cols)].concat(DS.articles.map(a => [a.id, a.rawId, statusOf(a)].concat(cols.map(c => cellVal(a, c)))))),
      h('div', { class: 'tw', style: 'max-height:70vh' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'ID'), h('th', null, t('status')), cols.map(c => h('th', { class: 'n', title: label(c) }, c)))), h('tbody', { id: 'exBody' }, exRows()))));
  } else if (X.tab === 'ref') {
    const codes = Object.keys(DS.ref);
    main.append(h('div', { class: 'tw', style: 'max-height:75vh' }, h('table', null, h('thead', null, h('tr', null, ['Code', 'Category', 'Label', 'Definition', 'Rule'].map(x => h('th', null, x)))),
      h('tbody', null, codes.map(c => { const r = DS.ref[c]; return h('tr', null, h('td', null, c), h('td', null, r.category), h('td', null, r.label), h('td', null, r.definition), h('td', { class: 'small' }, r.rule)); })))));
  } else if (X.tab === 'details') {
    const rows = []; Object.keys(DS.details).forEach(id => DS.details[id].forEach(d => rows.push([id, d])));
    main.append(h('p', { class: 'note' }, lang === 'zh' ? '原文呈現，不補造證據；歷史決策（例如 Try04 主報告）與本輪決策並存。' : 'Shown as recorded, with nothing added; historical decisions (e.g. Try04 as main report) sit beside this round’s decisions.'),
      h('div', { class: 'tw', style: 'max-height:75vh' }, h('table', null, h('thead', null, h('tr', null, ['ID', 'Handling', 'Field', 'Evidence', 'Pages'].map(x => h('th', null, x)))),
        h('tbody', null, rows.map(([id, d]) => h('tr', null, h('td', null, h('button', { class: 'chip', type: 'button', onclick: () => openArticle(id) }, id)), h('td', null, d.handling), h('td', null, d.field), h('td', null, d.evidence), h('td', null, d.pages)))))));
  } else main.append(validation());
}
function exCols() { const X = ui.exp; if (X.dim === 'others') return E.OTHERS; if (X.dim === 'all') return E.CORE; return E.DIMS.find(d => d.id === X.dim).codes; }
function cellVal(a, c) { if (E.OTHERS.includes(c)) return a.others[c] === null || a.others[c] === undefined ? '' : String(a.others[c]); const cv = a.codes[c]; if (ui.exp.raw) return cv.raw === null || cv.raw === undefined ? '' : String(cv.raw); return cv.value === null ? cv.status : String(cv.value); }
function statusOf(a) { if (!a.completed) return t('incomplete'); return state.included.includes(a.id) ? t('included') : t('excludedS'); }
function exRows() {
  const X = ui.exp, cols = exCols(), q = X.q.trim().toLowerCase();
  return DS.articles.filter(a => {
    if (q && ![a.id, a.rawId, a.meta.Authors, a.meta.Title, a.meta['SL-AI'], a.meta['SL-CR']].some(x => String(x || '').toLowerCase().includes(q))) return false;
    if (X.val !== 'any' && !E.OTHERS.includes(cols[0])) return cols.some(c => { const v = a.codes[c].value; return X.val === 'unk' ? v === null : String(v) === X.val; });
    return true;
  }).map(a => h('tr', null, h('td', null, h('button', { class: 'chip', type: 'button', onclick: () => openArticle(a.id) }, a.id), a.note ? h('div', { class: 'small mute' }, a.note) : null),
    h('td', null, h('span', { class: 'status' + (statusOf(a) === t('included') ? '' : ' ex') }, statusOf(a))),
    cols.map(c => { const v = cellVal(a, c); return h('td', { class: 'n', style: v === '1' ? 'background:var(--soft);font-weight:600' : '', title: E.OTHERS.includes(c) ? '' : (a.codes[c].cell + ' · ' + a.codes[c].reason) }, v); })));
}
function validation() {
  const v = view(), checks = [];
  const ok = (c, msg) => checks.push([c, msg]);
  ok(DS.articles.length === 17, `${DS.articles.length} ${lang === 'zh' ? '筆紀錄（預期 17）' : 'records (expected 17)'}`);
  ok(true, `${state.included.length} ${lang === 'zh' ? '篇納入分析' : 'articles in the analysis'} · ${lang === 'zh' ? '排除' : 'excluded'} ${DS.articles.filter(a => !state.included.includes(a.id)).map(a => a.id).join(', ')}`);
  ok(E.CORE.length === 35, `${E.CORE.length} ${lang === 'zh' ? '個核心代碼' : 'core codes'}`);
  let valid = 0, total = 0; state.included.forEach(id => E.CORE.forEach(c => { total++; const x = v.val(id, c); if (x === 0 || x === 1) valid++; }));
  let naCells = 0; state.included.forEach(id => E.CORE.forEach(c => { const cv = DS.byId[id].codes[c]; if (cv.status === 'not_applicable' && v.val(id, c) === null) naCells++; }));
  ok(valid + naCells === total, `${valid}/${total} ${lang === 'zh' ? '個核心儲存格可正規化為 0/1' : 'core cells normalise to 0/1'}` + (naCells ? ` · ${naCells} ${lang === 'zh' ? '格為不適用（原表 N/A 或團隊判定）' : 'cells not applicable (N/A in the workbook or by team decision)'}` : ''));
  const sk = E.sankey(v, ['algorithm', 'primary', 'epistemic'], 'fractional'); ok(sk.conserved, (lang === 'zh' ? '桑基流量守恆（預設三層）' : 'Sankey flow conservation (default three layers)'));
  const warn = DS.articles.filter(a => a.warnings.length);
  ok(!warn.length, warn.length ? warn.map(a => a.id + ': ' + a.warnings.join('; ')).join(' | ') : (lang === 'zh' ? '無編碼規則警示（單選、EC-S 互斥）' : 'No coding-rule warnings (single best fit, EC-S exclusivity)'));
  const miss = DS.articles.filter(a => state.included.includes(a.id)).map(a => [a.id, ['Authors', 'Title', 'DOI'].filter(k => !a.meta[k])]).filter(x => x[1].length);
  ok(!miss.length, (lang === 'zh' ? '書目缺漏：' : 'Missing bibliographic fields: ') + (miss.map(x => x[0] + ' (' + x[1].join(', ') + ')').join('; ') || '—'));
  DS.diagnostics.forEach(d => ok(d.level !== 'error', d.msg));
  return h('div', null, h('p', { class: 'note' }, `${DATA.filename} · SHA-256 ${DATA.sha256}`),
    h('div', { class: 'tw' }, h('table', null, h('tbody', null, checks.map(([c, m]) => h('tr', null, h('td', { style: 'width:4em' }, h('span', { class: c ? 'ok' : 'no' }, c ? 'OK' : '!')), h('td', null, m)))))),
    h('h2', null, lang === 'zh' ? '團隊決策（內建於此版本）' : 'Team decisions built into this version'),
    h('ul', null, [
      lang === 'zh' ? '空白補 0（已完成編碼的文獻）；A-AO 不拆分。' : 'Blanks become 0 for coded articles; A-AO is kept as one code.',
      lang === 'zh' ? 'A-GO、SSI-OT、I-P_Others、I-E_Others、AI_Others 不計入。' : 'A-GO, SSI-OT, I-P_Others, I-E_Others and AI_Others are not counted.',
      lang === 'zh' ? 'Try16 與 Try04 為同一樣本，保留 Try04、排除 Try16（2026-12-08）。' : 'Try16 shares Try04’s sample; Try04 is kept and Try16 excluded (2026-12-08).',
      lang === 'zh' ? 'Try13、Try17 年份為 2026（團隊確認）；Try13、Try17 教育階段為 Mixed participants。' : 'Try13 and Try17 are dated 2026 (team-confirmed); both are Mixed participants for educational level.',
      lang === 'zh' ? '“Quantitative method” 歸為 Quantitative (non-experimental)。' : '“Quantitative method” is labelled Quantitative (non-experimental).',
      lang === 'zh' ? 'Try15 納入研究概況、AI 目的與演算法；SSI 教學階段、互動、認識論實踐、成效與 AI 素養為不適用。Try07 的互動、認識論實踐、成效與 AI 素養為不適用（2026-12-08）。' : 'Try15 counts for the landscape, purpose and algorithms, and is not applicable for SSI phases, interaction, epistemic practice, outcomes and AI literacy. Try07 is not applicable for interaction, epistemic practice, outcomes and AI literacy (2026-12-08).'].map(x => h('li', null, x))));
}

/* ---------------- 8 discussion ---------------- */
function pDiscussion(main) {
  head(main, 'discussion', lang === 'zh' ? '以下命題由研究團隊策展，屬詮釋性假設；數字隨目前情境更新，並與基準並列。' : 'The propositions below are curated by the team as interpretive hypotheses; figures follow the current scenario and sit beside the baseline.');
  const vb = E.makeView(DS, baselineState()), vc = view(), bIds = baselineState().included;
  const both = (fn) => { const b = fn(vb, bIds), c = state.included.length ? fn(vc, state.included) : '—'; return isBaseline() ? h('b', null, b) : h('span', null, h('b', null, c), h('span', { class: 'mute' }, ` (${t('baseline')} ${b})`)); };
  const fq = c => (vw, ids) => { const f = E.freq(vw, c, ids); return `${f.frequency}/${f.validN}`; };
  const deg = c => (vw, ids) => E.network(vw, 'primary', 'epistemic', 1, 'count', ids).nodes[c].degree;
  const pj = (a, b) => (vw, ids) => { const p = E.pair(vw, a, b, ids); return `n=${p.count}, J=${fmt(p.jaccard, 2)}`; };
  const cov = d => (vw, ids) => { const c = E.coverage(vw, d, ids); return `${c.positive.length}/${c.validN}`; };
  const zh = lang === 'zh';
  const H = [
    [zh ? '互動功能的普遍程度，與其連結到的認識論實踐多樣性不同。' : 'How common an interaction function is differs from how varied its epistemic links are.',
      [zh ? 'I-PI 出現 ' : 'I-PI appears in ', both(fq('I-PI')), zh ? '，連結 ' : ', linked to ', both(deg('I-PI')), zh ? ' 種認識論實踐；I-PF 出現 ' : ' epistemic practices; I-PF appears in ', both(fq('I-PF')), zh ? '，連結 ' : ', linked to ', both(deg('I-PF')), zh ? ' 種。' : '.']],
    [zh ? '回饋接收與論證成效的研究焦點重疊。' : 'Feedback receiving and argumentation outcomes overlap as research foci.',
      ['I-PF × SSI-Aug: ', both(pj('I-PF', 'SSI-Aug')), zh ? '。Try02 為逐輪對話歷程，Try06 的互動來自教學設計、論證為自陳量表，證據來源不同。' : '. Evidence differs: Try02 uses turn-by-turn dialogue, while Try06 codes interaction from the instructional design and argumentation from a self-report scale.']],
    [zh ? 'SSI 的價值、社會與行動取向成效涵蓋有限。' : 'Value-, social- and action-oriented SSI outcomes are rarely covered.',
      [zh ? 'SSI 成效覆蓋率 ' : 'SSI outcome coverage ', both(cov('ssi')), zh ? '；SSI-C、SSI-M、SSI-Act、SSI-DP 皆為 ' : '; SSI-C, SSI-M, SSI-Act and SSI-DP each have ', both((vw, ids) => ['SSI-C', 'SSI-M', 'SSI-Act', 'SSI-DP'].map(c => E.freq(vw, c, ids).frequency).join('/')), zh ? ' 篇。SSI-OT 不計入可能遮蔽部分成效。' : ' articles. Excluding SSI-OT may hide some outcomes.']]];
  H.forEach(([title, body], i) => main.append(h('div', { class: 'hyp' }, h('div', { class: 'tag' }, `${t('hypothesis')} ${i + 1} · ${isBaseline() ? t('baselineData') : t('currentData')}`), h('h3', null, title), h('p', null, body))));
  main.append(h('h2', null, t('limitations')), h('ul', null, (zh ? [
    'Try16 與 Try04 為同一樣本，團隊決定保留初次檢索取得的 Try04、排除 Try16（2026-12-08）。', 'Try03 的 ID 註記「Learning outcome not able to code」，目前依已填值計算。', 'Try07（AI 評分研究）與 Try15（工具示範）在部分構面為不適用，所以各構面的分母不同（12–14 篇），百分比不宜跨構面直接比較。',
    'Others 標註不計入；次類別草案尚未經兩位編碼者確認。', 'Try13、Try17 缺作者、篇名與 DOI。', '未提供兩位編碼者的獨立原始矩陣，無法計算編碼者間信度；尚未做品質評估與效果方向編碼。'] : [
    'Try16 reports the same sample as Try04; the team kept Try04, retrieved in the initial search, and excluded Try16 (2026-12-08).', 'Try03 carries the note “Learning outcome not able to code”; its current values are used as filled.', 'Try07 (an AI scoring study) and Try15 (a tool demonstration) are not applicable on some dimensions, so denominators differ by dimension (12–14 articles) and percentages should not be compared across dimensions.',
    'Others labels are not counted; the draft subcategories have not been confirmed by both coders.', 'Try13 and Try17 lack authors, title and DOI.', 'Without each coder’s independent matrix, inter-rater reliability cannot be computed; quality appraisal and effect-direction coding are not yet done.']).map(x => h('li', null, x))));
  main.append(h('h2', null, t('pending')), h('ul', null, (zh ? ['Others 次類別草案是否採用', '「暫編 0」是否改為 1', 'Try03 成效註記與 Try13「Epistemic」是否改編 SSI-NOS', 'I-P_Others、I-E_Others、AI_Others 是否正式排除', '「不適用」的判定規則是否寫入編碼簿並逐篇檢查（例如 AI 由教師或研究者操作的研究）', 'Try02 樣本取 21 或 14 人；跨國合作判準'] : ['Whether to adopt the Others draft subcategories', 'Whether provisional zeros become 1', 'Try03 outcome note; whether Try13 “Epistemic” becomes SSI-NOS', 'Whether I-P_Others, I-E_Others and AI_Others are formally excluded', 'Whether the not-applicable rule is written into the codebook and checked article by article (e.g. AI operated by teachers or researchers)', 'Try02 sample (21 or 14); criterion for international collaboration']).map(x => h('li', null, x))));
  // notes
  main.append(h('h2', null, t('notes')), h('p', { class: 'note' }, zh ? '筆記只存在這個頁面；勾選後才會保存在你自己的瀏覽器，不會同步給其他人。分享請用複製匯出。' : 'Notes live in this page only; tick the box to keep them in your own browser. They are not shared with anyone; use the copy buttons to pass them on.'));
  const nick = h('input', { type: 'text', id: 'noteNick', placeholder: t('nickname'), value: store('ssi-nick') || '' });
  const txt = h('textarea', { id: 'noteText', placeholder: t('noteText'), rows: 3, style: 'width:100%' });
  const codes = h('input', { type: 'text', id: 'noteCodes', placeholder: t('relCodes') + ' (I-PF, SSI-Aug)' });
  main.append(h('form', { class: 'panel', onsubmit: e => { e.preventDefault(); if (!txt.value.trim()) return; notes.unshift({ id: 'n' + Date.now(), date: new Date().toLocaleString(), author: nick.value.trim(), text: txt.value.trim(), codes: codes.value.split(/[,\s]+/).filter(Boolean), scenario: snapshot(), dataset: DATA.sha256.slice(0, 12) }); if (remember) { store('ssi-notes', notes); store('ssi-nick', nick.value.trim()); } render(); } },
    h('div', { class: 'ctrl' }, nick, codes), txt, h('div', { class: 'ctrl' }, h('button', { class: 'btn pri', type: 'submit' }, t('addNote')),
      h('label', null, h('input', { type: 'checkbox', id: 'noteRemember', checked: remember, onchange: e => { remember = e.target.checked; if (remember) store('ssi-notes', notes); else storeDel('ssi-notes'); store('ssi-remember', remember); } }), t('remember')))));
  main.append(h('div', { class: 'ctrl' },
    h('button', { class: 'btn sm', type: 'button', onclick: e => copyText(JSON.stringify({ dataset: DATA.sha256, notes }, null, 2), e.target) }, t('exportJson')),
    h('button', { class: 'btn sm', type: 'button', onclick: e => copyText(notes.map(n => `- **${n.author || 'anon'}** (${n.date}; N=${n.scenario.included.length}) ${n.text}${n.codes.length ? ' [' + n.codes.join(', ') + ']' : ''}`).join('\n'), e.target) }, t('exportMd')),
    h('button', { class: 'btn sm', type: 'button', onclick: () => importBox(t('importNotes'), txt2 => { const o = JSON.parse(txt2); const arr = Array.isArray(o) ? o : o.notes; if (!Array.isArray(arr)) throw new Error('No notes array'); arr.forEach(n => { if (n && typeof n.text === 'string' && !notes.some(m => m.id === n.id)) notes.push({ id: String(n.id || 'n' + Math.random()), date: String(n.date || ''), author: String(n.author || ''), text: n.text, codes: Array.isArray(n.codes) ? n.codes.map(String) : [], scenario: n.scenario || { included: [] }, dataset: String(n.dataset || '') }); }); if (remember) store('ssi-notes', notes); render(); }) }, t('importNotes')),
    h('button', { class: 'btn sm', type: 'button', onclick: () => { notes = []; storeDel('ssi-notes'); render(); } }, t('clearNotes'))));
  main.append(h('div', null, notes.map(n => h('div', { class: 'panel', style: 'margin:8px 0' }, h('div', { class: 'small mute' }, `${n.author || 'anon'} · ${n.date} · N=${n.scenario.included ? n.scenario.included.length : '?'}${n.codes.length ? ' · ' + n.codes.join(', ') : ''}`), h('p', { style: 'margin:4px 0 0;white-space:pre-wrap' }, n.text)))));
}
function importBox(title, onOk) {
  const ta = h('textarea', { 'aria-label': title }); const err = h('p', { class: 'no' });
  openDlg(h('div', null, h('h3', null, title), h('p', { class: 'note' }, lang === 'zh' ? '貼上先前複製的 JSON。' : 'Paste JSON copied earlier.'), ta, err, h('div', { class: 'ctrl' },
    h('button', { class: 'btn pri', type: 'button', onclick: () => { try { onOk(ta.value); closeDlg(); } catch (e) { err.textContent = String(e.message || e); } } }, t('apply')), h('button', { class: 'btn', type: 'button', onclick: closeDlg }, t('cancel')))));
}
function snapshot() { return { included: state.included.slice(), provisional: state.provisional, drafts: state.drafts, naZero: !!state.naZero }; }

/* ---------------- drawers ---------------- */
function openDrawer(node) { const d = document.getElementById('drawer'); d.replaceChildren(node); d.classList.add('on'); document.getElementById('scrim').classList.add('on'); d.focus(); }
function closeDrawer() { document.getElementById('drawer').classList.remove('on'); document.getElementById('scrim').classList.remove('on'); }
document.getElementById('scrim').addEventListener('click', closeDrawer);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); closeDlg(); } });
function openArticle(id) {
  const a = DS.byId[id]; if (!a) return;
  const doi = String(a.meta.DOI || '').trim();
  const doiOk = /^10\.\d{4,9}\/\S+$/.test(doi);
  const L = a.landscape;
  const node = h('div', null,
    h('div', { class: 'dhead' }, h('div', null, h('h2', { style: 'margin:0' }, a.id), h('span', { class: 'status' + (statusOf(a) === t('included') ? '' : ' ex') }, statusOf(a)), a.note ? h('p', { class: 'note' }, (lang === 'zh' ? 'ID 註記：' : 'ID note: ') + a.note) : null), h('button', { class: 'btn sm', type: 'button', onclick: closeDrawer }, t('close'))),
    !state.included.includes(a.id) ? h('p', { class: 'note' }, exReason(a)) : null,
    DS.decisions.notApplicableNotes && DS.decisions.notApplicableNotes[a.id] ? h('p', { class: 'note' }, (lang === 'zh' ? '部分構面不適用：' : 'Partly not applicable: ') + DS.decisions.notApplicableNotes[a.id][lang === 'zh' ? 'zh' : 'en']) : null,
    h('p', null, h('b', null, String(a.meta.Title || '—'))), h('p', { class: 'small' }, String(a.meta.Authors || '—'), ' · ', doiOk ? h('a', { href: 'https://doi.org/' + doi, target: '_blank', rel: 'noopener' }, doi) : (doi || 'DOI —')),
    h('h3', null, t('evidence')), (DS.details[a.id] || []).length ? h('div', { class: 'tw' }, h('table', null, h('tbody', null, DS.details[a.id].map(d => h('tr', null, h('td', null, h('b', null, d.field), h('div', { class: 'small mute' }, d.handling)), h('td', null, d.evidence, h('div', { class: 'small mute' }, 'p. ' + d.pages))))))) : h('p', { class: 'note' }, t('noEvidence')),
    h('h3', { style: 'margin-top:16px' }, t('codesT')),
    h('div', { class: 'tw' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Code'), h('th', null, t('raw')), h('th', null, t('normalized')), h('th', null, 'Cell'))),
      h('tbody', null, E.DIMS.map(d => [h('tr', null, h('td', { colspan: 4, style: 'background:var(--panel);font-weight:600' }, dimName(d)))].concat(d.codes.map(c => { const cv = a.codes[c]; return h('tr', null, h('td', null, c, h('div', { class: 'small mute' }, label(c))), h('td', { class: 'n' }, cv.raw === null || cv.raw === undefined ? '(blank)' : String(cv.raw)), h('td', { class: 'n', style: cv.value === 1 ? 'font-weight:700;color:var(--lead)' : '' }, cv.value === null ? cv.status : cv.value), h('td', { class: 'small mute' }, cv.cell)); })))))),
    h('h3', { style: 'margin-top:16px' }, t('othersT')), h('div', { class: 'tw' }, h('table', null, h('tbody', null, E.OTHERS.map(c => h('tr', null, h('td', null, c), h('td', null, a.others[c] === null || a.others[c] === undefined ? '(blank)' : String(a.others[c]))))))),
    h('h3', { style: 'margin-top:16px' }, t('metadata')), h('div', { class: 'tw' }, h('table', null, h('tbody', null, [['year', 'Year'], ['type', 'SL-PT'], ['field', 'SL-OF'], ['country', 'SL-CR'], ['collab', 'SL-IC'], ['level', 'SL-EL'], ['setting', 'SL-LS'], ['design', 'SL-RD'], ['SL-AI', 'SL-AI'], ['SL-AV', 'SL-AV'], ['SL-DUR', 'SL-DUR'], ['SL-N', 'SL-N']].map(([k, lb]) => { const x = L[k]; return h('tr', null, h('td', null, lb), h('td', null, x.raw === null || x.raw === undefined ? '(blank)' : String(x.raw)), h('td', null, x.value === null ? '—' : (Array.isArray(x.value) ? x.value.join('; ') : x.value), x.note ? h('div', { class: 'small mute' }, x.note) : null)); })))),
    a.warnings.length ? h('p', { class: 'no' }, a.warnings.join('; ')) : null);
  openDrawer(node);
}
function openSample() {
  const b = baselineState();
  const node = h('div', null, h('div', { class: 'dhead' }, h('h2', { style: 'margin:0' }, t('sample') + ' · N = ' + state.included.length), h('button', { class: 'btn sm', type: 'button', onclick: closeDrawer }, t('close'))),
    h('div', { class: 'ctrl' }, h('button', { class: 'btn sm', type: 'button', onclick: () => { state = baselineState(); refreshAll(); } }, t('reset'))),
    h('label', { class: 'srow' }, h('input', { type: 'checkbox', id: 'smT16', checked: !state.included.includes('Try16'), onchange: e => { state.included = e.target.checked ? state.included.filter(x => x !== 'Try16') : state.included.concat(['Try16']); refreshAll(); } }), h('span', null, t('removeT16'))),
    h('label', { class: 'srow' }, h('input', { type: 'checkbox', id: 'smProv', checked: state.provisional, onchange: e => { state.provisional = e.target.checked; refreshAll(); } }), h('span', null, t('provisional'), h('div', { class: 'small mute' }, lang === 'zh' ? 'Coding Details 中 15 個暫編 0 的儲存格改為 1' : 'Recodes the 15 provisional zeros in Coding Details as 1'))),
    h('label', { class: 'srow' }, h('input', { type: 'checkbox', id: 'smDraft', checked: state.drafts, onchange: e => { state.drafts = e.target.checked; refreshAll(); } }), h('span', null, t('drafts'), h('div', { class: 'small mute' }, lang === 'zh' ? '在 AI 目的與 SSI 成效加入草案列，不改變編碼簿代碼的數字' : 'Adds draft rows to Purpose and SSI outcomes without changing codebook figures'))),
    h('label', { class: 'srow' }, h('input', { type: 'checkbox', id: 'smNaZero', checked: !!state.naZero, onchange: e => { state.naZero = e.target.checked; refreshAll(); } }), h('span', null, lang === 'zh' ? '不適用改為 0（敏感度比較）' : 'Count not-applicable as 0 (sensitivity check)', h('div', { class: 'small mute' }, (lang === 'zh' ? '團隊判定不適用的構面：' : 'Dimensions judged not applicable: ') + Object.keys(DS.decisions.notApplicable || {}).map(id => id + ' (' + DS.decisions.notApplicable[id].map(d => dimName(E.DIMS.find(x => x.id === d))).join(', ') + ')').join('; ')))),
    h('h3', { style: 'margin-top:14px' }, lang === 'zh' ? '文獻' : 'Articles'),
    DS.articles.map(a => h('label', { class: 'srow' }, h('input', { type: 'checkbox', id: 'sm-' + a.id, disabled: !a.completed, checked: state.included.includes(a.id), onchange: e => { state.included = e.target.checked ? state.included.concat([a.id]).sort() : state.included.filter(x => x !== a.id); refreshAll(); } }),
      h('span', null, h('b', null, a.id), ' ', h('span', { class: 'small mute' }, String(a.meta.Authors || '—')), h('div', { class: 'small' }, String(a.meta.Title || '').slice(0, 110)),
        !a.completed ? h('div', { class: 'small no' }, t('incomplete') + (lang === 'zh' ? '：需先完成編碼才能納入' : ': complete the coding before including it')) : (DS.decisions.defaultExcluded[a.id] ? h('div', { class: 'small mute' }, DS.decisions.defaultExcluded[a.id][lang === 'zh' ? 'zh' : 'en']) : null),
        b.included.includes(a.id) !== state.included.includes(a.id) ? h('span', { class: 'status bad' }, t('changed')) : null))));
  openDrawer(node);
}
function refreshAll() { render(); if (document.getElementById('drawer').classList.contains('on')) openSample(); }

/* ---------------- import / export ---------------- */
function loadScript(src) { return new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = src; sc.onload = res; sc.onerror = rej; document.head.append(sc); }); }
function loadXLSXLib() { if (window.XLSX) return Promise.resolve(); return loadScript('vendor/xlsx.full.min.js').catch(() => loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js')).then(() => { if (!window.XLSX) throw new Error('Could not load the spreadsheet reader'); }); }
async function importFile(file) {
  try {
    await loadXLSXLib();
    const buf = await file.arrayBuffer();
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', buf))).map(b => b.toString(16).padStart(2, '0')).join('');
    const wb = XLSX.read(buf, { type: 'array' });
    const sheets = {}; wb.SheetNames.forEach(n => (sheets[n] = XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: null })));
    const parsed = E.parseWorkbook(sheets);
    if (!parsed.ok) { openDlg(h('div', null, h('h3', null, lang === 'zh' ? '無法匯入' : 'Import refused'), h('ul', null, parsed.diagnostics.map(d => h('li', null, d.msg))), h('p', { class: 'note' }, lang === 'zh' ? '目前的資料保持不變。' : 'The current dataset is unchanged.'), h('button', { class: 'btn', type: 'button', onclick: closeDlg }, t('close')))); return; }
    const oldIds = DS ? DS.articles.map(a => a.id) : null, newIds = oldIds ? parsed.articles.map(a => a.id).filter(id => !oldIds.includes(id)) : [];
    const dec = JSON.parse(JSON.stringify(DATA ? DATA.decisions : DEFAULT_DEC));
    newIds.forEach(id => (dec.defaultExcluded[id] = { en: 'New record: confirm the coding is complete before including it', zh: '新紀錄：確認完成編碼後再納入' }));
    openDlg(h('div', null, h('h3', null, lang === 'zh' ? '確認匯入' : 'Confirm import'), h('p', null, `${file.name} · SHA-256 ${hash.slice(0, 12)}${DATA && hash === DATA.sha256 ? (lang === 'zh' ? '（與目前相同）' : ' (same as current)') : ''}`),
      h('p', null, `${parsed.articles.length} ${lang === 'zh' ? '筆紀錄' : 'records'}` + (newIds.length ? ` · ${lang === 'zh' ? '新增' : 'new'}: ${newIds.join(', ')}` : '')),
      parsed.diagnostics.length ? h('ul', null, parsed.diagnostics.map(d => h('li', null, d.msg))) : null,
      h('p', { class: 'note' }, lang === 'zh' ? '團隊決策（排除、年份確認、暫編 0 清單）依 Article ID 套用；新紀錄預設不納入。' : 'Team decisions (exclusions, confirmed years, provisional zeros) apply by Article ID; new records start excluded.'),
      h('div', { class: 'ctrl' }, h('button', { class: 'btn pri', type: 'button', onclick: () => { load({ filename: file.name, sha256: hash, sheets, decisions: dec }); closeDlg(); render(); } }, t('apply')), h('button', { class: 'btn', type: 'button', onclick: closeDlg }, t('cancel')))));
  } catch (e) { openDlg(h('div', null, h('h3', null, lang === 'zh' ? '無法匯入' : 'Import failed'), h('p', null, String(e.message || e)), h('button', { class: 'btn', type: 'button', onclick: closeDlg }, t('close')))); }
}
function manifest() {
  return { dataset: { filename: DATA.filename, sha256: DATA.sha256 }, protocol: '01_Data_Analysis_Protocol v1.0 + team decisions ' + DATA.decisions.decidedOn, generated: new Date().toString(),
    included: state.included, excluded: DS.articles.filter(a => !state.included.includes(a.id)).map(a => ({ id: a.id, reason: exReason(a) })),
    codeExclusions: E.OTHERS, missingPolicy: 'blank → 0 for coded articles; N/A, ?, NR kept distinct', provisionalZerosAsOne: state.provisional, othersDrafts: state.drafts,
    network: { left: ui.net.a, right: ui.net.b, minSupport: ui.net.min, weight: ui.net.w }, sankey: { layers: ui.sk.layers, mode: ui.sk.mode }, association: { rows: ui.assoc.a, cols: ui.assoc.b, metric: ui.assoc.metric } };
}
function openExport() {
  openDlg(h('div', null, h('h3', null, t('export')), h('p', { class: 'note' }, lang === 'zh' ? '這個檢視器不允許直接下載檔案；請用複製按鈕，再貼到文字檔儲存。各圖表下方另有 CSV、SVG 與 PNG。' : 'This viewer blocks file downloads, so use the copy buttons and paste into a text file. Each chart also offers CSV, SVG and PNG.'),
    h('div', { class: 'ctrl' },
      h('button', { class: 'btn', type: 'button', onclick: e => copyText(JSON.stringify(manifest(), null, 2), e.target) }, 'analysis_manifest.json'),
      h('button', { class: 'btn', type: 'button', onclick: e => copyText(JSON.stringify({ sha256: DATA.sha256, scenario: snapshot(), ui: { net: ui.net, sk: ui.sk, assoc: ui.assoc } }, null, 2), e.target) }, 'scenario.json'),
      h('button', { class: 'btn', type: 'button', onclick: () => importBox(lang === 'zh' ? '匯入情境' : 'Import scenario', txt => { const o = JSON.parse(txt); if (o.sha256 !== DATA.sha256 && !window.confirmHash) { window.confirmHash = true; throw new Error(lang === 'zh' ? '資料版本不同；再按一次「套用」確認。' : 'Dataset hash differs; press Apply again to confirm.'); } window.confirmHash = false; const inc = (o.scenario.included || []).filter(id => DS.byId[id] && DS.byId[id].completed); state = { included: inc, provisional: !!o.scenario.provisional, drafts: !!o.scenario.drafts, naZero: !!o.scenario.naZero }; if (o.ui) { Object.assign(ui.net, o.ui.net || {}); Object.assign(ui.sk, o.ui.sk || {}); Object.assign(ui.assoc, o.ui.assoc || {}); } render(); }) }, lang === 'zh' ? '匯入情境' : 'Import scenario'),
      h('button', { class: 'btn', type: 'button', onclick: e => copyText(toCSV([['Article ID', 'Status'].concat(E.CORE)].concat(DS.articles.map(a => [a.id, statusOf(a)].concat(E.CORE.map(c => a.codes[c].value === null ? a.codes[c].status : a.codes[c].value))))), e.target) }, lang === 'zh' ? '清理後矩陣 CSV' : 'Cleaned matrix CSV')),
    h('p', { class: 'note' }, lang === 'zh' ? '匯出內容含未發表資料，請只在研究團隊內分享。' : 'Exports contain unpublished data; share them within the research team only.'),
    h('button', { class: 'btn', type: 'button', onclick: closeDlg }, t('close'))));
}

/* ---------------- landing (no data bundled) ---------------- */
let DEFAULT_DEC = null;
function landing() {
  const zh = lang === 'zh';
  document.documentElement.lang = zh ? 'zh-Hant-TW' : 'en';
  document.body.classList.toggle('zh', zh);
  document.getElementById('rail').replaceChildren();
  document.getElementById('btnSample').hidden = true; document.getElementById('btnExport').hidden = true;
  document.getElementById('btnImport').textContent = t('import'); document.getElementById('btnLang').textContent = t('lang');
  document.getElementById('prelim').textContent = zh ? '初步分析：不對外公開' : 'Preliminary Analysis — Not for public dissemination';
  document.getElementById('dsbadge').textContent = zh ? '尚未載入資料' : 'No dataset loaded';
  document.getElementById('nbadge').textContent = 'N = —';
  const drop = h('div', { class: 'panel', id: 'dropzone', tabindex: 0, role: 'button', style: 'border:2px dashed var(--line);text-align:center;padding:36px 16px;cursor:pointer',
    onclick: () => document.getElementById('fileIn').click(), onkeydown: e => { if (e.key === 'Enter') document.getElementById('fileIn').click(); },
    ondragover: e => { e.preventDefault(); e.currentTarget.style.borderColor = 'var(--lead)'; }, ondragleave: e => { e.currentTarget.style.borderColor = 'var(--line)'; },
    ondrop: e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) importFile(f); } },
    h('p', { style: 'font-size:18px;margin:0 0 6px' }, zh ? '把 Coding_table（.xlsx）拖到這裡，或點此選擇檔案' : 'Drop the Coding_table workbook (.xlsx) here, or select it'),
    h('p', { class: 'note', style: 'margin:0' }, zh ? '需包含 Coding Matrix、Code Reference、Coding Details 三個工作表。' : 'It needs the Coding Matrix, Code Reference and Coding Details sheets.'));
  document.getElementById('main').replaceChildren(
    h('h1', null, 'AI × SSI | Research Analysis'),
    h('p', { class: 'mute' }, zh ? '這個網站不含任何研究資料。請從你的電腦載入編碼表，所有計算都在你的瀏覽器內完成，檔案不會上傳到任何伺服器。' : 'This site holds no research data. Load the coding workbook from your computer; every calculation runs in your browser and the file is never uploaded.'),
    drop,
    h('h2', null, zh ? '內建的團隊決策' : 'Team decisions built in'),
    h('ul', null, (zh ? ['預設排除 Try09、Try14、Try16；Try07、Try15 只在適用的構面計入。', '已完成編碼的文獻空白補 0；A-AO 不拆分；Others 標註不計入。', 'Try13、Try17 年份為 2026（團隊確認）。', '「暫編 0」清單與 Others 次類別草案可在樣本面板開啟。'] : ['Try09, Try14 and Try16 are excluded by default; Try07 and Try15 count only on the dimensions that apply to them.', 'Blanks become 0 for coded articles; A-AO stays one code; Others labels are not counted.', 'Try13 and Try17 are dated 2026 (team-confirmed).', 'The provisional-zero list and Others draft subcategories can be switched on in Sample.']).map(x => h('li', null, x))));
}

/* ---------------- boot ---------------- */
document.getElementById('btnSample').addEventListener('click', openSample);
document.getElementById('btnExport').addEventListener('click', openExport);
document.getElementById('btnImport').addEventListener('click', () => document.getElementById('fileIn').click());
document.getElementById('fileIn').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) importFile(f); });
document.getElementById('btnLang').addEventListener('click', () => { lang = lang === 'en' ? 'zh' : 'en'; store('ssi-lang', lang); render(); });
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
let rt = null; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (['network', 'sankey', 'sensitivity'].includes(route())) render(); }, 200); });
function start(d) {
  const p = load(d);
  if (!p.ok) { document.getElementById('main').replaceChildren(h('p', { class: 'no' }, 'Data could not be read: ' + p.diagnostics.map(x => x.msg).join('; '))); return; }
  render();
}
{
  const sl = store('ssi-lang'); if (sl === 'zh' || sl === 'en') lang = sl;
  remember = !!store('ssi-remember'); if (remember) notes = store('ssi-notes') || [];
  const emb = document.getElementById('embedded-data'), dec = document.getElementById('team-decisions');
  if (emb) start(JSON.parse(emb.textContent));
  else if (dec) { DEFAULT_DEC = JSON.parse(dec.textContent); landing(); }
  else fetch('data.json').then(r => { if (!r.ok) throw new Error('data.json ' + r.status); return r.json(); }).then(start).catch(e => document.getElementById('main').replaceChildren(h('p', { class: 'no' }, 'Could not load data: ' + e.message)));
}
}
