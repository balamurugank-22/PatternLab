/* ==========================================================
   PatternLab — Studio Extras
   • Command Palette (Ctrl+K / Cmd+K)
   • Interactive "Which DSA Approach?" Clue Finder
   • Live Big-O Complexity Curve Chart & TLE Estimator
   • Pattern Formula Quick Reference Cards
   • Active Recall Blur Toggle (Code Panel)
   • Mastery Star-Burst Particle Effect
   ========================================================== */
(function (global) {
  'use strict';

  const PL = global.PATTERN_LAB;
  const esc = PL.escHtml;
  const $ = id => document.getElementById(id);

  /* ===================== 1. PARTICLE BURST ===================== */
  function burst(x, y) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#f5b942', '#38d39f', '#5eb0ff', '#a5b4fc', '#ff6b81'];
    const cx = x || window.innerWidth * 0.5;
    const cy = y || window.innerHeight * 0.25;
    for (let i = 0; i < 18; i++) {
      const dot = document.createElement('span');
      dot.className = 'spark-dot';
      const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.3;
      const dist = 42 + Math.random() * 68;
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      dot.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 750);
    }
  }

  /* ===================== 2. COMMAND PALETTE ===================== */
  let cmdOpen = false;
  let cmdIdx = 0;
  let cmdItems = [];

  function buildCatalogIndex() {
    const list = [];
    // Actions & modes
    list.push({ type: 'mode', id: 'visualize', title: 'Patterns Visualizer', sub: '50 Star, Number, Alphabet & Matrix Patterns', badge: 'Mode' });
    list.push({ type: 'mode', id: 'dsa', title: 'DSA Approaches', sub: '22 Interview Paradigms (Graphs, DP, Trees, Bits)', badge: 'Mode' });
    list.push({ type: 'mode', id: 'formula', title: 'Formula Lab', sub: 'Interactive Linear Equation Playground', badge: 'Mode' });
    list.push({ type: 'mode', id: 'cheat', title: 'Cheat-Sheet & Big-O Lab', sub: 'Decision Finder, Complexity Curves & Formulas', badge: 'Mode' });
    list.push({ type: 'mode', id: 'quiz', title: 'Interview Quiz', sub: '28 Pattern & DSA Practice Questions', badge: 'Mode' });
    list.push({ type: 'theme', id: 'toggle', title: 'Toggle Light / Dark Theme', sub: 'Switch Observatory Dark ↔ Paper Light', badge: 'UI' });

    // Patterns
    (PL.patterns || []).forEach(p => {
      list.push({
        type: 'pattern',
        id: p.id,
        title: p.title,
        sub: `${p.difficulty} · ${p.category} · ${p.companies.join(', ')}`,
        badge: 'Pattern'
      });
    });

    // DSA Approaches
    (global.PATTERN_LAB_DSA || []).forEach(a => {
      list.push({
        type: 'dsa',
        id: a.id,
        title: a.title,
        sub: `${a.problem} · ${a.time} / ${a.space}`,
        badge: 'DSA'
      });
    });
    return list;
  }

  function renderCmdResults(query) {
    const q = (query || '').trim().toLowerCase();
    const all = buildCatalogIndex();
    cmdItems = q
      ? all.filter(it => (it.title + ' ' + it.sub + ' ' + it.badge).toLowerCase().includes(q)).slice(0, 14)
      : all.slice(0, 12);
    cmdIdx = 0;

    const el = $('cmdResults');
    if (!cmdItems.length) {
      el.innerHTML = '<div class="empty-list">No matching pattern, DSA approach, or mode.</div>';
      return;
    }
    el.innerHTML = cmdItems.map((it, i) => `
      <button class="cmd-item${i === 0 ? ' active' : ''}" data-i="${i}" type="button">
        <span class="cmd-badge cmd-${it.badge.toLowerCase()}">${esc(it.badge)}</span>
        <span class="cmd-text">
          <strong>${esc(it.title)}</strong>
          <small>${esc(it.sub)}</small>
        </span>
        <span class="cmd-enter">↵</span>
      </button>`).join('');

    el.querySelectorAll('.cmd-item').forEach(btn => {
      btn.addEventListener('click', () => runCmdItem(cmdItems[Number(btn.dataset.i)]));
      btn.addEventListener('mouseenter', () => {
        cmdIdx = Number(btn.dataset.i);
        updateCmdActive();
      });
    });
  }

  function updateCmdActive() {
    document.querySelectorAll('#cmdResults .cmd-item').forEach((el, i) => {
      el.classList.toggle('active', i === cmdIdx);
      if (i === cmdIdx) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function runCmdItem(it) {
    if (!it) return;
    closeCmd();
    if (it.type === 'mode' && PL.switchMode) PL.switchMode(it.id);
    else if (it.type === 'pattern') {
      if (PL.switchMode) PL.switchMode('visualize');
      if (PL.selectPattern) PL.selectPattern(it.id);
    } else if (it.type === 'dsa') {
      if (PL.switchMode) PL.switchMode('dsa');
      if (PL.dsaSelect) PL.dsaSelect(it.id);
    } else if (it.type === 'theme') {
      const btn = $('themeToggle');
      if (btn) btn.click();
    }
  }

  function openCmd() {
    cmdOpen = true;
    const modal = $('cmdPalette');
    modal.classList.add('open');
    const inp = $('cmdInput');
    inp.value = '';
    renderCmdResults('');
    setTimeout(() => inp.focus(), 20);
  }

  function closeCmd() {
    cmdOpen = false;
    const modal = $('cmdPalette');
    if (modal) modal.classList.remove('open');
  }

  /* ===================== 3. INTERACTIVE DECISION FINDER ===================== */
  const CLUES = [
    { clue: 'Sorted array / target lookup', picks: ['binary-search', 'two-pointers'], why: 'Sorted order lets you halve the search space (O(log n)) or converge from both ends (O(n)).' },
    { clue: 'Contiguous subarray (positive)', picks: ['sliding-window', 'kadanes'], why: 'Monotonic expansion/shrinking runs in O(n) time and O(1) space.' },
    { clue: 'Subarray sum K (with negatives!)', picks: ['prefix-hash', 'kadanes'], why: 'Negatives break Sliding Window — use Prefix Sum + Hash Map to find freq[prefix - k].' },
    { clue: 'Linked list cycle / reverse', picks: ['fast-slow', 'linked-reverse'], why: 'Pointer techniques solve list problems in O(n) time and O(1) extra space.' },
    { clue: 'Next greater / smaller element', picks: ['monotonic-stack'], why: 'A monotonic stack resolves waiting indices in amortized O(n).' },
    { clue: 'Top-K / K-th largest', picks: ['min-heap-topk', 'quick-sort'], why: 'Min-Heap of size k gives O(n log k) time and O(k) space!' },
    { clue: 'Shortest path (unweighted)', picks: ['graph-bfs'], why: 'BFS expands in equal-distance rings — first visit is guaranteed shortest.' },
    { clue: 'Shortest path (positive weights)', picks: ['dijkstra'], why: 'Greedy Min-Heap relaxation locks the closest unsettled node each step.' },
    { clue: 'Task order / prerequisites', picks: ['topo-sort'], why: "Kahn's BFS tracks in-degree 0 nodes and also detects cycles (order.length < V)." },
    { clue: 'Dynamic groups / connectivity', picks: ['union-find'], why: 'DSU answers union & connected queries in near-constant O(α(n)).' },
    { clue: 'Prefix autocomplete / dictionary', picks: ['trie-prefix'], why: 'Tries answer insert & startsWith in O(L), independent of dictionary size.' },
    { clue: 'All valid combos / N-Queens', picks: ['backtracking-queens', 'graph-dfs'], why: 'Follow Choose → Explore → Undo and prune invalid branches early.' },
    { clue: 'Optimal min/max (overlapping choices)', picks: ['dp-coin-change', 'dp-knapsack'], why: 'Memoize or tabulate subproblems when Greedy fails!' },
    { clue: 'Intervals / scheduling max count', picks: ['greedy-intervals'], why: 'Sorting by earliest finish time leaves maximum room for remaining tasks.' },
    { clue: 'Single unique / power of 2 / bits', picks: ['bit-manipulation'], why: 'XOR cancels duplicates and n & (n - 1) clears the lowest set bit.' }
  ];

  function renderCheatClues(selectedIdx) {
    const pillsEl = $('cluePills');
    if (!pillsEl) return;
    pillsEl.innerHTML = CLUES.map((c, i) =>
      `<button class="clue-pill${i === selectedIdx ? ' active' : ''}" data-i="${i}" type="button">${esc(c.clue)}</button>`
    ).join('');
    pillsEl.querySelectorAll('.clue-pill').forEach(btn => {
      btn.addEventListener('click', () => renderCheatClues(Number(btn.dataset.i)));
    });

    const cur = CLUES[selectedIdx || 0];
    const dsaList = global.PATTERN_LAB_DSA || [];
    const cards = cur.picks.map(id => {
      const a = dsaList.find(x => x.id === id);
      if (!a) return '';
      return `
        <div class="clue-rec-card">
          <div>
            <strong>${esc(a.title)}</strong>
            <span class="mini-cx" style="margin-left:6px">${esc(a.time)}</span>
            <p>${esc(a.problem)} — ${esc(a.signal)}</p>
          </div>
          <button class="btn btn-primary btn-sm" data-jump-dsa="${a.id}" type="button">Visualize →</button>
        </div>`;
    }).join('');
    $('clueResult').innerHTML = `<div class="clue-why">${esc(cur.why)}</div><div class="clue-rec-grid">${cards}</div>`;
    $('clueResult').querySelectorAll('[data-jump-dsa]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (PL.switchMode) PL.switchMode('dsa');
        if (PL.dsaSelect) PL.dsaSelect(btn.dataset.jumpDsa);
      });
    });
  }

  /* ===================== 4. BIG-O COMPLEXITY LAB ===================== */
  function fmtOps(x) {
    if (x > 1e12) return '> 10¹²';
    if (x >= 1e9) return (x / 1e9).toFixed(1) + 'B';
    if (x >= 1e6) return (x / 1e6).toFixed(1) + 'M';
    if (x >= 1e3) return (x / 1e3).toFixed(1) + 'K';
    return String(Math.round(x));
  }

  function renderBigO(nVal) {
    const n = Number(nVal) || 20;
    const lbl = $('bigONVal');
    if (lbl) lbl.textContent = String(n);

    const curves = [
      { label: 'O(1)', color: 'var(--emerald)', fn: () => 1 },
      { label: 'O(log n)', color: 'var(--sky)', fn: x => Math.max(1, Math.log2(x)) },
      { label: 'O(n)', color: '#38bdf8', fn: x => x },
      { label: 'O(n log n)', color: 'var(--accent)', fn: x => x * Math.max(1, Math.log2(x)) },
      { label: 'O(n²)', color: 'var(--indigo)', fn: x => x * x },
      { label: 'O(2ⁿ)', color: 'var(--rose)', fn: x => Math.pow(2, Math.min(x, 45)) }
    ];

    // Draw log-scale SVG curves so all 6 classes are legible simultaneously!
    const W = 520, H = 220, padL = 44, padR = 68, padT = 18, padB = 28;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const maxLog = 8; // 10^8 ops benchmark line
    const xAt = frac => padL + frac * plotW;
    const yAt = ops => {
      const lv = Math.min(maxLog, Math.log10(Math.max(1, ops)));
      return padT + plotH * (1 - lv / maxLog);
    };

    let svg = `<svg viewBox="0 0 ${W} ${H}" class="bigo-svg">`;
    // Grid lines
    [0, 2, 4, 6, 8].forEach(p => {
      const y = padT + plotH * (1 - p / maxLog);
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="${p === 8 ? '5 4' : ''}"/>`;
      svg += `<text x="${padL - 7}" y="${y + 4}" text-anchor="end" fill="var(--text-dim)" font-size="10" font-family="var(--font-mono)">10^${p}</text>`;
    });
    // TLE warning label
    svg += `<text x="${W - padR - 4}" y="${padT + 11}" text-anchor="end" fill="var(--rose)" font-size="9.5" font-family="var(--font-mono)">~1s limit (10⁸ ops)</text>`;

    curves.forEach(c => {
      let d = '';
      for (let i = 0; i <= 24; i++) {
        const frac = i / 24;
        const xVal = Math.max(1, frac * n);
        const px = xAt(frac).toFixed(1);
        const py = yAt(c.fn(xVal)).toFixed(1);
        d += (i === 0 ? `M${px},${py}` : ` L${px},${py}`);
      }
      const endY = yAt(c.fn(n));
      svg += `<path d="${d}" fill="none" stroke="${c.color}" stroke-width="2.5" stroke-linecap="round"/>`;
      svg += `<circle cx="${xAt(1).toFixed(1)}" cy="${endY.toFixed(1)}" r="4" fill="${c.color}"/>`;
      svg += `<text x="${xAt(1) + 7}" y="${endY + 4}" fill="${c.color}" font-size="10.5" font-weight="700" font-family="var(--font-mono)">${c.label}</text>`;
    });
    svg += `<text x="${padL + plotW / 2}" y="${H - 6}" text-anchor="middle" fill="var(--text-dim)" font-size="10" font-family="var(--font-mono)">Input size n (0 → ${n}) · log-scale operations</text>`;
    svg += `</svg>`;
    $('bigOChart').innerHTML = svg;

    // Live ops cards + 1-second interview verdict
    $('bigORow').innerHTML = curves.map(c => {
      const ops = c.fn(n);
      const verdict = ops <= 1e7 ? ['ok', 'Fast ✓'] : ops <= 2e8 ? ['warn', 'Borderline'] : ['bad', 'TLE ✗'];
      return `<div class="bigo-card">
        <span class="bigo-name" style="color:${c.color}">${c.label}</span>
        <strong>${fmtOps(ops)}</strong>
        <span class="bigo-badge ${verdict[0]}">${verdict[1]}</span>
      </div>`;
    }).join('');
  }

  /* ===================== 5. FORMULA QUICK CARDS ===================== */
  const FORMULAS = [
    { id: 'centered-pyramid', title: 'Centered Pyramid', eq: 'spaces = n - i - 1  |  stars = 2*i + 1' },
    { id: 'diamond', title: 'Diamond (2n-1)', eq: 'k = i < n ? i : 2n-2-i  |  stars = 2*k + 1' },
    { id: 'hollow-diamond', title: 'Manhattan Diamond', eq: '|i - mid| + |j - mid| == mid  (<= solid, >= box)' },
    { id: 'butterfly', title: 'Butterfly / Crown Gap', eq: 'gap = 2 * (n - 1 - k)' },
    { id: 'pascals-triangle', title: "Pascal's Triangle", eq: 'val = val * (i - j) / (j + 1)' },
    { id: 'concentric-square', title: 'Concentric Matrix', eq: 'val = n - min(i, j, size-1-i, size-1-j)' },
    { id: 'x-pattern', title: 'X-Pattern Diagonals', eq: 'i == j  ||  i + j == n - 1' },
    { id: 'reverse-floyds-triangle', title: "Reverse Floyd's Start", eq: 'num = n * (n + 1) / 2' }
  ];

  function renderFormulaCards() {
    const el = $('formulaCheatGrid');
    if (!el) return;
    el.innerHTML = FORMULAS.map(f => `
      <button class="fcheat-card" data-jump-pat="${f.id}" type="button">
        <strong>${esc(f.title)}</strong>
        <code>${esc(f.eq)}</code>
        <span class="fcheat-go">Open Visualizer →</span>
      </button>`).join('');
    el.querySelectorAll('[data-jump-pat]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (PL.switchMode) PL.switchMode('visualize');
        if (PL.selectPattern) PL.selectPattern(btn.dataset.jumpPat);
      });
    });
  }

  /* ===================== 6. ACTIVE RECALL BLUR TOGGLE ===================== */
  function wireRecallToggle() {
    const btn = $('recallToggleBtn');
    const view = $('codeView');
    if (!btn || !view) return;
    btn.addEventListener('click', () => {
      const on = view.classList.toggle('recall-blur');
      btn.classList.toggle('active', on);
      btn.textContent = on ? 'Reveal Code' : 'Recall Mode';
      if (PL.showToast) PL.showToast(on ? 'Recall Mode ON — key lines blurred! Try writing it from memory.' : 'Code revealed!');
    });
    // Clicking any blurred line reveals just that line temporarily
    view.addEventListener('click', e => {
      if (!view.classList.contains('recall-blur')) return;
      const line = e.target.closest('.code-line');
      if (line) line.classList.toggle('revealed-line');
    });
  }

  /* ===================== INIT ===================== */
  function init() {
    // Wire Command Palette button + modal
    const trigger = $('cmdOpenBtn');
    if (trigger) trigger.addEventListener('click', openCmd);
    const modal = $('cmdPalette');
    if (modal) {
      modal.addEventListener('click', e => { if (e.target === modal) closeCmd(); });
    }
    const inp = $('cmdInput');
    if (inp) {
      inp.addEventListener('input', e => renderCmdResults(e.target.value));
      inp.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          cmdIdx = Math.min(cmdItems.length - 1, cmdIdx + 1);
          updateCmdActive();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          cmdIdx = Math.max(0, cmdIdx - 1);
          updateCmdActive();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          runCmdItem(cmdItems[cmdIdx]);
        } else if (e.key === 'Escape') {
          closeCmd();
        }
      });
    }

    // Global Ctrl+K / Cmd+K shortcut
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        cmdOpen ? closeCmd() : openCmd();
      } else if (e.key === 'Escape' && cmdOpen) {
        closeCmd();
      }
    });

    // Cheat-Sheet interactive widgets
    renderCheatClues(0);
    renderFormulaCards();
    const slider = $('bigOSlider');
    if (slider) {
      renderBigO(slider.value);
      slider.addEventListener('input', e => renderBigO(e.target.value));
    }

    wireRecallToggle();
  }

  PL.burst = burst;
  PL.extrasInit = init;
  PL.openCmd = openCmd;
})(window);
