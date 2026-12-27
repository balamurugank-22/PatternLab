/* ==========================================================
   PatternLab — Main Application Engine
   Synchronized visualizer, Formula Lab, and Interview Quiz
   ========================================================== */
(function (global) {
  'use strict';

  const PL = global.PATTERN_LAB;
  const PATTERNS = PL.patterns;
  const QUIZ_BANK = global.PATTERN_LAB_QUIZ || [];

  const STORAGE_KEYS = {
    theme: 'patternlab_theme_v1',
    mastered: 'patternlab_mastered_v1',
    lang: 'patternlab_lang_v1',
    quizStats: 'patternlab_quiz_stats_v1'
  };

  const LANG_ORDER = ['python', 'java', 'cpp', 'c', 'js'];

  const state = {
    mode: 'visualize',
    diffFilter: 'all',
    catFilter: 'all',
    search: '',
    currentId: PATTERNS[0] ? PATTERNS[0].id : '',
    n: 5,
    symbol: '*',
    word: 'PROGRAM',
    lang: PL.loadJSON(STORAGE_KEYS.lang, 'python'),
    showIndices: true,
    showSpaces: true,
    showGrid: true,
    activeTab: 'code',
    mastered: new Set(PL.loadJSON(STORAGE_KEYS.mastered, [])),
    trace: null,
    stepIdx: 0,
    playing: false,
    timer: null,
    cellElements: new Map(),
    miniCache: new Map(),

    // Formula Lab
    lab: { n: 5, a: -1, b: 4, c: 2, d: 1, hollow: false, fill: 'star' },

    // Quiz
    quiz: {
      order: [],
      pos: 0,
      answered: false,
      stats: PL.loadJSON(STORAGE_KEYS.quizStats, { correct: 0, total: 0, streak: 0 })
    }
  };

  // Shorthand DOM getter
  const $ = id => document.getElementById(id);

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2100);
  }

  function currentPattern() {
    return PATTERNS.find(p => p.id === state.currentId) || PATTERNS[0];
  }

  function filteredPatterns() {
    const q = state.search.trim().toLowerCase();
    return PATTERNS.filter(p => {
      if (state.diffFilter !== 'all' && p.difficulty !== state.diffFilter) return false;
      if (state.catFilter !== 'all' && p.category !== state.catFilter) return false;
      if (q) {
        const hay = [p.title, p.category, p.difficulty, p.description].concat(p.companies).join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  /* ===================== THEME ===================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    PL.saveJSON(STORAGE_KEYS.theme, theme);
    $('themeIconSun').style.display = theme === 'dark' ? '' : 'none';
    $('themeIconMoon').style.display = theme === 'light' ? '' : 'none';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0c1018' : '#ffffff');
  }

  /* ===================== PROGRESS ===================== */
  function updateProgress() {
    const total = PATTERNS.length;
    const done = state.mastered.size;
    $('progressLabel').textContent = `${done} / ${total}`;
    const circ = 2 * Math.PI * 9;
    const offset = circ * (1 - (total ? done / total : 0));
    $('progressRing').style.strokeDashoffset = String(offset.toFixed(2));
  }

  /* ===================== SIDEBAR CATALOG ===================== */
  function renderSidebar() {
    const listEl = $('patternList');
    const items = filteredPatterns();
    if (!items.length) {
      listEl.innerHTML = '<div class="empty-list">No patterns match your filter.<br/>Try clearing the search box.</div>';
      return;
    }

    const groups = [
      { key: 'basic', label: 'Basic · Fundamentals' },
      { key: 'intermediate', label: 'Intermediate · Symmetry' },
      { key: 'hard', label: 'Hard · Interview Classics' }
    ];

    let html = '';
    groups.forEach(g => {
      const subset = items.filter(p => p.difficulty === g.key);
      if (!subset.length) return;
      html += `<div class="list-section-label"><span>${g.label}</span><span>${subset.length}</span></div>`;
      subset.forEach(p => {
        if (!state.miniCache.has(p.id)) {
          state.miniCache.set(p.id, PL.makeMiniPreview(p));
        }
        const mini = PL.escHtml(state.miniCache.get(p.id));
        const active = p.id === state.currentId ? ' active' : '';
        const mastered = state.mastered.has(p.id) ? ' mastered' : '';
        html += `
          <button class="pattern-item${active}${mastered}" data-id="${p.id}" type="button">
            <div class="mini-preview" aria-hidden="true">${mini}</div>
            <div class="item-body">
              <div class="item-title">${PL.escHtml(p.title)}</div>
              <div class="item-meta">
                <span class="diff-dot ${p.difficulty}"></span>
                <span>${p.category}</span>
                <span>·</span>
                <span>${PL.escHtml(p.companies[0] || '')}</span>
              </div>
            </div>
            <svg class="item-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </button>`;
      });
    });

    listEl.innerHTML = html;
    listEl.querySelectorAll('.pattern-item').forEach(btn => {
      btn.addEventListener('click', () => {
        selectPattern(btn.dataset.id);
        closeMobileSidebar();
      });
    });
  }

  function closeMobileSidebar() {
    $('sidebar').classList.remove('open');
    const dsaSide = $('dsaSideCard');
    if (dsaSide) dsaSide.classList.remove('open');
    $('sidebarBackdrop').classList.remove('open');
  }

  function computeResponsiveCellSize(cols, baseSize, minSize, idxCols, wrapEl) {
    const gap = 4;
    const w = wrapEl && wrapEl.clientWidth ? wrapEl.clientWidth - 20 : window.innerWidth - 52;
    if (w <= 0) return baseSize;
    const extra = idxCols ? 24 + gap : 0;
    const fitted = Math.floor((w - extra - (cols - 1) * gap) / Math.max(1, cols));
    return Math.max(minSize, Math.min(baseSize, fitted));
  }

  /* ===================== PATTERN SELECTION ===================== */
  function selectPattern(id, keepPlaying) {
    stopPlayback();
    state.currentId = id;
    const p = currentPattern();

    // Update header metadata
    $('patternTitle').textContent = p.title;
    const diffBadge = $('patternDiffBadge');
    diffBadge.textContent = p.difficulty;
    diffBadge.className = 'diff-badge ' + p.difficulty;
    $('patternCatBadge').textContent = p.category.charAt(0).toUpperCase() + p.category.slice(1);
    $('patternDesc').textContent = p.description;
    $('patternTime').textContent = p.time;
    $('patternSpace').textContent = p.space;
    $('patternCompanies').innerHTML = p.companies
      .map(c => `<span class="company-chip">${PL.escHtml(c)}</span>`)
      .join('');

    $('symbolControl').style.display = p.supportsSymbol ? '' : 'none';
    $('wordControl').style.display = p.supportsWord ? '' : 'none';
    $('sizeSlider').closest('.control-item').style.display = p.supportsWord ? 'none' : '';
    if (p.supportsWord) {
      $('wordInput').value = state.word;
    }
    $('keyFormula').textContent = p.formula;
    $('tableFormula').textContent = p.formula;

    // Notes tab
    $('noteQuestion').textContent = p.notes.question;
    $('noteSteps').innerHTML = p.notes.steps.map(s => `<li>${PL.escHtml(s)}</li>`).join('');
    $('noteMistake').textContent = p.notes.mistake;
    $('noteFollowup').textContent = p.notes.followup;

    // Mastered button state
    updateMasterBtn();

    // Generate fresh trace & build grid
    rebuildTrace(true);
    renderCode();
    renderRowTable();
    renderSidebar();
    if (keepPlaying) startPlayback();
  }

  function updateMasterBtn() {
    const isDone = state.mastered.has(state.currentId);
    const btn = $('masterBtn');
    btn.classList.toggle('active', isDone);
    $('masterBtnLabel').textContent = isDone ? 'Mastered ✓' : 'Mark Mastered';
  }

  /* ===================== TRACE & GRID ===================== */
  function rebuildTrace(jumpToEnd) {
    stopPlayback();
    const p = currentPattern();
    state.trace = p.trace(state.n, state.symbol, state.word);
    $('dimNote').textContent = state.trace.dimNote || '';
    $('tableN').textContent = String(state.n);

    buildGridDOM();
    renderRowTable();

    const maxStep = Math.max(0, state.trace.steps.length - 1);
    const scrubber = $('stepScrubber');
    scrubber.max = String(maxStep);

    // Jump to end immediately when browsing so students see the full shape right away,
    // and can click Play (auto-restarts from 0!) or Reset / Step Forward to animate!
    if (jumpToEnd) {
      applyStep(maxStep, false);
    } else {
      applyStep(0, false);
    }
  }

  function buildGridDOM() {
    const gridEl = $('patternGrid');
    gridEl.innerHTML = '';
    state.cellElements.clear();

    const { rows, cols } = state.trace;
    const maxDim = Math.max(rows, cols);
    const baseSize = maxDim <= 5 ? 42 : maxDim <= 7 ? 36 : maxDim <= 9 ? 31 : maxDim <= 13 ? 25 : 21;
    const hasIdx = state.showIndices;
    const wrapEl = gridEl.parentElement;
    const cellSize = computeResponsiveCellSize(cols, baseSize, 19, hasIdx, wrapEl);
    const cellFont = Math.max(10, Math.min(17, Math.round(cellSize * 0.42)));

    gridEl.style.setProperty('--cell-size', cellSize + 'px');
    gridEl.style.setProperty('--cell-font', cellFont + 'px');
    gridEl.classList.toggle('no-grid', !state.showGrid);

    gridEl.style.gridTemplateColumns = (hasIdx ? '24px ' : '') + `repeat(${cols}, ${cellSize}px)`;

    if (hasIdx) {
      const corner = document.createElement('div');
      corner.className = 'pg-hdr';
      corner.textContent = 'i\\j';
      gridEl.appendChild(corner);
      for (let c = 0; c < cols; c++) {
        const h = document.createElement('div');
        h.className = 'pg-hdr';
        h.dataset.colHdr = String(c);
        h.textContent = String(c);
        gridEl.appendChild(h);
      }
    }

    for (let r = 0; r < rows; r++) {
      if (hasIdx) {
        const rh = document.createElement('div');
        rh.className = 'pg-hdr';
        rh.dataset.rowHdr = String(r);
        rh.textContent = String(r);
        gridEl.appendChild(rh);
      }
      for (let c = 0; c < cols; c++) {
        const cell = document.createElement('div');
        cell.className = 'pg-cell';
        cell.dataset.r = String(r);
        cell.dataset.c = String(c);
        cell.addEventListener('mouseenter', () => inspectCell(r, c));
        cell.addEventListener('click', () => inspectCell(r, c));
        gridEl.appendChild(cell);
        state.cellElements.set(`${r},${c}`, cell);
      }
    }
  }

  function inspectCell(r, c) {
    const info = state.trace && state.trace.grid[r] && state.trace.grid[r][c];
    const target = $('inspectorContent');
    if (!info) {
      target.innerHTML = `Cell <code>(${r}, ${c})</code> — unused cell outside printed shape.`;
      return;
    }
    const label = info.kind === 'space' ? 'space (·)' : info.kind === 'skip' ? 'hollow skip' : `'${PL.escHtml(info.char)}'`;
    target.innerHTML = `<code>(${r}, ${c})</code> → <strong>${label}</strong> · ${PL.escHtml(info.reason)}`;
  }

  function applyStep(idx, animate) {
    if (!state.trace) return;
    const steps = state.trace.steps;
    const clamped = Math.max(0, Math.min(idx, steps.length - 1));
    state.stepIdx = clamped;
    const cur = steps[clamped];

    // Clear all cell states quickly and replay up to clamped
    state.cellElements.forEach(el => {
      el.className = 'pg-cell';
      el.textContent = '';
    });

    for (let k = 0; k <= clamped; k++) {
      const s = steps[k];
      if (s.kind === 'meta' || s.kind === 'done') continue;
      const el = state.cellElements.get(`${s.row},${s.col}`);
      if (!el) continue;
      el.classList.add('revealed', s.kind);
      if (s.kind === 'space' && !state.showSpaces) {
        el.classList.add('hide-dots');
      }
      el.textContent = s.kind === 'skip' ? '' : s.char;
    }

    // Highlight active row & current cell
    if (cur && cur.kind !== 'done') {
      const activeRow = cur.row;
      for (let c = 0; c < state.trace.cols; c++) {
        const el = state.cellElements.get(`${activeRow},${c}`);
        if (el) el.classList.add('active-row');
      }
      const curEl = state.cellElements.get(`${cur.row},${cur.col}`);
      if (curEl) {
        curEl.classList.add('current');
        if (animate) curEl.classList.add('pop');
      }
    }

    // Axis header highlights
    document.querySelectorAll('#patternGrid .pg-hdr').forEach(h => h.classList.remove('active-axis'));
    if (cur && cur.kind !== 'done') {
      const rh = document.querySelector(`#patternGrid .pg-hdr[data-row-hdr="${cur.row}"]`);
      const ch = document.querySelector(`#patternGrid .pg-hdr[data-col-hdr="${cur.col}"]`);
      if (rh) rh.classList.add('active-axis');
      if (ch) ch.classList.add('active-axis');
    }

    // Row table highlight
    document.querySelectorAll('#rowTableBody tr').forEach(tr => tr.classList.remove('active-row-tr'));
    if (cur && cur.kind !== 'done') {
      const tr = document.querySelector(`#rowTableBody tr[data-row="${cur.row}"]`);
      if (tr) tr.classList.add('active-row-tr');
    }

    // Narrator & progress
    $('narratorText').textContent = cur ? cur.explain : '';
    const dot = $('narratorDot');
    dot.className = 'narrator-dot';
    if (cur) {
      if (cur.kind === 'space') dot.classList.add('space');
      else if (cur.kind === 'skip') dot.classList.add('skip');
      else if (cur.kind === 'done') dot.classList.add('done');
      else if (cur.role === 'outer' || cur.role === 'newline') dot.classList.add('outer');
    }
    $('stepCounter').textContent = `${clamped + 1} / ${steps.length}`;
    $('stepScrubber').value = String(clamped);

    // Partial or full stdout
    if (cur && cur.kind === 'done') {
      $('stdoutPre').textContent = state.trace.stdout;
    } else {
      $('stdoutPre').textContent = buildPartialStdout(clamped);
    }

    // Sync code highlight & variables
    highlightCodeLine(cur ? cur.role : null);
    renderVars(cur ? cur.vars : {});
  }

  function buildPartialStdout(uptoIdx) {
    const { rows, cols, steps } = state.trace;
    const p = currentPattern();
    // For spiral/matrix/padded-number patterns, show partial row buffer neatly
    const gridBuf = Array.from({ length: rows }, () => Array(cols).fill(null));
    let maxRow = 0;
    for (let k = 0; k <= uptoIdx; k++) {
      const s = steps[k];
      if (s.kind === 'meta' || s.kind === 'done') continue;
      if (s.row >= 0 && s.row < rows && s.col >= 0 && s.col < cols) {
        gridBuf[s.row][s.col] = s;
        if (s.row > maxRow) maxRow = s.row;
      }
    }
    const useSpaceSep = [
      'concentric-square', 'spiral-matrix', 'snake-matrix', 'diagonal-matrix',
      'floyds-triangle', 'reverse-floyds-triangle', 'binary-triangle',
      'alpha-triangle', 'continuous-alpha-triangle', 'reverse-start-alpha',
      'k-shape-alpha', 'fibonacci-triangle'
    ].includes(p.id);
    const lines = [];
    for (let r = 0; r <= maxRow; r++) {
      const parts = [];
      for (let c = 0; c < cols; c++) {
        const cell = gridBuf[r][c];
        if (!cell) {
          if (useSpaceSep) parts.push(' ');
          else parts.push(' ');
        } else if (cell.kind === 'space' || cell.kind === 'skip') {
          parts.push(' ');
        } else {
          parts.push(cell.char);
        }
      }
      lines.push((useSpaceSep ? parts.join(' ') : parts.join('')).replace(/\s+$/, ''));
    }
    return lines.join('\n');
  }

  /* ===================== PLAYBACK ===================== */
  function startPlayback() {
    if (!state.trace) return;
    if (state.stepIdx >= state.trace.steps.length - 1) {
      state.stepIdx = 0;
      applyStep(0, false);
    }
    state.playing = true;
    $('playIcon').style.display = 'none';
    $('pauseIcon').style.display = '';
    $('playLabel').textContent = 'Pause';

    const delay = Number($('speedSelect').value) || 240;
    clearInterval(state.timer);
    state.timer = setInterval(() => {
      if (state.stepIdx < state.trace.steps.length - 1) {
        applyStep(state.stepIdx + 1, true);
      } else {
        stopPlayback();
      }
    }, delay);
  }

  function stopPlayback() {
    state.playing = false;
    clearInterval(state.timer);
    state.timer = null;
    $('playIcon').style.display = '';
    $('pauseIcon').style.display = 'none';
    $('playLabel').textContent = 'Play';
  }

  function togglePlayback() {
    if (state.playing) stopPlayback();
    else startPlayback();
  }

  /* ===================== CODE VIEW ===================== */
  function renderCode() {
    const p = currentPattern();
    const lang = state.lang;
    const raw = p.code[lang] || p.code.python;
    const lines = raw.split('\n');
    const html = lines.map((line, i) => `
      <div class="code-line" data-line="${i + 1}">
        <span class="line-num">${i + 1}</span>
        <span class="line-code">${PL.highlightLine(line, lang)}</span>
      </div>`).join('');
    $('codeView').innerHTML = html;

    document.querySelectorAll('#langTabs .lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  function highlightCodeLine(role) {
    document.querySelectorAll('#codeView .code-line').forEach(el => el.classList.remove('active-line'));
    if (!role || role === 'done') return;
    const p = currentPattern();
    const map = p.lineMap && p.lineMap[state.lang];
    if (!map) return;
    const target = map[role] || map.print || map.outer;
    if (!target) return;
    const el = document.querySelector(`#codeView .code-line[data-line="${target}"]`);
    if (el) {
      el.classList.add('active-line');
      const container = $('codeView');
      if (container) {
        const cRect = container.getBoundingClientRect();
        const eRect = el.getBoundingClientRect();
        const top = eRect.top - cRect.top + container.scrollTop;
        const bottom = top + eRect.height;
        if (top < container.scrollTop) container.scrollTop = Math.max(0, top - 8);
        else if (bottom > container.scrollTop + container.clientHeight) container.scrollTop = bottom - container.clientHeight + 8;
      }
    }
  }

  function renderVars(vars) {
    const keys = Object.keys(vars || {});
    if (!keys.length) {
      $('varsGrid').innerHTML = `<span class="var-chip"><span class="vn">n</span>=<span class="vv">${state.n}</span></span><span class="var-chip bool-true"><span class="vn">status</span>=<span class="vv">done</span></span>`;
      return;
    }
    $('varsGrid').innerHTML = keys.map(k => {
      const v = vars[k];
      const cls = v === true ? ' bool-true' : v === false ? ' bool-false' : '';
      return `<span class="var-chip${cls}"><span class="vn">${PL.escHtml(k)}</span>=<span class="vv">${PL.escHtml(String(v))}</span></span>`;
    }).join('');
  }

  /* ===================== ROW TABLE ===================== */
  function renderRowTable() {
    const body = $('rowTableBody');
    const summary = (state.trace && state.trace.rowSummary) || [];
    body.innerHTML = summary.map(r => `
      <tr data-row="${r.i}">
        <td>${r.i}</td>
        <td>${r.spaces}</td>
        <td>${r.chars}</td>
        <td class="preview-td">${PL.escHtml(r.preview.replace(/ /g, '·'))}</td>
      </tr>`).join('');
  }

  /* ===================== FORMULA LAB ===================== */
  const LAB_PRESETS = {
    right:    { a: 0, b: 0, c: 1, d: 1, hollow: false, fill: 'star' },
    inverted: { a: 0, b: 0, c: -1, d: 5, hollow: false, fill: 'star' },
    pyramid:  { a: -1, b: 4, c: 2, d: 1, hollow: false, fill: 'star' },
    rhombus:  { a: -1, b: 4, c: 0, d: 5, hollow: false, fill: 'star' },
    mirror:   { a: -1, b: 4, c: 1, d: 1, hollow: false, fill: 'star' }
  };

  function syncLabInputs() {
    const L = state.lab;
    $('labN').value = L.n; $('labNVal').textContent = L.n;
    $('labSpaceA').value = L.a; $('labSpaceAVal').textContent = L.a;
    $('labSpaceB').value = L.b; $('labSpaceBVal').textContent = L.b;
    $('labCharC').value = L.c; $('labCharCVal').textContent = L.c;
    $('labCharD').value = L.d; $('labCharDVal').textContent = L.d;
    $('labHollow').checked = L.hollow;
    document.querySelectorAll('#labFillRule .filter-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.fill === L.fill);
    });
  }

  function formatLinEq(slope, base, label) {
    const sPart = slope === 0 ? '' : (slope === 1 ? 'i' : slope === -1 ? '-i' : `${slope}*i`);
    if (!sPart) return `${label}(i) = ${base}`;
    if (base === 0) return `${label}(i) = ${sPart}`;
    return `${label}(i) = ${base} ${slope > 0 ? '+' : '-'} ${Math.abs(slope) === 1 ? 'i' : Math.abs(slope) + '*i'}`;
  }

  function renderFormulaLab() {
    const L = state.lab;
    const spEq = formatLinEq(L.a, L.b, 'spaces');
    const chEq = formatLinEq(L.c, L.d, 'chars');
    $('labSpaceEq').textContent = spEq;
    $('labCharEq').textContent = chEq;

    const rowsData = [];
    let maxW = 1;
    for (let i = 0; i < L.n; i++) {
      const sp = Math.max(0, L.a * i + L.b);
      const ch = Math.max(0, L.c * i + L.d);
      rowsData.push({ i, sp, ch });
      maxW = Math.max(maxW, sp + ch);
    }

    const gridEl = $('labGrid');
    gridEl.innerHTML = '';
    const baseSize = maxW <= 7 ? 36 : maxW <= 11 ? 28 : maxW <= 16 ? 22 : 18;
    const cellSize = computeResponsiveCellSize(maxW, baseSize, 17, false, gridEl.parentElement);
    gridEl.style.setProperty('--cell-size', cellSize + 'px');
    gridEl.style.setProperty('--cell-font', Math.max(10, Math.round(cellSize * 0.45)) + 'px');
    gridEl.style.gridTemplateColumns = `repeat(${maxW}, ${cellSize}px)`;

    const tableRows = [];
    rowsData.forEach(({ i, sp, ch }) => {
      let preview = '';
      for (let c = 0; c < maxW; c++) {
        const el = document.createElement('div');
        el.className = 'pg-cell';
        if (c < sp) {
          el.classList.add('revealed', 'space');
          el.textContent = '·';
          preview += '·';
        } else if (c < sp + ch) {
          const j = c - sp;
          const onEdge = !L.hollow || i === 0 || i === L.n - 1 || j === 0 || j === ch - 1;
          if (!onEdge) {
            el.classList.add('revealed', 'skip');
            preview += '·';
          } else {
            let val = '*';
            let kind = 'star';
            if (L.fill === 'j') { val = String(j + 1); kind = 'num'; }
            else if (L.fill === 'i') { val = String(i + 1); kind = 'num'; }
            else if (L.fill === 'alpha') { val = String.fromCharCode(65 + (j % 26)); kind = 'alpha'; }
            else if (L.fill === 'binary') { val = String((i + j) % 2); kind = (i + j) % 2 ? 'num' : 'alpha'; }
            el.classList.add('revealed', kind);
            el.textContent = val;
            preview += val;
          }
        }
        gridEl.appendChild(el);
      }
      tableRows.push(`<tr><td>${i}</td><td>${sp}</td><td>${ch}</td><td class="preview-td">${PL.escHtml(preview)}</td></tr>`);
    });

    $('labTableBody').innerHTML = tableRows.join('');
    $('labDimensions').textContent = `${L.n} rows × max ${maxW} cols`;

    const expr = L.fill === 'star' ? '"*"'
      : L.fill === 'j' ? 'str(j + 1)'
      : L.fill === 'i' ? 'str(i + 1)'
      : L.fill === 'alpha' ? 'chr(65 + j)'
      : 'str((i + j) % 2)';

    const hollowLine = L.hollow
      ? `        if i in (0, ${L.n - 1}) or j in (0, chars - 1):\n            print(${expr}, end="")\n        else:\n            print(" ", end="")`
      : `        print(${expr}, end="")`;

    const pyCode = [
      `n = ${L.n}`,
      `for i in range(n):`,
      `    spaces = max(0, ${spEq.split('= ')[1]})`,
      `    chars = max(0, ${chEq.split('= ')[1]})`,
      `    print(" " * spaces, end="")`,
      `    for j in range(chars):`,
      hollowLine,
      `    print()`
    ].join('\n');
    $('labCode').textContent = pyCode;
  }

  /* ===================== QUIZ MODE ===================== */
  function shuffleQuiz() {
    state.quiz.order = QUIZ_BANK.map((_, i) => i).sort(() => Math.random() - 0.5);
    state.quiz.pos = 0;
    state.quiz.answered = false;
    renderQuizQuestion();
    renderQuizStats();
  }

  function renderQuizStats() {
    const s = state.quiz.stats;
    $('quizScore').textContent = `${s.correct} / ${s.total}`;
    $('quizStreak').textContent = `${s.streak} 🔥`;
    $('quizAccuracy').textContent = s.total ? Math.round((s.correct / s.total) * 100) + '%' : '—';
  }

  function renderQuizQuestion() {
    if (!QUIZ_BANK.length) return;
    if (!state.quiz.order.length) shuffleQuiz();
    const qIdx = state.quiz.order[state.quiz.pos];
    const q = QUIZ_BANK[qIdx];
    state.quiz.answered = false;

    $('quizTag').textContent = q.tag;
    const diff = $('quizDiff');
    diff.textContent = q.diff;
    diff.className = 'diff-badge ' + q.diff;
    $('quizCount').textContent = `Question ${state.quiz.pos + 1} of ${state.quiz.order.length}`;
    $('quizQuestion').textContent = q.question;
    $('quizPromptPre').textContent = q.prompt;
    $('quizFeedback').style.display = 'none';
    $('quizNextBtn').disabled = true;

    const optEl = $('quizOptions');
    optEl.innerHTML = q.options.map((o, idx) =>
      `<button class="quiz-opt" data-idx="${idx}" type="button">${PL.escHtml(o)}</button>`
    ).join('');

    optEl.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => handleQuizAnswer(Number(btn.dataset.idx), q));
    });
  }

  function handleQuizAnswer(picked, q) {
    if (state.quiz.answered) return;
    state.quiz.answered = true;
    const isCorrect = picked === q.answer;

    state.quiz.stats.total++;
    if (isCorrect) {
      state.quiz.stats.correct++;
      state.quiz.stats.streak++;
      if (PL.burst) PL.burst(window.innerWidth * 0.5, window.innerHeight * 0.35);
    } else {
      state.quiz.stats.streak = 0;
    }
    PL.saveJSON(STORAGE_KEYS.quizStats, state.quiz.stats);
    renderQuizStats();

    document.querySelectorAll('#quizOptions .quiz-opt').forEach(btn => {
      const idx = Number(btn.dataset.idx);
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add('correct');
      else if (idx === picked && !isCorrect) btn.classList.add('wrong');
    });

    const fb = $('quizFeedback');
    fb.style.display = '';
    fb.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'wrong');
    $('quizFeedbackTitle').textContent = isCorrect ? 'Correct! Great interview intuition.' : 'Not quite — check the logic below:';
    $('quizFeedbackText').textContent = q.explain;
    $('quizNextBtn').disabled = false;
    $('quizNextBtn').textContent = state.quiz.pos >= state.quiz.order.length - 1 ? 'Start New Round ↻' : 'Next Question →';
  }

  /* ===================== MODE SWITCHING ===================== */
  function switchMode(mode) {
    stopPlayback();
    closeMobileSidebar();
    if (PL.dsaStop) PL.dsaStop();
    state.mode = mode;
    document.querySelectorAll('.mode-btn').forEach(btn => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    const toggleBtn = $('sidebarToggle');
    if (toggleBtn) {
      const hasCatalog = mode === 'visualize' || mode === 'dsa';
      toggleBtn.classList.toggle('hidden-for-mode', !hasCatalog);
      toggleBtn.setAttribute('aria-label', mode === 'dsa' ? 'Toggle DSA approaches list' : 'Toggle pattern list');
      toggleBtn.setAttribute('title', mode === 'dsa' ? 'Toggle DSA approaches' : 'Toggle pattern list');
    }
    const wrap = document.querySelector('.workspace-wrap');
    if (wrap) wrap.classList.toggle('hide-pattern-sidebar', mode !== 'visualize');
    document.querySelectorAll('.mode-view').forEach(v => v.classList.remove('active'));
    if (mode === 'visualize') {
      $('viewVisualize').classList.add('active');
      if (state.trace) {
        buildGridDOM();
        applyStep(state.stepIdx, false);
      }
    } else if (mode === 'dsa') $('viewDsa').classList.add('active');
    else if (mode === 'cheat') $('viewCheat').classList.add('active');
    else if (mode === 'formula') {
      $('viewFormula').classList.add('active');
      syncLabInputs();
      renderFormulaLab();
    } else if (mode === 'quiz') {
      $('viewQuiz').classList.add('active');
      if (!state.quiz.order.length) shuffleQuiz();
      else renderQuizStats();
    }
  }

  /* ===================== EVENT BINDING ===================== */
  function bindEvents() {
    // Theme toggle
    $('themeToggle').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });

    // Mode tabs
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => switchMode(btn.dataset.mode));
    });

    // Mobile sidebar & DSA drawer toggle
    $('sidebarToggle').addEventListener('click', () => {
      if (state.mode === 'dsa') {
        const dsaSide = $('dsaSideCard');
        const open = dsaSide && dsaSide.classList.toggle('open');
        $('sidebarBackdrop').classList.toggle('open', !!open);
      } else {
        const open = $('sidebar').classList.toggle('open');
        $('sidebarBackdrop').classList.toggle('open', open);
      }
    });
    const closeBtn = $('sidebarCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeMobileSidebar);
    $('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Refit pattern/lab grids cleanly on viewport resize or orientation change
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (state.mode === 'visualize' && state.trace) {
          buildGridDOM();
          applyStep(state.stepIdx, false);
        } else if (state.mode === 'formula') {
          renderFormulaLab();
        }
      }, 120);
    });

    // Search & Filters
    $('searchInput').addEventListener('input', e => {
      state.search = e.target.value;
      renderSidebar();
    });
    document.querySelectorAll('#difficultyFilters .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.diffFilter = btn.dataset.diff;
        document.querySelectorAll('#difficultyFilters .filter-pill').forEach(b => b.classList.toggle('active', b === btn));
        renderSidebar();
      });
    });
    document.querySelectorAll('#categoryFilters .cat-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.catFilter = btn.dataset.cat;
        document.querySelectorAll('#categoryFilters .cat-chip').forEach(b => b.classList.toggle('active', b === btn));
        renderSidebar();
      });
    });

    // Prev / Next / Mastered
    $('prevPatternBtn').addEventListener('click', () => {
      const idx = PATTERNS.findIndex(p => p.id === state.currentId);
      const prev = PATTERNS[(idx - 1 + PATTERNS.length) % PATTERNS.length];
      selectPattern(prev.id);
    });
    $('nextPatternBtn').addEventListener('click', () => {
      const idx = PATTERNS.findIndex(p => p.id === state.currentId);
      const next = PATTERNS[(idx + 1) % PATTERNS.length];
      selectPattern(next.id);
    });
    $('masterBtn').addEventListener('click', e => {
      if (state.mastered.has(state.currentId)) {
        state.mastered.delete(state.currentId);
        showToast('Removed from mastered list');
      } else {
        state.mastered.add(state.currentId);
        showToast('Pattern mastered! Keep going.');
        if (PL.burst) PL.burst(e.clientX, e.clientY);
      }
      PL.saveJSON(STORAGE_KEYS.mastered, Array.from(state.mastered));
      updateMasterBtn();
      updateProgress();
      renderSidebar();
    });

    // Size slider
    $('sizeSlider').addEventListener('input', e => {
      state.n = Number(e.target.value);
      $('sizeValue').textContent = String(state.n);
      rebuildTrace(true);
    });

    // Symbol picker
    document.querySelectorAll('#symbolPicker .sym-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.symbol = btn.dataset.sym;
        document.querySelectorAll('#symbolPicker .sym-btn').forEach(b => b.classList.toggle('active', b === btn));
        rebuildTrace(true);
      });
    });

    // Custom word input (Zoho String X-Pattern)
    $('wordInput').addEventListener('input', e => {
      state.word = e.target.value.toUpperCase();
      rebuildTrace(true);
    });

    // Visual toggles
    $('toggleIndices').addEventListener('click', e => {
      state.showIndices = !state.showIndices;
      e.currentTarget.classList.toggle('active', state.showIndices);
      buildGridDOM();
      applyStep(state.stepIdx, false);
    });
    $('toggleSpaces').addEventListener('click', e => {
      state.showSpaces = !state.showSpaces;
      e.currentTarget.classList.toggle('active', state.showSpaces);
      applyStep(state.stepIdx, false);
    });
    $('toggleGrid').addEventListener('click', e => {
      state.showGrid = !state.showGrid;
      e.currentTarget.classList.toggle('active', state.showGrid);
      $('patternGrid').classList.toggle('no-grid', !state.showGrid);
    });

    // Transport controls
    $('btnReset').addEventListener('click', () => { stopPlayback(); applyStep(0, false); });
    $('btnPrevStep').addEventListener('click', () => { stopPlayback(); applyStep(state.stepIdx - 1, false); });
    $('btnPlay').addEventListener('click', togglePlayback);
    $('btnNextStep').addEventListener('click', () => { stopPlayback(); applyStep(state.stepIdx + 1, true); });
    $('btnEnd').addEventListener('click', () => { stopPlayback(); applyStep(state.trace.steps.length - 1, false); });
    $('stepScrubber').addEventListener('input', e => {
      stopPlayback();
      applyStep(Number(e.target.value), false);
    });
    $('speedSelect').addEventListener('change', () => {
      if (state.playing) startPlayback();
    });

    // Copy buttons
    $('copyOutputBtn').addEventListener('click', () => {
      PL.copyText($('stdoutPre').textContent).then(() => showToast('Output copied!'));
    });
    $('copyCodeBtn').addEventListener('click', () => {
      const p = currentPattern();
      PL.copyText(p.code[state.lang] || p.code.python).then(() => showToast(`${state.lang.toUpperCase()} code copied!`));
    });

    // Right panel tabs
    document.querySelectorAll('.panel-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.activeTab = tab.dataset.tab;
        document.querySelectorAll('.panel-tab').forEach(t => t.classList.toggle('active', t === tab));
        $('tabCode').classList.toggle('active', tab.dataset.tab === 'code');
        $('tabRows').classList.toggle('active', tab.dataset.tab === 'rows');
        $('tabNotes').classList.toggle('active', tab.dataset.tab === 'notes');
      });
    });

    // Language tabs
    document.querySelectorAll('#langTabs .lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        PL.saveJSON(STORAGE_KEYS.lang, state.lang);
        renderCode();
        const cur = state.trace && state.trace.steps[state.stepIdx];
        highlightCodeLine(cur ? cur.role : null);
      });
    });

    // Formula Lab controls
    const labMap = { labN: 'n', labSpaceA: 'a', labSpaceB: 'b', labCharC: 'c', labCharD: 'd' };
    Object.keys(labMap).forEach(id => {
      $(id).addEventListener('input', e => {
        const key = labMap[id];
        state.lab[key] = Number(e.target.value);
        $(id + 'Val').textContent = e.target.value;
        renderFormulaLab();
      });
    });
    $('labHollow').addEventListener('change', e => {
      state.lab.hollow = e.target.checked;
      renderFormulaLab();
    });
    document.querySelectorAll('#labFillRule .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.lab.fill = btn.dataset.fill;
        syncLabInputs();
        renderFormulaLab();
      });
    });
    document.querySelectorAll('.lab-presets .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = LAB_PRESETS[btn.dataset.preset];
        if (!preset) return;
        const n = state.lab.n;
        Object.assign(state.lab, preset);
        if (btn.dataset.preset === 'pyramid' || btn.dataset.preset === 'rhombus' || btn.dataset.preset === 'mirror') {
          state.lab.b = n - 1;
        }
        if (btn.dataset.preset === 'inverted' || btn.dataset.preset === 'rhombus') {
          state.lab.d = n;
        }
        syncLabInputs();
        renderFormulaLab();
      });
    });

    // Quiz controls
    $('quizNextBtn').addEventListener('click', () => {
      if (state.quiz.pos >= state.quiz.order.length - 1) {
        shuffleQuiz();
      } else {
        state.quiz.pos++;
        renderQuizQuestion();
      }
    });
    $('quizRestartBtn').addEventListener('click', shuffleQuiz);

    // Keyboard shortcuts in visualize mode
    document.addEventListener('keydown', e => {
      if (state.mode !== 'visualize') return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayback();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        stopPlayback();
        applyStep(state.stepIdx + 1, true);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        stopPlayback();
        applyStep(state.stepIdx - 1, false);
      } else if (e.key === 'r' || e.key === 'R') {
        stopPlayback();
        applyStep(0, false);
      } else if (e.key === 'l' || e.key === 'L') {
        const idx = (LANG_ORDER.indexOf(state.lang) + 1) % LANG_ORDER.length;
        state.lang = LANG_ORDER[idx];
        PL.saveJSON(STORAGE_KEYS.lang, state.lang);
        renderCode();
        const cur = state.trace && state.trace.steps[state.stepIdx];
        highlightCodeLine(cur ? cur.role : null);
        showToast(`Language: ${state.lang.toUpperCase()}`);
      }
    });
  }

  /* ===================== INIT ===================== */
  function init() {
    applyTheme(PL.loadJSON(STORAGE_KEYS.theme, 'dark'));
    updateProgress();
    bindEvents();
    if (PATTERNS.length) {
      selectPattern(PATTERNS[0].id);
    }
    if (PL.dsaInit) PL.dsaInit();
    if (PL.extrasInit) PL.extrasInit();
    syncLabInputs();
  }

  PL.selectPattern = selectPattern;
  PL.switchMode = switchMode;
  PL.showToast = showToast;
  PL.closeMobileDrawers = closeMobileSidebar;

  init();
})(window);
