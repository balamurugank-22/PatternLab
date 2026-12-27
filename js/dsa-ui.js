/* ==========================================================
   PatternLab — DSA Approaches Visualizer Controller
   Custom SVG / DOM renderers for all 14 interview paradigms
   ========================================================== */
(function (global) {
  'use strict';

  const PL = global.PATTERN_LAB;
  const DSA = global.PATTERN_LAB_DSA || [];
  const esc = PL.escHtml;

  const STORAGE_MASTERED = 'patternlab_dsa_mastered_v1';
  const STORAGE_LANG = 'patternlab_lang_v1';

  const state = {
    currentId: DSA[0] ? DSA[0].id : '',
    catFilter: 'all',
    search: '',
    lang: PL.loadJSON(STORAGE_LANG, 'python'),
    steps: [],
    stepIdx: 0,
    playing: false,
    timer: null,
    activeTab: 'code',
    mastered: new Set(PL.loadJSON(STORAGE_MASTERED, []))
  };

  const $ = id => document.getElementById(id);

  function current() {
    return DSA.find(a => a.id === state.currentId) || DSA[0];
  }

  function filtered() {
    const q = state.search.trim().toLowerCase();
    return DSA.filter(a => {
      if (state.catFilter !== 'all' && a.category !== state.catFilter) return false;
      if (q) {
        const hay = [a.title, a.problem, a.category, a.signal].concat(a.companies).join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function stopPlayback() {
    state.playing = false;
    clearInterval(state.timer);
    state.timer = null;
    const pi = $('dsaPlayIcon'), pa = $('dsaPauseIcon'), lbl = $('dsaPlayLabel');
    if (pi) pi.style.display = '';
    if (pa) pa.style.display = 'none';
    if (lbl) lbl.textContent = 'Play';
  }

  function startPlayback() {
    if (!state.steps.length) return;
    if (state.stepIdx >= state.steps.length - 1) {
      state.stepIdx = 0;
      renderStep();
    }
    state.playing = true;
    $('dsaPlayIcon').style.display = 'none';
    $('dsaPauseIcon').style.display = '';
    $('dsaPlayLabel').textContent = 'Pause';
    const delay = Number($('dsaSpeedSelect').value) || 650;
    clearInterval(state.timer);
    state.timer = setInterval(() => {
      if (state.stepIdx < state.steps.length - 1) {
        state.stepIdx++;
        renderStep();
      } else {
        stopPlayback();
      }
    }, delay);
  }

  /* ===================== SIDEBAR ===================== */
  function renderSidebar() {
    const el = $('dsaList');
    if (!el) return;
    const items = filtered();
    if (!items.length) {
      el.innerHTML = '<div class="empty-list">No approaches match your filter.</div>';
      return;
    }
    el.innerHTML = items.map(a => {
      const active = a.id === state.currentId ? ' active' : '';
      const mastered = state.mastered.has(a.id) ? ' mastered' : '';
      const diffClass = a.difficulty === 'easy' ? 'basic' : a.difficulty === 'medium' ? 'intermediate' : 'hard';
      return `
        <button class="dsa-item${active}${mastered}" data-id="${a.id}" type="button">
          <div class="dsa-item-body">
            <div class="item-title">${esc(a.title)}</div>
            <div class="item-meta">
              <span class="diff-dot ${diffClass}"></span>
              <span>${esc(a.problem)}</span>
            </div>
            <div class="dsa-item-badges">
              <span class="mini-cx">${esc(a.time)}</span>
              <span class="mini-cx">${esc(a.space)}</span>
            </div>
          </div>
          <svg class="item-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </button>`;
    }).join('');
    el.querySelectorAll('.dsa-item').forEach(btn => {
      btn.addEventListener('click', () => {
        selectApproach(btn.dataset.id);
        if (PL.closeMobileDrawers) PL.closeMobileDrawers();
      });
    });
    $('dsaProgressPill').textContent = `${state.mastered.size} / ${DSA.length} Done`;
  }

  /* ===================== SELECT APPROACH ===================== */
  function selectApproach(id) {
    stopPlayback();
    state.currentId = id;
    const a = current();
    state.steps = a.buildTrace();
    state.stepIdx = 0;

    $('dsaTitle').textContent = a.title;
    $('dsaProblem').textContent = a.problem;
    const badge = $('dsaDiffBadge');
    badge.textContent = a.difficulty;
    badge.className = 'diff-badge ' + (a.difficulty === 'easy' ? 'basic' : a.difficulty === 'medium' ? 'intermediate' : 'hard');
    $('dsaCatBadge').textContent = a.category.toUpperCase();
    $('dsaTime').textContent = a.time;
    $('dsaSpace').textContent = a.space;
    $('dsaSignal').textContent = a.signal;
    $('dsaCompanies').innerHTML = a.companies.map(c => `<span class="company-chip">${esc(c)}</span>`).join('');

    // Notes tab
    $('dsaNoteQ').textContent = a.notes.question;
    $('dsaNoteWhen').innerHTML = a.notes.whenToUse.map(x => `<li>${esc(x)}</li>`).join('');
    $('dsaNoteSteps').innerHTML = a.notes.steps.map(x => `<li>${esc(x)}</li>`).join('');
    $('dsaNoteMistake').textContent = a.notes.mistake;
    $('dsaNoteClassic').innerHTML = a.notes.classicProblems.map(c => `<span class="company-chip">${esc(c)}</span>`).join('');

    const scrubber = $('dsaScrubber');
    scrubber.max = String(Math.max(0, state.steps.length - 1));
    scrubber.value = '0';

    updateMasterBtn();
    renderCode();
    renderSidebar();
    renderStep();
  }

  function updateMasterBtn() {
    const done = state.mastered.has(state.currentId);
    $('dsaMasterBtn').classList.toggle('active', done);
    $('dsaMasterLabel').textContent = done ? 'Mastered ✓' : 'Mark Mastered';
  }

  /* ===================== CODE VIEW ===================== */
  function renderCode() {
    const a = current();
    const raw = a.code[state.lang] || a.code.python;
    $('dsaCodeView').innerHTML = raw.split('\n').map((line, i) => `
      <div class="code-line" data-line="${i + 1}">
        <span class="line-num">${i + 1}</span>
        <span class="line-code">${PL.highlightLine(line, state.lang)}</span>
      </div>`).join('');
    document.querySelectorAll('#dsaLangTabs .lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
  }

  function highlightLine(role) {
    document.querySelectorAll('#dsaCodeView .code-line').forEach(el => el.classList.remove('active-line'));
    const a = current();
    const map = a.lineMap && a.lineMap[state.lang];
    const target = map && role ? map[role] : null;
    if (!target) return;
    const el = document.querySelector(`#dsaCodeView .code-line[data-line="${target}"]`);
    if (el) {
      el.classList.add('active-line');
      const container = $('dsaCodeView');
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

  /* ===================== RENDER STEP ===================== */
  function renderStep() {
    const a = current();
    const s = state.steps[state.stepIdx];
    if (!s) return;

    $('dsaNarratorText').textContent = s.explain || '';
    $('dsaStepCounter').textContent = `${state.stepIdx + 1} / ${state.steps.length}`;
    $('dsaScrubber').value = String(state.stepIdx);
    highlightLine(s.role);

    const vars = s.vars || {};
    $('dsaVarsGrid').innerHTML = Object.keys(vars).map(k => {
      const v = vars[k];
      const cls = v === true ? ' bool-true' : v === false ? ' bool-false' : '';
      return `<span class="var-chip${cls}"><span class="vn">${esc(k)}</span>=<span class="vv">${esc(String(v))}</span></span>`;
    }).join('');

    const stage = $('dsaCanvas');
    stage.innerHTML = renderViz(a.vizType, s);
  }

  /* ===================== BESPOKE VISUALIZERS ===================== */
  function renderViz(type, s) {
    switch (type) {
      case 'array-pointers': return vizTwoPointers(s);
      case 'sliding-window': return vizSlidingWindow(s);
      case 'binary-search':  return vizBinarySearch(s);
      case 'prefix-hash':    return vizPrefixHash(s);
      case 'kadane':         return vizKadane(s);
      case 'linked-cycle':   return vizLinkedCycle(s);
      case 'stack-nge':      return vizStackNGE(s);
      case 'merge-sort':     return vizMergeSort(s);
      case 'greedy-intervals': return vizGreedyIntervals(s);
      case 'graph-bfs':      return vizGraphBFS(s);
      case 'graph-dfs':      return vizGraphDFS(s);
      case 'backtracking-queens': return vizQueens(s);
      case 'dp-1d':          return vizDP1D(s);
      case 'dp-2d':          return vizDP2D(s);
      case 'linked-reverse': return vizLinkedReverse(s);
      case 'dijkstra':       return vizDijkstra(s);
      case 'topo-sort':      return vizTopoSort(s);
      case 'union-find':     return vizUnionFind(s);
      case 'min-heap-topk':  return vizMinHeap(s);
      case 'bit-manipulation': return vizBitManip(s);
      case 'quick-sort':     return vizQuickSort(s);
      case 'trie-prefix':    return vizTrie(s);
      default: return '';
    }
  }

  function vizTwoPointers(s) {
    const tiles = s.arr.map((v, i) => {
      const isL = i === s.l, isR = i === s.r;
      const out = i < s.l || i > s.r;
      const cls = s.status === 'found' && (isL || isR) ? ' is-found' : (isL ? ' is-l' : isR ? ' is-r' : out ? ' is-dim' : '');
      const ptr = isL && isR ? 'L,R' : isL ? 'L ↑' : isR ? 'R ↑' : '';
      return `<div class="dsa-tile-col">
        <div class="dsa-tile${cls}">${v}</div>
        <div class="dsa-idx">${i}</div>
        <div class="dsa-ptr">${ptr}</div>
      </div>`;
    }).join('');
    const badge = s.sum !== null ? `<div class="viz-banner ${s.status === 'found' ? 'ok' : ''}">arr[${s.l}] + arr[${s.r}] = <strong>${s.sum}</strong> &nbsp;vs&nbsp; target = <strong>${s.target}</strong></div>` : `<div class="viz-banner">Target Sum = <strong>${s.target}</strong></div>`;
    return `<div class="viz-stack">${badge}<div class="dsa-array-row">${tiles}</div></div>`;
  }

  function vizSlidingWindow(s) {
    const tiles = s.arr.map((v, i) => {
      const inWin = i >= s.l && i <= s.r;
      const added = i === s.added;
      const rem = i === s.removed;
      const cls = inWin ? (added ? ' is-win is-add' : ' is-win') : (rem ? ' is-rem' : ' is-dim');
      const tag = added ? '+in' : rem ? '-out' : (i === s.l ? 'L' : i === s.r ? 'R' : '');
      return `<div class="dsa-tile-col">
        <div class="dsa-tile${cls}">${v}</div>
        <div class="dsa-idx">${i}</div>
        <div class="dsa-ptr ${added ? 'ok-txt' : rem ? 'err-txt' : ''}">${tag}</div>
      </div>`;
    }).join('');
    return `<div class="viz-stack">
      <div class="viz-banner">Window [${s.l}..${s.r}] (size k=${s.k}): Sum = <strong>${s.win}</strong> &nbsp;|&nbsp; Best = <strong class="ok-txt">${s.best}</strong></div>
      <div class="dsa-array-row">${tiles}</div>
    </div>`;
  }

  function vizBinarySearch(s) {
    const tiles = s.arr.map((v, i) => {
      const out = i < s.lo || i > s.hi;
      const isMid = i === s.mid;
      const cls = isMid ? (s.found ? ' is-found' : ' is-mid') : (out ? ' is-dim' : ' is-active-range');
      const tags = [];
      if (i === s.lo) tags.push('lo');
      if (isMid) tags.push('mid');
      if (i === s.hi) tags.push('hi');
      return `<div class="dsa-tile-col">
        <div class="dsa-tile${cls}">${v}</div>
        <div class="dsa-idx">${i}</div>
        <div class="dsa-ptr">${tags.join(',')}</div>
      </div>`;
    }).join('');
    return `<div class="viz-stack">
      <div class="viz-banner ${s.found ? 'ok' : ''}">Target = <strong>${s.target}</strong> &nbsp;|&nbsp; Active Range: [${s.lo}..${s.hi}]</div>
      <div class="dsa-array-row">${tiles}</div>
    </div>`;
  }

  function vizPrefixHash(s) {
    const arrRow = s.arr.map((v, i) => {
      const cls = i === s.idx ? ' is-mid' : (i < s.idx ? ' is-active-range' : ' is-dim');
      const pre = s.prefixes[i] !== undefined ? s.prefixes[i] : '—';
      return `<div class="dsa-tile-col">
        <div class="dsa-tile${cls}">${v}</div>
        <div class="dsa-idx">i=${i}</div>
        <div class="dsa-sub-pill">p=${pre}</div>
      </div>`;
    }).join('');
    const mapEntries = Object.keys(s.map).sort((a, b) => Number(a) - Number(b)).map(key => {
      const isHit = s.need !== null && Number(key) === s.need && s.hitCount > 0;
      return `<div class="kv-chip${isHit ? ' is-hit' : ''}"><span>${key}</span> → <strong>${s.map[key]}</strong></div>`;
    }).join('');
    return `<div class="viz-stack">
      <div class="viz-banner ${s.hitCount ? 'ok' : ''}">k = <strong>${s.k}</strong> &nbsp;|&nbsp; prefix = <strong>${s.prefix}</strong> &nbsp;|&nbsp; ans = <strong class="ok-txt">${s.ans}</strong></div>
      <div class="dsa-array-row">${arrRow}</div>
      <div class="kv-section">
        <div class="kv-label">Prefix Frequency Hash Map <code>freq[prefix] = count</code></div>
        <div class="kv-row">${mapEntries}</div>
      </div>
    </div>`;
  }

  function vizKadane(s) {
    const maxAbs = Math.max(...s.arr.map(x => Math.abs(x)), 1);
    const bars = s.arr.map((v, i) => {
      const h = Math.max(22, Math.round((Math.abs(v) / maxAbs) * 90));
      const inRun = i >= s.start && i <= s.end;
      const isCur = i === s.idx;
      const cls = isCur ? 'is-cur' : (inRun ? 'is-run' : (v < 0 ? 'is-neg' : ''));
      return `<div class="kbar-col">
        <div class="kbar ${cls} ${v < 0 ? 'neg' : 'pos'}" style="height:${h}px"><span>${v}</span></div>
        <div class="dsa-idx">${i}</div>
      </div>`;
    }).join('');
    return `<div class="viz-stack">
      <div class="viz-banner">currSum = <strong>${s.curr}</strong> &nbsp;|&nbsp; bestSum = <strong class="ok-txt">${s.best}</strong> &nbsp;|&nbsp; Best Range: [${s.bestL}..${s.bestR}]</div>
      <div class="kbar-row">${bars}</div>
    </div>`;
  }

  function vizLinkedCycle(s) {
    const W = 540, H = 200;
    const xs = [55, 138, 221, 304, 387, 470];
    const y = 85;
    let svg = `<svg viewBox="0 0 ${W} ${H}" class="dsa-svg">
      <defs>
        <marker id="arrHead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--text-muted)"/>
        </marker>
        <marker id="cycHead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--accent)"/>
        </marker>
      </defs>`;
    // Straight edges
    for (let i = 0; i < 5; i++) {
      svg += `<line x1="${xs[i] + 24}" y1="${y}" x2="${xs[i + 1] - 26}" y2="${y}" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arrHead)"/>`;
    }
    // Cycle back edge N5 -> N2
    svg += `<path d="M ${xs[5]} ${y + 24} C ${xs[5]} 178, ${xs[2]} 178, ${xs[2]} ${y + 26}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#cycHead)"/>`;
    svg += `<text x="${(xs[2] + xs[5]) / 2}" y="170" text-anchor="middle" fill="var(--accent)" font-size="11" font-family="var(--font-mono)">cycle → N2</text>`;
    // Nodes
    s.nodes.forEach((id, idx) => {
      const isS = s.slow === id, isF = s.fast === id;
      const stroke = (isS && isF && s.collided) ? 'var(--emerald)' : isS ? 'var(--sky)' : isF ? 'var(--rose)' : 'var(--border-strong)';
      const fill = (isS && isF && s.collided) ? 'var(--emerald-soft)' : 'var(--bg-soft)';
      svg += `<circle cx="${xs[idx]}" cy="${y}" r="23" fill="${fill}" stroke="${stroke}" stroke-width="${isS || isF ? 3 : 1.8}"/>`;
      svg += `<text x="${xs[idx]}" y="${y + 4}" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700" font-family="var(--font-mono)">N${id}</text>`;
      if (isS && isF) {
        svg += `<text x="${xs[idx]}" y="42" text-anchor="middle" fill="${s.collided ? 'var(--emerald)' : 'var(--accent)'}" font-size="12" font-weight="700" font-family="var(--font-mono)">${s.collided ? 'MET! S=F' : 'S, F'}</text>`;
      } else {
        if (isS) svg += `<text x="${xs[idx]}" y="42" text-anchor="middle" fill="var(--sky)" font-size="12" font-weight="700" font-family="var(--font-mono)">Slow (+1)</text>`;
        if (isF) svg += `<text x="${xs[idx]}" y="24" text-anchor="middle" fill="var(--rose)" font-size="12" font-weight="700" font-family="var(--font-mono)">Fast (+2)</text>`;
      }
    });
    svg += `</svg>`;
    return `<div class="viz-stack">${svg}</div>`;
  }

  function vizStackNGE(s) {
    const inRow = s.arr.map((v, i) => {
      const cls = i === s.idx ? ' is-mid' : (i === s.popped ? ' is-found' : (i < s.idx ? ' is-active-range' : ''));
      return `<div class="dsa-tile-col"><div class="dsa-tile${cls}">${v}</div><div class="dsa-idx">${i}</div></div>`;
    }).join('');
    const outRow = s.res.map((v, i) => {
      const cls = i === s.popped ? ' is-found' : (v !== -1 ? ' is-win' : ' is-dim');
      return `<div class="dsa-tile-col"><div class="dsa-tile${cls}">${v}</div><div class="dsa-idx">res[${i}]</div></div>`;
    }).join('');
    const stackBoxes = s.st.length
      ? s.st.slice().reverse().map(idx => `<div class="stack-box">idx ${idx} → <strong>${s.arr[idx]}</strong></div>`).join('')
      : '<div class="stack-empty">empty</div>';
    return `<div class="viz-two-col">
      <div class="viz-stack">
        <div class="kv-label">Input Array</div>
        <div class="dsa-array-row">${inRow}</div>
        <div class="kv-label" style="margin-top:10px">Next Greater Output <code>res[]</code></div>
        <div class="dsa-array-row">${outRow}</div>
      </div>
      <div class="stack-panel">
        <div class="kv-label">Stack (top first)</div>
        <div class="stack-tower">${stackBoxes}</div>
      </div>
    </div>`;
  }

  function vizMergeSort(s) {
    const maxV = Math.max(...s.arr, 1);
    const mergedSet = new Set(s.merged || []);
    const bars = s.arr.map((v, i) => {
      const h = Math.max(26, Math.round((v / maxV) * 145));
      const inRange = i >= s.l && i <= s.r;
      const cls = mergedSet.has(i) ? 'is-merged' : (inRange ? (s.mid !== null && i <= s.mid ? 'is-left' : 'is-right') : 'is-dim-bar');
      return `<div class="mbar-col">
        <div class="mbar ${cls}" style="height:${h}px"><span>${v}</span></div>
        <div class="dsa-idx">${i}</div>
      </div>`;
    }).join('');
    return `<div class="viz-stack">
      <div class="viz-banner">Active Slice: [${s.l}..${s.r}]${s.mid !== null ? ` &nbsp;|&nbsp; mid = <strong>${s.mid}</strong>` : ''}</div>
      <div class="mbar-row">${bars}</div>
    </div>`;
  }

  function vizGreedyIntervals(s) {
    const maxT = 10;
    const rows = s.intervals.map((iv, idx) => {
      const isPick = s.picked.includes(idx);
      const isSkip = s.skipped.includes(idx);
      const isCur = idx === s.cur;
      const leftPct = (iv.s / maxT) * 100;
      const wPct = ((iv.e - iv.s) / maxT) * 100;
      const cls = isPick ? 'pick' : isSkip ? 'skip' : isCur ? 'cur' : '';
      return `<div class="gantt-row">
        <span class="gantt-name">${iv.name}</span>
        <div class="gantt-track">
          <div class="gantt-sweep" style="left:${(s.lastEnd / maxT) * 100}%"></div>
          <div class="gantt-bar ${cls}" style="left:${leftPct}%;width:${wPct}%">[${iv.s}..${iv.e}]</div>
        </div>
      </div>`;
    }).join('');
    const ticks = Array.from({ length: maxT + 1 }, (_, t) => `<span>${t}</span>`).join('');
    return `<div class="viz-stack">
      <div class="viz-banner">lastEnd = <strong>${s.lastEnd}</strong> &nbsp;|&nbsp; Picked: <strong class="ok-txt">${s.picked.length}</strong></div>
      <div class="gantt-wrap">${rows}<div class="gantt-axis">${ticks}</div></div>
    </div>`;
  }

  function renderGraphSVG(s, inStructSet, isBFS) {
    let svg = `<svg viewBox="0 0 500 248" class="dsa-svg">`;
    s.edges.forEach(([u, v]) => {
      const a = s.nodes[u], b = s.nodes[v];
      svg += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="var(--border-strong)" stroke-width="2"/>`;
    });
    const visSet = new Set(s.vis);
    s.nodes.forEach(n => {
      const isCur = s.cur === n.id;
      const isHl = s.highlightNode === n.id;
      const isVis = visSet.has(n.id);
      const inStruct = inStructSet.has(n.id);
      const stroke = isCur ? 'var(--accent)' : isHl ? 'var(--sky)' : inStruct ? 'var(--indigo)' : isVis ? 'var(--emerald)' : 'var(--border-strong)';
      const fill = isCur ? 'var(--accent-soft)' : isVis ? 'var(--emerald-soft)' : 'var(--bg-soft)';
      svg += `<circle cx="${n.x}" cy="${n.y}" r="22" fill="${fill}" stroke="${stroke}" stroke-width="${isCur || isHl ? 3.2 : 2}"/>`;
      svg += `<text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700" font-family="var(--font-mono)">${n.label}</text>`;
      if (isBFS && s.dist && s.dist[n.id] !== undefined) {
        svg += `<text x="${n.x}" y="${n.y - 27}" text-anchor="middle" fill="var(--sky)" font-size="10" font-weight="700" font-family="var(--font-mono)">d=${s.dist[n.id]}</text>`;
      }
    });
    svg += `</svg>`;
    return svg;
  }

  function vizGraphBFS(s) {
    const qSet = new Set(s.q);
    const qChips = s.q.length ? s.q.map(id => `<span class="q-chip">${s.nodes[id].label}</span>`).join('') : '<span class="stack-empty">empty</span>';
    const orderTxt = s.order.length ? s.order.map(id => s.nodes[id].label).join(' → ') : '—';
    return `<div class="viz-stack">
      ${renderGraphSVG(s, qSet, true)}
      <div class="ds-strip">
        <div><span class="kv-label">FIFO Queue:</span> <span class="q-row">${qChips}</span></div>
        <div><span class="kv-label">Visited Order:</span> <code class="ok-txt">${orderTxt}</code></div>
      </div>
    </div>`;
  }

  function vizGraphDFS(s) {
    const stSet = new Set(s.stack);
    const stChips = s.stack.length ? s.stack.map(id => `<span class="q-chip stk">${s.nodes[id].label}</span>`).join('') : '<span class="stack-empty">empty</span>';
    const orderTxt = s.order.length ? s.order.map(id => s.nodes[id].label).join(' → ') : '—';
    return `<div class="viz-stack">
      ${renderGraphSVG(s, stSet, false)}
      <div class="ds-strip">
        <div><span class="kv-label">Call Stack:</span> <span class="q-row">${stChips}</span></div>
        <div><span class="kv-label">Discovery Order:</span> <code class="ok-txt">${orderTxt}</code></div>
      </div>
    </div>`;
  }

  function vizQueens(s) {
    const N = s.N;
    let cells = '';
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const light = (r + c) % 2 === 0;
        const hasQ = s.queens[r] === c;
        const isTry = s.tryR === r && s.tryC === c;
        let cls = light ? 'q-light' : 'q-dark';
        let content = '';
        if (hasQ) {
          content = '♕';
          cls += s.action === 'solved' ? ' q-solved' : ' q-placed';
        } else if (isTry && s.action === 'conflict') {
          content = '×';
          cls += ' q-conflict';
        } else if (isTry && s.action === 'undo') {
          content = '↺';
          cls += ' q-undo';
        }
        cells += `<div class="q-cell ${cls}">${content}</div>`;
      }
    }
    return `<div class="viz-stack">
      <div class="viz-banner ${s.action === 'solved' ? 'ok' : ''}">4×4 N-Queens &nbsp;|&nbsp; Action: <strong>${s.action.toUpperCase()}</strong></div>
      <div class="queen-board" style="grid-template-columns:repeat(${N}, var(--q-cell, 54px))">${cells}</div>
    </div>`;
  }

  function vizDP1D(s) {
    const cells = s.dp.map((val, a) => {
      const isCur = a === s.cur;
      const isSrc = a === s.src;
      const cls = isCur ? (s.improved ? ' is-found' : ' is-mid') : (isSrc ? ' is-l' : (val < 99 ? ' is-active-range' : ' is-dim'));
      return `<div class="dsa-tile-col">
        <div class="dsa-tile${cls}">${val >= 99 ? '∞' : val}</div>
        <div class="dsa-idx">a=${a}</div>
      </div>`;
    }).join('');
    return `<div class="viz-stack">
      <div class="viz-banner">Coins = <strong>[${s.coins.join(', ')}]</strong>${s.coin ? ` &nbsp;|&nbsp; Trying coin <strong>${s.coin}</strong> from <code>dp[${s.src}]</code>` : ''}</div>
      <div class="dsa-array-row">${cells}</div>
    </div>`;
  }

  function vizDP2D(s) {
    const W = s.W;
    let html = `<table class="dp-table"><thead><tr><th>Item \\ Cap</th>`;
    for (let w = 0; w <= W; w++) html += `<th>${w}</th>`;
    html += `</tr></thead><tbody>`;
    for (let i = 0; i < s.dp.length; i++) {
      const label = i === 0 ? '∅ (0)' : `${s.items[i - 1].name} (w=${s.items[i - 1].wt}, v=${s.items[i - 1].val})`;
      html += `<tr><td class="dp-row-lbl">${label}</td>`;
      for (let w = 0; w <= W; w++) {
        const isCur = i === s.r && w === s.c;
        const isSkip = s.srcSkip && s.srcSkip[0] === i && s.srcSkip[1] === w;
        const isTake = s.srcTake && s.srcTake[0] === i && s.srcTake[1] === w;
        const cls = isCur ? 'dp-cur' : isTake ? 'dp-take' : isSkip ? 'dp-skip' : '';
        html += `<td class="${cls}">${s.dp[i][w]}</td>`;
      }
      html += `</tr>`;
    }
    html += `</tbody></table>`;
    return `<div class="viz-stack">
      <div class="viz-banner">Capacity W = <strong>${W}</strong> &nbsp;|&nbsp; <span class="sky-txt">Blue = skip src</span> · <span class="ok-txt">Green = take src</span> · <span class="acc-txt">Gold = active</span></div>
      <div class="table-wrap">${html}</div>
    </div>`;
  }

  /* ---- 15. Linked List Reversal ---- */
  function vizLinkedReverse(s) {
    const W = 540, H = 190;
    const xs = [70, 170, 270, 370, 470];
    const y = 98;
    let svg = `<svg viewBox="0 0 ${W} ${H}" class="dsa-svg">
      <defs>
        <marker id="revFwd" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--text-muted)"/>
        </marker>
        <marker id="revBack" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--emerald)"/>
        </marker>
      </defs>`;
    // Draw pointers from nextArr
    s.nextArr.forEach((to, from) => {
      if (to === -1) {
        if (from === 0 && s.flipped >= 0) {
          svg += `<line x1="${xs[0] - 24}" y1="${y}" x2="18" y2="${y}" stroke="var(--emerald)" stroke-width="2.4" marker-end="url(#revBack)"/>`;
          svg += `<text x="20" y="${y - 10}" fill="var(--emerald)" font-size="10" font-weight="700" font-family="var(--font-mono)">null</text>`;
        } else if (from === 4 && to === -1) {
          svg += `<text x="${xs[4] + 34}" y="${y + 4}" fill="var(--text-dim)" font-size="10" font-family="var(--font-mono)">null</text>`;
        }
        return;
      }
      const isBack = to < from;
      const x1 = isBack ? xs[from] - 24 : xs[from] + 24;
      const x2 = isBack ? xs[to] + 26 : xs[to] - 26;
      const stroke = isBack ? 'var(--emerald)' : 'var(--text-muted)';
      const marker = isBack ? 'url(#revBack)' : 'url(#revFwd)';
      svg += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${stroke}" stroke-width="${isBack ? 2.6 : 2}" marker-end="${marker}"/>`;
    });
    // Nodes & pointer tags
    s.vals.forEach((v, i) => {
      const isP = s.prev === i, isC = s.curr === i, isN = s.nxt === i && s.role === 'save';
      const stroke = isC ? 'var(--accent)' : isP ? 'var(--emerald)' : isN ? 'var(--sky)' : 'var(--border-strong)';
      const fill = isC ? 'var(--accent-soft)' : isP ? 'var(--emerald-soft)' : 'var(--bg-soft)';
      svg += `<circle cx="${xs[i]}" cy="${y}" r="23" fill="${fill}" stroke="${stroke}" stroke-width="${isC || isP || isN ? 3 : 1.8}"/>`;
      svg += `<text x="${xs[i]}" y="${y + 5}" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700" font-family="var(--font-mono)">${v}</text>`;
      if (isP) svg += `<text x="${xs[i]}" y="150" text-anchor="middle" fill="var(--emerald)" font-size="11.5" font-weight="700" font-family="var(--font-mono)">prev ↑</text>`;
      if (isC) svg += `<text x="${xs[i]}" y="52" text-anchor="middle" fill="var(--accent)" font-size="11.5" font-weight="700" font-family="var(--font-mono)">curr ↓</text>`;
      if (isN) svg += `<text x="${xs[i]}" y="32" text-anchor="middle" fill="var(--sky)" font-size="11.5" font-weight="700" font-family="var(--font-mono)">nxt ↓</text>`;
    });
    svg += `</svg>`;
    return `<div class="viz-stack">
      <div class="viz-banner"><span class="ok-txt">prev = green (reversed)</span> · <span class="acc-txt">curr = gold</span> · <span class="sky-txt">nxt = saved blue</span></div>
      ${svg}
    </div>`;
  }

  /* ---- 16. Dijkstra Weighted Graph ---- */
  function vizDijkstra(s) {
    const settled = new Set(s.settled);
    let svg = `<svg viewBox="0 0 510 250" class="dsa-svg">`;
    s.edges.forEach(([u, v, w]) => {
      const a = s.nodes[u], b = s.nodes[v];
      const active = s.activeEdge && ((s.activeEdge[0] === u && s.activeEdge[1] === v) || (s.activeEdge[0] === v && s.activeEdge[1] === u));
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      svg += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${active ? 'var(--accent)' : 'var(--border-strong)'}" stroke-width="${active ? 3.5 : 2}"/>`;
      svg += `<rect x="${mx - 10}" y="${my - 9}" width="20" height="18" rx="5" fill="var(--bg-canvas)" stroke="${active ? 'var(--accent)' : 'var(--border)'}"/>`;
      svg += `<text x="${mx}" y="${my + 4}" text-anchor="middle" fill="${active ? 'var(--accent)' : 'var(--text-muted)'}" font-size="11" font-weight="700" font-family="var(--font-mono)">${w}</text>`;
    });
    s.nodes.forEach(n => {
      const isCur = s.cur === n.id;
      const isSet = settled.has(n.id);
      const stroke = isCur ? 'var(--accent)' : isSet ? 'var(--emerald)' : 'var(--border-strong)';
      const fill = isCur ? 'var(--accent-soft)' : isSet ? 'var(--emerald-soft)' : 'var(--bg-soft)';
      const d = s.dist[n.id] >= 999 ? '∞' : s.dist[n.id];
      svg += `<circle cx="${n.x}" cy="${n.y}" r="22" fill="${fill}" stroke="${stroke}" stroke-width="${isCur ? 3.2 : 2}"/>`;
      svg += `<text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700" font-family="var(--font-mono)">${n.label}</text>`;
      svg += `<text x="${n.x}" y="${n.y - 27}" text-anchor="middle" fill="${isSet ? 'var(--emerald)' : 'var(--sky)'}" font-size="11" font-weight="700" font-family="var(--font-mono)">d=${d}</text>`;
    });
    svg += `</svg>`;
    const pqChips = s.pq.length ? s.pq.map(x => `<span class="q-chip">${esc(x)}</span>`).join('') : '<span class="stack-empty">empty</span>';
    return `<div class="viz-stack">
      ${svg}
      <div class="ds-strip"><div><span class="kv-label">Min-Heap PQ:</span> <span class="q-row">${pqChips}</span></div></div>
    </div>`;
  }

  /* ---- 17. Topological Sort (Kahn's DAG) ---- */
  function vizTopoSort(s) {
    const doneSet = new Set(s.order);
    let svg = `<svg viewBox="0 0 520 245" class="dsa-svg">
      <defs><marker id="dagArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--border-strong)"/></marker></defs>`;
    s.edges.forEach(([u, v]) => {
      const a = s.nodes[u], b = s.nodes[v];
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const x1 = a.x + Math.cos(ang) * 23, y1 = a.y + Math.sin(ang) * 23;
      const x2 = b.x - Math.cos(ang) * 25, y2 = b.y - Math.sin(ang) * 25;
      svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${doneSet.has(u) ? 'var(--emerald)' : 'var(--border-strong)'}" stroke-width="2" marker-end="url(#dagArr)"/>`;
    });
    s.nodes.forEach(n => {
      const isCur = s.cur === n.id;
      const isUn = s.unlocked === n.id;
      const isDone = doneSet.has(n.id);
      const stroke = isCur ? 'var(--accent)' : isUn ? 'var(--sky)' : isDone ? 'var(--emerald)' : 'var(--border-strong)';
      const fill = isCur ? 'var(--accent-soft)' : isDone ? 'var(--emerald-soft)' : 'var(--bg-soft)';
      svg += `<circle cx="${n.x}" cy="${n.y}" r="22" fill="${fill}" stroke="${stroke}" stroke-width="${isCur || isUn ? 3 : 2}"/>`;
      svg += `<text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="700" font-family="var(--font-mono)">${n.label}</text>`;
      svg += `<text x="${n.x}" y="${n.y - 27}" text-anchor="middle" fill="${s.indeg[n.id] === 0 ? 'var(--sky)' : 'var(--text-muted)'}" font-size="10.5" font-weight="700" font-family="var(--font-mono)">in=${s.indeg[n.id]}</text>`;
    });
    svg += `</svg>`;
    const qChips = s.q.length ? s.q.map(id => `<span class="q-chip">${s.nodes[id].label}</span>`).join('') : '<span class="stack-empty">empty</span>';
    const ord = s.order.length ? s.order.map(id => s.nodes[id].label).join(' → ') : '—';
    return `<div class="viz-stack">${svg}<div class="ds-strip"><div><span class="kv-label">Ready Queue (in=0):</span> <span class="q-row">${qChips}</span></div><div><span class="kv-label">Course Order:</span> <code class="ok-txt">${ord}</code></div></div></div>`;
  }

  /* ---- 18. Union-Find (DSU) ---- */
  function vizUnionFind(s) {
    const palette = ['var(--sky)', 'var(--accent)', 'var(--emerald)', 'var(--indigo)', 'var(--rose)', '#38bdf8'];
    const tiles = s.parent.map((p, i) => {
      const grp = s.groups[i];
      const color = palette[grp % palette.length];
      const inEdge = s.edge && (s.edge[0] === i || s.edge[1] === i);
      return `<div class="dsu-node" style="border-color:${color};${inEdge ? 'transform:scale(1.1);box-shadow:0 0 12px rgba(245,185,66,0.35)' : ''}">
        <span class="dsu-id" style="color:${color}">${i}</span>
        <span class="dsu-meta">p=${p} · r=${s.rank[i]}</span>
      </div>`;
    }).join('');
    const banner = s.edge
      ? `union(${s.edge[0]}, ${s.edge[1]}) → ${s.isCycle ? '<strong class="err-txt">CYCLE DETECTED!</strong>' : '<strong class="ok-txt">MERGED</strong>'} &nbsp;|&nbsp; Components: <strong>${s.components}</strong>`
      : `Connected Components: <strong>${s.components}</strong>`;
    return `<div class="viz-stack">
      <div class="viz-banner ${s.isCycle ? '' : 'ok'}">${banner}</div>
      <div class="dsu-grid">${tiles}</div>
      <div class="kv-label" style="margin-top:4px">Matching border color = same connected component (same root!)</div>
    </div>`;
  }

  /* ---- 19. Binary Min-Heap Tree ---- */
  function vizMinHeap(s) {
    const coords = [
      { x: 250, y: 40 },
      { x: 135, y: 112 }, { x: 365, y: 112 },
      { x: 75, y: 185 }, { x: 195, y: 185 }, { x: 305, y: 185 }, { x: 425, y: 185 }
    ];
    let svg = `<svg viewBox="0 0 500 225" class="dsa-svg">`;
    s.heap.forEach((v, i) => {
      if (i > 0) {
        const p = Math.floor((i - 1) / 2);
        svg += `<line x1="${coords[p].x}" y1="${coords[p].y}" x2="${coords[i].x}" y2="${coords[i].y}" stroke="var(--border-strong)" stroke-width="2"/>`;
      }
    });
    s.heap.forEach((v, i) => {
      const c = coords[i];
      if (!c) return;
      const isRoot = i === 0;
      svg += `<circle cx="${c.x}" cy="${c.y}" r="22" fill="${isRoot ? 'var(--accent-soft)' : 'var(--sky-soft)'}" stroke="${isRoot ? 'var(--accent)' : 'var(--sky)'}" stroke-width="${isRoot ? 3 : 2}"/>`;
      svg += `<text x="${c.x}" y="${c.y + 5}" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700" font-family="var(--font-mono)">${v}</text>`;
      svg += `<text x="${c.x}" y="${c.y + 34}" text-anchor="middle" fill="var(--text-dim)" font-size="10" font-family="var(--font-mono)">[${i}]</text>`;
    });
    if (!s.heap.length) {
      svg += `<text x="250" y="115" text-anchor="middle" fill="var(--text-dim)" font-size="13" font-family="var(--font-mono)">Heap is empty</text>`;
    }
    svg += `</svg>`;
    const stream = s.nums.map((x, idx) => `<span class="stream-pill ${idx === s.idx ? 'cur' : idx < s.idx ? 'done' : ''}">${x}</span>`).join('');
    return `<div class="viz-stack">
      <div class="viz-banner">Stream: ${stream} &nbsp;|&nbsp; k = <strong>${s.k}</strong>${s.evicted !== null ? ` &nbsp;|&nbsp; <span class="err-txt">Evicted ${s.evicted}</span>` : ''}</div>
      ${svg}
    </div>`;
  }

  /* ---- 20. Bit Manipulation (8-bit Register) ---- */
  function vizBitManip(s) {
    const bitRow = (val, label, highlightCleared, clsPrefix) => {
      const bits = val.toString(2).padStart(8, '0').split('');
      const cells = bits.map((b, idx) => {
        const bitPos = 7 - idx;
        const isCleared = highlightCleared === bitPos;
        const cls = isCleared ? 'bit-cleared' : (b === '1' ? 'bit-one' : 'bit-zero');
        return `<div class="bit-col"><div class="bit-cell ${cls} ${clsPrefix || ''}">${b}</div><div class="dsa-idx">2^${bitPos}</div></div>`;
      }).join('');
      return `<div class="bit-row-wrap"><span class="bit-lbl">${label} <strong>(${val})</strong></span><div class="bit-row">${cells}</div></div>`;
    };
    return `<div class="viz-stack">
      <div class="viz-banner ${s.n === 0 ? 'ok' : ''}">Set Bits Cleared: <strong class="ok-txt">${s.count}</strong> &nbsp;|&nbsp; Original n = <strong>${s.startN}</strong></div>
      <div class="bit-register">
        ${s.role === 'clear' ? bitRow(s.prev, 'prev n', s.clearedBit) : bitRow(s.n, 'n', -1)}
        ${s.role === 'clear' ? bitRow(s.minus1, 'n - 1', -1, 'bit-dim') : ''}
        ${s.role === 'clear' ? bitRow(s.n, 'n & (n-1)', -1, 'bit-res') : ''}
      </div>
    </div>`;
  }

  /* ---- 21. Quick Sort (Partition Bars) ---- */
  function vizQuickSort(s) {
    const maxV = Math.max(...s.arr, 1);
    const lockSet = new Set(s.locked || []);
    const bars = s.arr.map((v, idx) => {
      const h = Math.max(28, Math.round((v / maxV) * 145));
      const isPivot = idx === s.pivotIdx;
      const isScan = idx === s.j;
      const isLock = lockSet.has(idx);
      const cls = isLock ? 'is-merged' : isPivot ? 'is-pivot' : isScan ? 'is-left' : (idx >= s.lo && idx <= s.hi ? 'is-right' : 'is-dim-bar');
      const tag = isPivot ? 'P' : isScan ? 'j' : idx === s.i && s.i >= s.lo ? 'i' : '';
      return `<div class="mbar-col">
        <div class="mbar ${cls}" style="height:${h}px"><span>${v}</span></div>
        <div class="dsa-idx">${idx}</div>
        <div class="dsa-ptr">${tag}</div>
      </div>`;
    }).join('');
    return `<div class="viz-stack">
      <div class="viz-banner"><span class="acc-txt">Gold = Pivot</span> · <span class="sky-txt">Blue = Scanner j</span> · <span class="ok-txt">Green = Locked Final Index</span></div>
      <div class="mbar-row">${bars}</div>
    </div>`;
  }

  /* ---- 22. Trie (Prefix Tree SVG) ---- */
  function vizTrie(s) {
    const present = new Set(s.present);
    const ends = new Set(s.endNodes);
    const byId = {};
    s.catalog.forEach(n => { byId[n.id] = n; });
    let svg = `<svg viewBox="0 0 500 315" class="dsa-svg">`;
    s.catalog.forEach(n => {
      if (!n.p || !present.has(n.id)) return;
      const p = byId[n.p];
      const onSearchPath = s.mode === 'search' && s.word.startsWith(n.id);
      svg += `<line x1="${p.x}" y1="${p.y}" x2="${n.x}" y2="${n.y}" stroke="${onSearchPath ? 'var(--accent)' : 'var(--border-strong)'}" stroke-width="${onSearchPath ? 3.2 : 2}"/>`;
    });
    s.catalog.forEach(n => {
      if (!present.has(n.id)) return;
      const isAct = s.active === n.id;
      const isEnd = ends.has(n.id);
      const isSub = s.mode === 'search' && n.id.startsWith(s.word) && n.id !== 'r';
      const stroke = isAct ? 'var(--accent)' : isEnd ? 'var(--emerald)' : isSub ? 'var(--sky)' : 'var(--border-strong)';
      const fill = isAct ? 'var(--accent-soft)' : isEnd ? 'var(--emerald-soft)' : 'var(--bg-soft)';
      svg += `<circle cx="${n.x}" cy="${n.y}" r="21" fill="${fill}" stroke="${stroke}" stroke-width="${isAct || isEnd ? 3 : 2}"/>`;
      svg += `<text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700" font-family="var(--font-mono)">${n.ch}</text>`;
      if (isEnd) svg += `<text x="${n.x + 25}" y="${n.y - 12}" fill="var(--emerald)" font-size="11" font-weight="700">★</text>`;
    });
    svg += `</svg>`;
    return `<div class="viz-stack">
      <div class="viz-banner ${s.mode === 'search' ? 'ok' : ''}">Mode: <strong>${s.mode.toUpperCase()}</strong>${s.word ? ` &nbsp;|&nbsp; Word/Prefix: <strong>"${esc(s.word)}"</strong>` : ''} &nbsp;|&nbsp; <span class="ok-txt">★ = isEnd</span></div>
      ${svg}
    </div>`;
  }

  /* ===================== BIND EVENTS ===================== */
  function init() {
    if (!DSA.length || !$('viewDsa')) return;

    const catBtn = $('dsaCatalogBtn');
    if (catBtn) {
      catBtn.addEventListener('click', () => {
        const side = $('dsaSideCard');
        const bd = $('sidebarBackdrop');
        if (side) side.classList.add('open');
        if (bd) bd.classList.add('open');
      });
    }
    const closeBtn = $('dsaDrawerClose');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (PL.closeMobileDrawers) PL.closeMobileDrawers();
      });
    }

    $('dsaSearch').addEventListener('input', e => { state.search = e.target.value; renderSidebar(); });
    document.querySelectorAll('#dsaCatFilters .cat-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.catFilter = btn.dataset.cat;
        document.querySelectorAll('#dsaCatFilters .cat-chip').forEach(b => b.classList.toggle('active', b === btn));
        renderSidebar();
      });
    });

    $('dsaMasterBtn').addEventListener('click', e => {
      if (state.mastered.has(state.currentId)) state.mastered.delete(state.currentId);
      else {
        state.mastered.add(state.currentId);
        if (PL.burst) PL.burst(e.clientX, e.clientY);
        if (PL.showToast) PL.showToast('DSA approach mastered!');
      }
      PL.saveJSON(STORAGE_MASTERED, Array.from(state.mastered));
      updateMasterBtn();
      renderSidebar();
    });

    $('dsaResetBtn').addEventListener('click', () => { stopPlayback(); state.stepIdx = 0; renderStep(); });
    $('dsaPrevBtn').addEventListener('click', () => { stopPlayback(); state.stepIdx = Math.max(0, state.stepIdx - 1); renderStep(); });
    $('dsaPlayBtn').addEventListener('click', () => { state.playing ? stopPlayback() : startPlayback(); });
    $('dsaNextBtn').addEventListener('click', () => { stopPlayback(); state.stepIdx = Math.min(state.steps.length - 1, state.stepIdx + 1); renderStep(); });
    $('dsaEndBtn').addEventListener('click', () => { stopPlayback(); state.stepIdx = state.steps.length - 1; renderStep(); });
    $('dsaScrubber').addEventListener('input', e => { stopPlayback(); state.stepIdx = Number(e.target.value); renderStep(); });
    $('dsaSpeedSelect').addEventListener('change', () => { if (state.playing) startPlayback(); });

    $('dsaCopyCodeBtn').addEventListener('click', () => {
      const a = current();
      PL.copyText(a.code[state.lang] || a.code.python);
    });

    document.querySelectorAll('#dsaLangTabs .lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        PL.saveJSON(STORAGE_LANG, state.lang);
        renderCode();
        highlightLine(state.steps[state.stepIdx] && state.steps[state.stepIdx].role);
      });
    });

    document.querySelectorAll('#dsaPanelTabs .panel-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#dsaPanelTabs .panel-tab').forEach(t => t.classList.toggle('active', t === tab));
        $('dsaTabCode').classList.toggle('active', tab.dataset.tab === 'code');
        $('dsaTabNotes').classList.toggle('active', tab.dataset.tab === 'notes');
      });
    });

    selectApproach(state.currentId);
  }

  PL.dsaStop = stopPlayback;
  PL.dsaSelect = selectApproach;
  PL.dsaInit = init;
})(window);
