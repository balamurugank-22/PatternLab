/* ==========================================================
   PatternLab Helpers — Shared Namespace, Syntax Highlighter,
   Trace Builder & Utility Functions
   ========================================================== */
(function (global) {
  'use strict';

  const PL = (global.PATTERN_LAB = global.PATTERN_LAB || { patterns: [] });

  /**
   * Escape HTML special characters safely.
   */
  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Lightweight, dependency-free syntax highlighter for
   * Python, Java, C++, C, and JavaScript.
   */
  function highlightLine(raw, lang) {
    if (!raw) return ' ';
    const kwSets = {
      python: 'for|in|range|if|elif|else|while|return|def|and|or|not|True|False|end|sep|print|chr|ord|min|max|abs|len|int',
      java: 'public|static|void|int|char|boolean|for|while|if|else|return|System|out|print|println|Math|min|max|abs|String|class',
      cpp: 'int|char|bool|void|for|while|if|else|return|cout|endl|min|max|abs|using|namespace|std',
      c: 'int|char|void|for|while|if|else|return|printf|putchar|abs',
      js: 'function|let|const|var|for|while|if|else|return|console|log|String|fromCharCode|Math|min|max|abs|repeat'
    };
    const kwRe = new RegExp('\\b(' + (kwSets[lang] || kwSets.js) + ')\\b', 'g');

    // Separate trailing single-line comment cleanly
    const cmtMarker = lang === 'python' ? '#' : '//';
    let codePart = raw;
    let cmtPart = '';
    let inStr = null;
    for (let idx = 0; idx < raw.length; idx++) {
      const ch = raw[idx];
      if ((ch === '"' || ch === "'") && raw[idx - 1] !== '\\') {
        if (!inStr) inStr = ch;
        else if (inStr === ch) inStr = null;
      }
      if (!inStr) {
        if (cmtMarker === '#' && ch === '#') {
          codePart = raw.slice(0, idx);
          cmtPart = raw.slice(idx);
          break;
        }
        if (cmtMarker === '//' && ch === '/' && raw[idx + 1] === '/') {
          codePart = raw.slice(0, idx);
          cmtPart = raw.slice(idx);
          break;
        }
      }
    }

    // Tokenize strings, numbers, and keywords without overlapping replacements
    const tokens = [];
    const masterRe = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(\d+)\b|\b([A-Za-z_][A-Za-z0-9_]*)\b/g;
    let lastIndex = 0;
    let m;
    while ((m = masterRe.exec(codePart)) !== null) {
      if (m.index > lastIndex) {
        tokens.push(escHtml(codePart.slice(lastIndex, m.index)));
      }
      if (m[1]) {
        tokens.push('<span class="tok-str">' + escHtml(m[1]) + '</span>');
      } else if (m[2]) {
        tokens.push('<span class="tok-num">' + escHtml(m[2]) + '</span>');
      } else if (m[3]) {
        if (kwRe.test(m[3])) {
          kwRe.lastIndex = 0;
          tokens.push('<span class="tok-kw">' + escHtml(m[3]) + '</span>');
        } else {
          tokens.push(escHtml(m[3]));
        }
      }
      lastIndex = masterRe.lastIndex;
    }
    if (lastIndex < codePart.length) {
      tokens.push(escHtml(codePart.slice(lastIndex)));
    }
    if (cmtPart) {
      tokens.push('<span class="tok-cmt">' + escHtml(cmtPart) + '</span>');
    }
    return tokens.join('');
  }

  /**
   * Build a clean trace helper so every pattern emits uniform,
   * well-structured execution events, grid state, stdout, and row summary.
   */
  function createTraceBuilder(rows, cols) {
    const grid = [];
    const rowLines = [];
    for (let r = 0; r < rows; r++) {
      grid.push(new Array(cols).fill(null));
      rowLines.push([]);
    }
    const steps = [];

    return {
      rows,
      cols,
      grid,
      steps,
      meta(role, row, col, vars, explain) {
        steps.push({ role, row, col, kind: 'meta', char: '', vars: Object.assign({}, vars), explain });
      },
      cell(role, row, col, char, kind, vars, explain, reason) {
        if (row >= 0 && row < rows && col >= 0 && col < cols) {
          grid[row][col] = {
            row,
            col,
            char,
            kind,
            reason: reason || explain,
            vars: Object.assign({}, vars)
          };
        }
        steps.push({
          role,
          row,
          col,
          char,
          kind,
          vars: Object.assign({}, vars),
          explain
        });
      },
      newline(row, vars, explain) {
        steps.push({
          role: 'newline',
          row,
          col: cols - 1,
          char: '\n',
          kind: 'meta',
          vars: Object.assign({}, vars),
          explain: explain || ('End of row ' + row + ' → print newline')
        });
      },
      finish(rowSummary, dimNote, stdoutOverride) {
        const stdout = stdoutOverride !== undefined
          ? stdoutOverride
          : grid.map(r => {
              let line = '';
              for (let c = 0; c < r.length; c++) {
                const cell = r[c];
                if (!cell) line += ' ';
                else if (cell.kind === 'space' || cell.kind === 'skip') line += ' ';
                else line += cell.char;
              }
              return line.replace(/\s+$/, '');
            }).join('\n');

        steps.push({
          role: 'done',
          row: rows - 1,
          col: cols - 1,
          char: '',
          kind: 'done',
          vars: {},
          explain: 'Pattern complete! Inspect any cell or scrub the timeline to review.'
        });

        return {
          rows,
          cols,
          grid,
          steps,
          stdout,
          rowSummary: rowSummary || [],
          dimNote: dimNote || ''
        };
      }
    };
  }

  /**
   * Utility: format an array of row strings into a compact mini preview (max 5 rows).
   */
  function makeMiniPreview(pattern) {
    try {
      const tr = pattern.trace(pattern.miniN || 4, '*', pattern.defaultWord || 'ZOHOX');
      const lines = tr.stdout.split('\n');
      const maxRows = 5;
      const sliced = lines.slice(0, maxRows);
      return sliced.join('\n');
    } catch (e) {
      return '* *\n* *';
    }
  }

  /**
   * Copy text to clipboard with fallback.
   */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return Promise.resolve();
  }

  /**
   * Safe localStorage helpers.
   */
  function loadJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  PL.escHtml = escHtml;
  PL.highlightLine = highlightLine;
  PL.createTraceBuilder = createTraceBuilder;
  PL.makeMiniPreview = makeMiniPreview;
  PL.copyText = copyText;
  PL.loadJSON = loadJSON;
  PL.saveJSON = saveJSON;
  PL.registerPatterns = function (list) {
    PL.patterns.push.apply(PL.patterns, list);
  };
})(window);
