/* AI x SSI analysis engine: pure functions, no DOM.
   Implements 01_Data_Analysis_Protocol.md with the team decisions in data.json. */
(function (root) {
  'use strict';

  var DIMS = [
    { id: 'phases', en: 'SSI phases', zh: 'SSI 教學階段', codes: ['EC-E', 'EC-D', 'EC-C', 'EC-S'] },
    { id: 'purpose', en: 'Purpose of AI', zh: 'AI 目的', codes: ['A-GP', 'A-GR', 'A-GQ', 'A-GL'] },
    { id: 'algorithm', en: 'AI algorithms', zh: 'AI 演算法', codes: ['A-AP', 'A-AI', 'A-AD', 'A-AG', 'A-AO'] },
    { id: 'primary', en: 'Primary interaction functions', zh: '主要互動功能', codes: ['I-PA', 'I-PI', 'I-PT', 'I-PC', 'I-PF'] },
    { id: 'epistemic', en: 'Epistemic and reflective practices', zh: '認識論與反思實踐', codes: ['I-EP', 'I-EC', 'I-EM', 'I-EV'] },
    { id: 'ssi', en: 'SSI learning outcomes', zh: 'SSI 學習成效', codes: ['SSI-K', 'SSI-NOS', 'SSI-DM', 'SSI-Aug', 'SSI-C', 'SSI-E', 'SSI-M', 'SSI-Act', 'SSI-DP'] },
    { id: 'literacy', en: 'AI literacy', zh: 'AI 素養', codes: ['AI-K', 'AI-U', 'AI-C', 'AI-E'] }
  ];
  var CORE = [];
  DIMS.forEach(function (d) { CORE = CORE.concat(d.codes); });
  var DIM_OF = {};
  DIMS.forEach(function (d) { d.codes.forEach(function (c) { DIM_OF[c] = d.id; }); });
  var OTHERS = ['A-GO', 'I-P_Others', 'I-E_Others', 'SSI-OT', 'AI_Others'];
  var SL = ['SL-PT', 'SL-OF', 'SL-CR', 'SL-IC', 'SL-EL', 'SL-N', 'SL-LS', 'SL-AI', 'SL-AV', 'SL-DUR', 'SL-RD'];

  function colName(i) { var s = ''; i += 1; while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
  function isBlank(v) { return v === null || v === undefined || (typeof v === 'string' && v.trim() === ''); }
  function str(v) { return v === null || v === undefined ? '' : String(v); }

  /* ---------- parsing ---------- */
  function parseWorkbook(sheets) {
    var diag = [];
    var need = ['Coding Matrix', 'Code Reference', 'Coding Details'];
    need.forEach(function (n) { if (!sheets[n]) diag.push({ level: 'error', msg: 'Missing sheet: ' + n }); });
    if (diag.length) return { ok: false, diagnostics: diag };
    var M = sheets['Coding Matrix'];
    var head = M[0].map(function (h) { return str(h).trim(); });
    var idx = {}, dup = [];
    head.forEach(function (h, i) { if (!h) return; if (idx[h] !== undefined) dup.push(h); else idx[h] = i; });
    if (dup.length) diag.push({ level: 'error', msg: 'Duplicate column names: ' + dup.join(', ') });
    var mandatory = ['Article ID'].concat(CORE.filter(function (c) { return c !== 'A-AO'; }));
    var missing = mandatory.filter(function (c) { return idx[c] === undefined; });
    if (idx['A-AO'] === undefined && (idx['A-AO-NR'] === undefined)) missing.push('A-AO');
    if (missing.length) diag.push({ level: 'error', msg: 'Missing mandatory columns: ' + missing.join(', ') });
    if (diag.some(function (d) { return d.level === 'error'; })) return { ok: false, diagnostics: diag };
    var known = {};
    ['Article ID', 'Authors', 'Title', 'DOI'].concat(SL, CORE, OTHERS, ['A-AO-NR', 'A-AO-OT']).forEach(function (k) { known[k] = 1; });
    var unknown = head.filter(function (h) { return h && !known[h]; });
    if (unknown.length) diag.push({ level: 'info', msg: 'Unrecognised columns kept but not analysed: ' + unknown.join(', ') });

    var articles = [], seen = {};
    for (var r = 1; r < M.length; r++) {
      var row = M[r];
      var rawId = str(row[idx['Article ID']]).trim();
      if (!rawId) continue;
      var mm = rawId.match(/^Try\d+/);
      if (!mm) { diag.push({ level: 'error', msg: 'Row ' + (r + 1) + ': Article ID not in TryNN form: ' + rawId }); continue; }
      var id = mm[0];
      if (seen[id]) { diag.push({ level: 'error', msg: 'Duplicate normalised ID ' + id }); continue; }
      seen[id] = 1;
      var note = rawId.slice(id.length).trim().replace(/^\(|\)$/g, '');
      var meta = {};
      ['Authors', 'Title', 'DOI'].concat(SL).forEach(function (k) { meta[k] = idx[k] === undefined ? null : row[idx[k]]; });
      var raw = {}, cell = {};
      CORE.concat(OTHERS).forEach(function (c) {
        var k = c;
        if (c === 'A-AO' && idx['A-AO'] === undefined) k = 'A-AO-NR';
        if (idx[k] === undefined) { raw[c] = undefined; return; }
        raw[c] = row[idx[k]];
        cell[c] = colName(idx[k]) + (r + 1);
      });
      if (idx['A-AO'] === undefined && idx['A-AO-OT'] !== undefined) {
        var a = row[idx['A-AO-NR']], b = row[idx['A-AO-OT']];
        raw['A-AO'] = (str(a).trim() === '1' || str(b).trim() === '1') ? 1 : (isBlank(a) && isBlank(b) ? null : 0);
      }
      var coreBlank = CORE.every(function (c) { return isBlank(raw[c]); });
      articles.push({ id: id, rawId: rawId, note: note, row: r + 1, meta: meta, raw: raw, cell: cell, completed: !coreBlank });
    }
    if (articles.some(function (a) { return false; })) {}
    if (diag.some(function (d) { return d.level === 'error'; })) return { ok: false, diagnostics: diag };

    var R = sheets['Code Reference'], ref = {};
    var rh = R[0].map(function (h) { return str(h).trim(); });
    var ci = rh.indexOf('Code ID'), li = rh.indexOf('Label'), di = rh.indexOf('Operational definition'), ni = rh.indexOf('Coding rule or note'), si = rh.indexOf('Category');
    for (var j = 1; j < R.length; j++) {
      var code = str(R[j][ci]).trim();
      if (!code) continue;
      ref[code] = { label: str(R[j][li]), definition: str(R[j][di]), rule: str(R[j][ni]), category: str(R[j][si]) };
    }
    if (!ref['A-AO']) ref['A-AO'] = { label: 'Not reported / Other algorithm (combined)', definition: [ref['A-AO-NR'] && ref['A-AO-NR'].definition, ref['A-AO-OT'] && ref['A-AO-OT'].definition].filter(Boolean).join(' / '), rule: 'Single combined column; the article is not assigned to either sub-type.', category: 'AI algorithms' };
    else ref['A-AO'].label = 'Not reported / Other algorithm (combined)';
    var D = sheets['Coding Details'], details = {};
    for (var k = 1; k < D.length; k++) {
      var did = str(D[k][0]).trim().match(/^Try\d+/);
      if (!did) continue;
      (details[did[0]] = details[did[0]] || []).push({ handling: str(D[k][1]), field: str(D[k][2]), evidence: str(D[k][3]), pages: str(D[k][4]) });
    }
    return { ok: true, articles: articles, ref: ref, details: details, diagnostics: diag, headers: head };
  }

  /* ---------- normalisation ---------- */
  function normCell(v, dim, art, decisions) {
    var na = decisions.notApplicable && decisions.notApplicable[art.id];
    if (na && na.indexOf(dim) >= 0 && (isBlank(v) || String(v).trim() === '0')) return { value: null, status: 'not_applicable', reason: 'Team decision: not applicable', team: true };
    if (typeof v === 'number') {
      if (v === 0 || v === 1) return { value: v, status: 'valid', reason: 'numeric' };
      return { value: null, status: 'invalid', reason: 'numeric value other than 0/1' };
    }
    if (isBlank(v)) return art.completed ? { value: 0, status: 'valid', reason: 'blank → 0 (coded article)' } : { value: null, status: 'unresolved', reason: 'article not coded' };
    var s = String(v).trim();
    if (s === '0' || s === '1') return { value: Number(s), status: 'valid', reason: 'text 0/1' };
    if (/^n\/?a$/i.test(s)) return { value: null, status: 'not_applicable', reason: 'N/A' };
    if (s === '?') return { value: null, status: 'unresolved', reason: '?' };
    if (/^(nr|not reported)$/i.test(s)) return { value: null, status: 'not_reported', reason: 'not reported' };
    return { value: null, status: 'invalid', reason: 'needs manual decision: ' + s };
  }

  function buildDataset(parsed, decisions) {
    var arts = parsed.articles.map(function (a) {
      var codes = {}, warn = [];
      CORE.forEach(function (c) {
        var n = normCell(a.raw[c], DIM_OF[c], a, decisions);
        n.raw = a.raw[c]; n.cell = a.cell[c] || '';
        codes[c] = n;
        if (n.status === 'invalid' || (n.status === 'unresolved' && a.completed)) warn.push(c + ': ' + n.reason);
      });
      var others = {};
      OTHERS.forEach(function (c) { others[c] = a.raw[c]; });
      // rule checks (warn only)
      var purp = DIMS[1].codes.filter(function (c) { return codes[c].value === 1; });
      if (purp.length > 1) warn.push('Purpose of AI: more than one best-fit code (' + purp.join(', ') + ')');
      if (codes['EC-S'].value === 1 && ['EC-E', 'EC-D', 'EC-C'].some(function (c) { return codes[c].value === 1; })) warn.push('EC-S coded together with a substantive phase');
      return { id: a.id, rawId: a.rawId, note: a.note, row: a.row, meta: a.meta, codes: codes, others: others, completed: a.completed, warnings: warn, landscape: landscapeOf(a, decisions) };
    });
    var byId = {};
    arts.forEach(function (a) { byId[a.id] = a; });
    return { articles: arts, byId: byId, ref: parsed.ref, details: parsed.details, diagnostics: parsed.diagnostics, decisions: decisions };
  }

  /* ---------- study landscape ---------- */
  function landscapeOf(a, decisions) {
    var m = a.meta, L = {};
    var ov = decisions.yearOverrides && decisions.yearOverrides[a.id];
    var au = str(m.Authors);
    var y = au.match(/\((\d{4})\)\s*$/);
    if (ov) L.year = { value: String(ov.value), raw: au || '(blank)', note: ov.note };
    else if (y) L.year = { value: y[1], raw: au };
    else if (/in press/i.test(au)) L.year = { value: 'In press', raw: au };
    else L.year = { value: null, raw: au };
    L.type = { value: isBlank(m['SL-PT']) ? null : str(m['SL-PT']).trim(), raw: m['SL-PT'] };
    var of = str(m['SL-OF']).trim();
    L.field = { value: of ? of.split(/,\s*/).map(function (p) {
      var q = p.trim(), l = q.toLowerCase();
      if (l === 'science education') return 'Science education';
      if (l === 'educational technology') return 'Educational technology';
      if (l === 'ai in education') return 'AI in education';
      return q;
    }) : null, raw: m['SL-OF'], multi: true };
    var cr = str(m['SL-CR']).trim();
    L.country = { value: !cr || /not reported/i.test(cr) ? null : ({ hongkong: 'Hong Kong', korea: 'South Korea' }[cr.toLowerCase()] || cr), raw: m['SL-CR'] };
    var ic = str(m['SL-IC']).trim().toUpperCase();
    L.collab = { value: ic === 'Y' || ic === 'N' ? ic : null, raw: m['SL-IC'] };
    var el = str(m['SL-EL']).trim().toLowerCase(), elv = null;
    if (el && !/not reported/.test(el)) {
      if (/researcher|adult/.test(el)) elv = 'Mixed participants';
      else if (/junior|lower/.test(el)) elv = 'Lower secondary';
      else if (/upper/.test(el)) elv = 'Upper secondary';
      else if (/college|higher|undergraduate|university/.test(el)) elv = 'Higher education';
      else if (/primary|elementary/.test(el)) elv = 'Primary';
      else elv = 'Other';
    }
    L.level = { value: elv, raw: m['SL-EL'] };
    var ls = str(m['SL-LS']).trim().toLowerCase(), lsv = null;
    if (ls && !/not reported/.test(ls)) {
      if (/informal/.test(ls)) lsv = 'Informal learning';
      else if (/formal/.test(ls)) lsv = 'Formal classroom';
      else if (/online/.test(ls)) lsv = 'Online';
      else if (/blended/.test(ls)) lsv = 'Blended';
      else if (/laborator/.test(ls)) lsv = 'Student laboratory';
      else lsv = str(m['SL-LS']).trim();
    }
    L.setting = { value: lsv, raw: m['SL-LS'] };
    var rd = str(m['SL-RD']).trim().toLowerCase(), rdv = null;
    if (rd) {
      if (/quasi/.test(rd)) rdv = 'Quasi-experimental';
      else if (/mixed/.test(rd)) rdv = 'Mixed methods';
      else if (/case study/.test(rd)) rdv = 'Case study';
      else if (/qualitative/.test(rd)) rdv = 'Qualitative';
      else if (/quanti/.test(rd)) rdv = (decisions.designLabels && decisions.designLabels.quantitative) || 'Quantitative (unspecified)';
      else if (/experiment/.test(rd)) rdv = 'Experimental';
      else rdv = 'Other';
    }
    L.design = { value: rdv, raw: m['SL-RD'] };
    ['SL-AI', 'SL-AV', 'SL-DUR', 'SL-N'].forEach(function (k) { L[k] = { value: isBlank(m[k]) ? null : str(m[k]).trim(), raw: m[k] }; });
    return L;
  }

  function landscapeCounts(ds, ids, key) {
    var counts = {}, members = {}, missing = [], raws = {};
    ids.forEach(function (id) {
      var L = ds.byId[id].landscape[key];
      var vals = L.value === null ? null : (L.multi ? L.value : [L.value]);
      if (!vals) { missing.push(id); return; }
      vals.forEach(function (v) { counts[v] = (counts[v] || 0) + 1; (members[v] = members[v] || []).push(id); (raws[v] = raws[v] || {})[str(L.raw)] = 1; });
    });
    var cats = Object.keys(counts);
    if (key === 'year') {
      var nums = cats.filter(function (c) { return /^\d{4}$/.test(c); }).map(Number);
      var lo = Math.min.apply(null, nums.concat([2020])), hi = Math.max.apply(null, nums.concat([2026]));
      var out = [];
      for (var y = lo; y <= hi; y++) out.push(String(y));
      cats.filter(function (c) { return !/^\d{4}$/.test(c); }).forEach(function (c) { out.push(c); });
      cats = out;
    } else cats.sort(function (a, b) { return (counts[b] || 0) - (counts[a] || 0) || a.localeCompare(b); });
    return { rows: cats.map(function (c) { return { category: c, n: counts[c] || 0, ids: members[c] || [], raw: Object.keys(raws[c] || {}) }; }), missing: missing, validN: ids.length - missing.length };
  }

  /* ---------- scenario ---------- */
  // state: {included:[ids], provisional:bool, drafts:bool}
  function makeView(ds, state) {
    var ids = state.included.filter(function (id) { return ds.byId[id] && ds.byId[id].completed; });
    var prov = state.provisional ? (ds.decisions.provisionalZeros || {}) : {};
    var drafts = state.drafts && ds.decisions.othersDrafts ? ds.decisions.othersDrafts : null;
    var draftVal = {};
    if (drafts) {
      Object.keys(drafts.codes).forEach(function (c) { draftVal[c] = {}; });
      drafts.assign.forEach(function (a) {
        var art = ds.byId[a[0]];
        if (!art) return;
        var src = art.others[a[1]];
        var on = src !== null && src !== undefined && String(src).trim() !== '' && String(src).trim() !== '0';
        if (on) draftVal[a[2]][a[0]] = 1;
      });
    }
    function val(id, code) {
      if (draftVal[code]) {
        var a = ds.byId[id];
        var dim = drafts.codes[code].dim;
        var na = ds.decisions.notApplicable && ds.decisions.notApplicable[id] && ds.decisions.notApplicable[id].indexOf(dim) >= 0;
        return na && !state.naZero ? null : (draftVal[code][id] ? 1 : 0);
      }
      var cv = ds.byId[id].codes[code];
      if (!cv) return null;
      if (prov[id] && prov[id].indexOf(code) >= 0 && cv.value === 0) return 1;
      if (state.naZero && cv.status === 'not_applicable') return 0;
      return cv.value;
    }
    var dims = DIMS.map(function (d) {
      var extra = drafts ? Object.keys(drafts.codes).filter(function (c) { return drafts.codes[c].dim === d.id; }) : [];
      return { id: d.id, en: d.en, zh: d.zh, codes: d.codes.concat(extra), drafts: extra };
    });
    return { ids: ids, val: val, dims: dims, naZero: !!state.naZero, dim: function (id) { return dims.filter(function (d) { return d.id === id; })[0]; }, isDraft: function (c) { return !!draftVal[c]; } };
  }

  /* ---------- descriptive ---------- */
  function freq(view, code, ids) {
    ids = ids || view.ids;
    var valid = [], pos = [];
    ids.forEach(function (id) { var v = view.val(id, code); if (v === 0 || v === 1) { valid.push(id); if (v === 1) pos.push(id); } });
    return { code: code, frequency: pos.length, validN: valid.length, percent: valid.length ? 100 * pos.length / valid.length : null, ids: pos };
  }
  function coverage(view, dimId, ids) {
    ids = ids || view.ids;
    var d = view.dim(dimId), pos = [], none = [], unk = [];
    ids.forEach(function (id) {
      var vals = d.codes.filter(function (c) { return !view.isDraft(c); }).map(function (c) { return view.val(id, c); });
      if (vals.some(function (v) { return v === 1; })) pos.push(id);
      else if (vals.every(function (v) { return v === 0; })) none.push(id);
      else unk.push(id);
    });
    var vn = pos.length + none.length;
    return { dim: dimId, positive: pos, none: none, unknown: unk, validN: vn, percent: vn ? 100 * pos.length / vn : null };
  }

  /* ---------- association ---------- */
  function pair(view, a, b, ids) {
    ids = ids || view.ids;
    var n11 = 0, n10 = 0, n01 = 0, n00 = 0, sup = [], ex = [];
    ids.forEach(function (id) {
      var x = view.val(id, a), y = view.val(id, b);
      if ((x !== 0 && x !== 1) || (y !== 0 && y !== 1)) { ex.push(id); return; }
      if (x && y) { n11++; sup.push(id); } else if (x) n10++; else if (y) n01++; else n00++;
    });
    var un = n11 + n10 + n01;
    return { a: a, b: b, n11: n11, n10: n10, n01: n01, n00: n00, validN: n11 + n10 + n01 + n00, count: n11,
      jaccard: un ? n11 / un : null, pBA: (n11 + n10) ? n11 / (n11 + n10) : null, pAB: (n11 + n01) ? n11 / (n11 + n01) : null, ids: sup, excluded: ex };
  }
  function matrix(view, dimA, dimB, ids) {
    var A = view.dim(dimA).codes, B = view.dim(dimB).codes;
    return { rows: A, cols: B, cells: A.map(function (a) { return B.map(function (b) { return pair(view, a, b, ids); }); }) };
  }

  /* ---------- bipartite network ---------- */
  function network(view, dimA, dimB, minSupport, weightMode, ids) {
    var A = view.dim(dimA).codes, B = view.dim(dimB).codes;
    var nodes = {}, edges = [], allPos = 0, total = 0;
    A.concat(B).forEach(function (c) { var f = freq(view, c, ids); nodes[c] = { code: c, side: A.indexOf(c) >= 0 ? 0 : 1, frequency: f.frequency, degree: 0, strength: 0 }; });
    A.forEach(function (a) {
      B.forEach(function (b) {
        var p = pair(view, a, b, ids);
        if (p.count > 0) allPos++;
        if (p.count > 0 && p.count >= minSupport) {
          var w = weightMode === 'jaccard' ? (p.jaccard || 0) : p.count;
          edges.push({ a: a, b: b, count: p.count, jaccard: p.jaccard, weight: w, ids: p.ids });
          nodes[a].degree++; nodes[b].degree++; nodes[a].strength += w; nodes[b].strength += w; total += w;
        }
      });
    });
    var maxCount = 0;
    A.forEach(function (a) { B.forEach(function (b) { maxCount = Math.max(maxCount, pair(view, a, b, ids).count); }); });
    return { left: A, right: B, nodes: nodes, edges: edges, density: (A.length * B.length) ? edges.length / (A.length * B.length) : null, totalWeight: total, allPositive: allPos, maxCount: maxCount };
  }

  /* ---------- sankey ---------- */
  var NONE = 'No included positive code', UNK = 'Unknown / incomplete', NAP = 'Not applicable';
  function layerSet(view, id, dimId) {
    var d = view.dim(dimId), pos = [], anyUnk = false, allNA = true;
    d.codes.forEach(function (c) {
      var v = view.val(id, c);
      if (v === 1) pos.push(c);
      if (v !== 0 && v !== 1) anyUnk = true;
      if (!view.isDraft(c) && (view.naZero || view_status(view, id, c) !== 'not_applicable')) allNA = false;
    });
    if (pos.length) return { codes: pos, incomplete: anyUnk };
    if (allNA) return { codes: [NAP], incomplete: false };
    if (anyUnk) return { codes: [UNK], incomplete: true };
    return { codes: [NONE], incomplete: false };
  }
  function view_status(view, id, c) { return view._ds.byId[id].codes[c] ? view._ds.byId[id].codes[c].status : null; }
  function sankey(view, layers, mode, ids) {
    ids = ids || view.ids;
    var nodes = {}, links = {}, contrib = [], incomplete = [];
    ids.forEach(function (id) {
      var sets = layers.map(function (l) { return layerSet(view, id, l); });
      if (sets.some(function (s) { return s.incomplete; })) incomplete.push(id);
      var C = sets.map(function (s) { return s.codes; });
      var nPaths = C.reduce(function (p, c) { return p * c.length; }, 1);
      var pathW = mode === 'full' ? 1 : 1 / nPaths;
      // node weight = sum over paths through node = pathW * (nPaths / |C_k|)
      C.forEach(function (cs, k) {
        cs.forEach(function (c) {
          var key = k + '|' + c, w = pathW * nPaths / cs.length;
          var n = nodes[key] = nodes[key] || { key: key, layer: k, code: c, weight: 0, ids: [] };
          n.weight += w; n.ids.push(id);
        });
      });
      for (var k = 0; k < C.length - 1; k++) {
        C[k].forEach(function (a) {
          C[k + 1].forEach(function (b) {
            var key = k + '|' + a + '>' + b, w = pathW * nPaths / (C[k].length * C[k + 1].length);
            var l = links[key] = links[key] || { key: key, layer: k, source: k + '|' + a, target: (k + 1) + '|' + b, weight: 0, ids: [] };
            l.weight += w; l.ids.push(id);
          });
        });
      }
      contrib.push({ id: id, sets: C, paths: nPaths, weight: mode === 'full' ? nPaths : 1 });
    });
    var nodeArr = Object.keys(nodes).map(function (k) { return nodes[k]; });
    var linkArr = Object.keys(links).map(function (k) { return links[k]; });
    // conservation check
    var ok = true, eps = 1e-9;
    nodeArr.forEach(function (n) {
      var inn = linkArr.filter(function (l) { return l.target === n.key; }).reduce(function (s, l) { return s + l.weight; }, 0);
      var out = linkArr.filter(function (l) { return l.source === n.key; }).reduce(function (s, l) { return s + l.weight; }, 0);
      if (n.layer > 0 && Math.abs(inn - n.weight) > eps) ok = false;
      if (n.layer < layers.length - 1 && Math.abs(out - n.weight) > eps) ok = false;
    });
    var layerTotals = layers.map(function (_, k) { return nodeArr.filter(function (n) { return n.layer === k; }).reduce(function (s, n) { return s + n.weight; }, 0); });
    return { layers: layers, mode: mode, nodes: nodeArr, links: linkArr, contributions: contrib, conserved: ok, layerTotals: layerTotals, incomplete: incomplete };
  }
  function configurations(view, layers, ids) {
    ids = ids || view.ids;
    var groups = {};
    ids.forEach(function (id) {
      var sig = layers.map(function (l) { return layerSet(view, id, l).codes.slice().sort().join(' + '); });
      var key = sig.join(' | ');
      (groups[key] = groups[key] || { signature: sig, ids: [] }).ids.push(id);
    });
    return Object.keys(groups).map(function (k) { return groups[k]; }).sort(function (a, b) { return b.ids.length - a.ids.length || a.signature.join().localeCompare(b.signature.join()); });
  }

  /* ---------- sensitivity ---------- */
  function loo(view, a, b, ids) {
    ids = ids || view.ids;
    var base = pair(view, a, b, ids);
    var runs = ids.map(function (rm) {
      var p = pair(view, a, b, ids.filter(function (x) { return x !== rm; }));
      return { removed: rm, count: p.count, jaccard: p.jaccard, validN: p.validN };
    });
    var js = runs.filter(function (r) { return r.jaccard !== null; });
    var min = null, max = null;
    js.forEach(function (r) { if (!min || r.jaccard < min.jaccard) min = r; if (!max || r.jaccard > max.jaccard) max = r; });
    return { base: base, runs: runs, min: min, max: max, undefinedRuns: runs.length - js.length };
  }

  root.Engine = { DIMS: DIMS, CORE: CORE, DIM_OF: DIM_OF, OTHERS: OTHERS, SL: SL, NONE: NONE, UNK: UNK, NAP: NAP,
    parseWorkbook: parseWorkbook, buildDataset: buildDataset, landscapeCounts: landscapeCounts,
    makeView: function (ds, st) { var v = makeView(ds, st); v._ds = ds; return v; },
    freq: freq, coverage: coverage, pair: pair, matrix: matrix, network: network, sankey: sankey, configurations: configurations, loo: loo };
})(typeof window !== 'undefined' ? window : globalThis);
