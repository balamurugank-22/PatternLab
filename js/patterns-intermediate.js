/* ==========================================================
   PatternLab — Intermediate Patterns (12 Symmetry & Hollow)
   ========================================================== */
(function (global) {
  'use strict';
  const PL = global.PATTERN_LAB;
  const tb = PL.createTraceBuilder;

  const INTERMEDIATE_PATTERNS = [
    /* 11. Centered Pyramid */
    {
      id: 'centered-pyramid',
      title: 'Centered Pyramid',
      difficulty: 'intermediate',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Wipro', 'Accenture'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'The most important symmetry pattern: leading spaces shrink by 1 while odd star counts grow by 2.',
      formula: 'Spaces: n - i - 1 | Stars: 2*i + 1',
      code: {
        python: `for i in range(n):
    for s in range(n - i - 1):
        print(" ", end="")
    for j in range(2 * i + 1):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) {
        System.out.print(" ");
    }
    for (int j = 0; j < 2 * i + 1; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++)
        cout << " ";
    for (int j = 0; j < 2 * i + 1; j++)
        cout << "*";
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++)
        printf(" ");
    for (int j = 0; j < 2 * i + 1; j++)
        printf("*");
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let s = 0; s < n - i - 1; s++) {
    row += " ";
  }
  for (let j = 0; j < 2 * i + 1; j++) {
    row += "*";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        java: { outer: 1, space: 3, inner: 5, print: 6, newline: 8 },
        cpp: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        c: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        js: { outer: 1, space: 4, inner: 6, print: 7, newline: 9 }
      },
      trace(n, sym) {
        const cols = 2 * n - 1;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = n - i - 1;
          const st = 2 * i + 1;
          b.meta('outer', i, 0, { n, i, spaces: sp, stars: st }, `Row ${i}: ${sp} space(s) + ${st} star(s)`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s },
              `(${i}, ${s}): leading space (${s + 1}/${sp})`,
              `spaces = n - i - 1 = ${sp}`);
          }
          for (let j = 0; j < st; j++) {
            b.cell('print', i, sp + j, sym, 'star', { n, i, j, stars: st },
              `(${i}, ${sp + j}): star (${j + 1}/${st})`,
              `stars = 2*i + 1 = ${st}`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: st, preview: ' '.repeat(sp) + sym.repeat(st) });
        }
        return b.finish(rows, `Width = 2n - 1 (${cols}). Master this formula — Diamond, Hollow Pyramid & Hourglass all reuse it!`);
      },
      notes: {
        question: 'Print a centered star pyramid of height n (1, 3, 5, ..., 2n-1 stars).',
        steps: [
          'Count spaces per row: n-1, n-2, ..., 0 → formula is (n - i - 1).',
          'Count stars per row: 1, 3, 5, ..., 2n-1 → formula is (2*i + 1).',
          'Run the space loop first, then the star loop, then newline.'
        ],
        mistake: 'Writing 2 * i stars instead of 2 * i + 1 (produces even counts and shifts the center!).',
        followup: 'Turn it into a Hollow Pyramid, Inverted Pyramid, or Palindromic Number Pyramid.'
      }
    },

    /* 12. Inverted Pyramid */
    {
      id: 'inverted-pyramid',
      title: 'Inverted Pyramid',
      difficulty: 'intermediate',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Wipro', 'Cognizant'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Upside-down centered pyramid where leading spaces grow while stars shrink by 2 each row.',
      formula: 'Spaces: i | Stars: 2*(n - i) - 1',
      code: {
        python: `for i in range(n):
    for s in range(i):
        print(" ", end="")
    for j in range(2 * (n - i) - 1):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < i; s++) {
        System.out.print(" ");
    }
    for (int j = 0; j < 2 * (n - i) - 1; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < i; s++)
        cout << " ";
    for (int j = 0; j < 2 * (n - i) - 1; j++)
        cout << "*";
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < i; s++)
        printf(" ");
    for (int j = 0; j < 2 * (n - i) - 1; j++)
        printf("*");
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let s = 0; s < i; s++) {
    row += " ";
  }
  for (let j = 0; j < 2 * (n - i) - 1; j++) {
    row += "*";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        java: { outer: 1, space: 3, inner: 5, print: 6, newline: 8 },
        cpp: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        c: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        js: { outer: 1, space: 4, inner: 6, print: 7, newline: 9 }
      },
      trace(n, sym) {
        const cols = 2 * n - 1;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = i;
          const st = 2 * (n - i) - 1;
          b.meta('outer', i, 0, { n, i, spaces: sp, stars: st }, `Row ${i}: ${sp} space(s) + ${st} star(s)`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s },
              `(${i}, ${s}): leading space (${s + 1}/${sp})`,
              `spaces = i = ${sp}`);
          }
          for (let j = 0; j < st; j++) {
            b.cell('print', i, sp + j, sym, 'star', { n, i, j, stars: st },
              `(${i}, ${sp + j}): star (${j + 1}/${st})`,
              `stars = 2*(n - i) - 1 = ${st}`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: st, preview: ' '.repeat(sp) + sym.repeat(st) });
        }
        return b.finish(rows, `Exact reverse of Centered Pyramid: replace i with (n - 1 - i)`);
      },
      notes: {
        question: 'Print an inverted centered pyramid of stars of height n.',
        steps: [
          'Spaces grow: 0, 1, 2, ..., n-1 → spaces = i.',
          'Stars shrink by 2: 2n-1, 2n-3, ..., 1 → stars = 2*(n - i) - 1.'
        ],
        mistake: 'Operator precedence mistake: writing 2 * n - i - 1 instead of 2 * (n - i) - 1.',
        followup: 'Stack it above a normal Pyramid to form a Sandglass / Hourglass.'
      }
    },

    /* 13. Hollow Pyramid */
    {
      id: 'hollow-pyramid',
      title: 'Hollow Pyramid',
      difficulty: 'intermediate',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Zoho'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Prints only the two slanted edges and the solid base of a centered pyramid.',
      formula: 'Print * when j == 0 || j == 2*i || i == n - 1',
      code: {
        python: `for i in range(n):
    for s in range(n - i - 1):
        print(" ", end="")
    for j in range(2 * i + 1):
        if j == 0 or j == 2 * i or i == n - 1:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) {
        System.out.print(" ");
    }
    for (int j = 0; j < 2 * i + 1; j++) {
        if (j == 0 || j == 2 * i || i == n - 1)
            System.out.print("*");
        else
            System.out.print(" ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++)
        cout << " ";
    for (int j = 0; j < 2 * i + 1; j++) {
        if (j == 0 || j == 2 * i || i == n - 1)
            cout << "*";
        else
            cout << " ";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++)
        printf(" ");
    for (int j = 0; j < 2 * i + 1; j++) {
        if (j == 0 || j == 2 * i || i == n - 1)
            printf("*");
        else
            printf(" ");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let s = 0; s < n - i - 1; s++) {
    row += " ";
  }
  for (let j = 0; j < 2 * i + 1; j++) {
    if (j === 0 || j === 2 * i || i === n - 1) {
      row += "*";
    } else {
      row += " ";
    }
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, space: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 9 },
        java: { outer: 1, space: 3, inner: 5, cond: 6, print: 7, skip: 9, newline: 11 },
        cpp: { outer: 1, space: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 10 },
        c: { outer: 1, space: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 10 },
        js: { outer: 1, space: 4, inner: 6, cond: 7, print: 8, skip: 10, newline: 13 }
      },
      trace(n, sym) {
        const cols = 2 * n - 1;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = n - i - 1;
          const st = 2 * i + 1;
          let line = ' '.repeat(sp);
          let printed = 0;
          b.meta('outer', i, 0, { n, i, spaces: sp }, `Row ${i}: border-only pyramid`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s }, `(${i}, ${s}): leading space`, `spaces = n - i - 1`);
          }
          for (let j = 0; j < st; j++) {
            const ok = j === 0 || j === 2 * i || i === n - 1;
            const why = i === n - 1 ? 'base row (i==n-1)' : j === 0 ? 'left slant (j==0)' : j === 2 * i ? 'right slant (j==2*i)' : 'hollow inside';
            if (ok) {
              b.cell('print', i, sp + j, sym, 'star', { n, i, j, border: true }, `(${i}, ${sp + j}): ${why} → print ${sym}`, why);
              line += sym;
              printed++;
            } else {
              b.cell('skip', i, sp + j, ' ', 'skip', { n, i, j, border: false }, `(${i}, ${sp + j}): interior → skip`, why);
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: printed, preview: line });
        }
        return b.finish(rows, `Tip: Every hollow shape = solid shape loops + simple boundary IF condition`);
      },
      notes: {
        question: 'Print a hollow centered pyramid of height n with a solid bottom edge.',
        steps: [
          'Start with the exact Centered Pyramid loops.',
          'Inside the j loop (0 to 2*i), keep only first char (j == 0), last char (j == 2*i), or bottom row (i == n - 1).'
        ],
        mistake: 'Checking j == 2*i + 1 instead of j == 2*i (off by one, since j stops at 2*i!).',
        followup: 'Remove the i == n - 1 check and mirror downward to create a Hollow Diamond.'
      }
    },

    /* 14. Diamond Pattern */
    {
      id: 'diamond',
      title: 'Diamond Pattern',
      difficulty: 'intermediate',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Amazon', 'Zoho', 'Accenture'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Top-3 most asked placement star pattern: combines a Centered Pyramid with a shorter Inverted Pyramid.',
      formula: 'For i = 0..2n-2, let k = (i < n) ? i : 2n - 2 - i; spaces = n - 1 - k, stars = 2*k + 1',
      miniN: 3,
      code: {
        python: `for i in range(2 * n - 1):
    k = i if i < n else 2 * n - 2 - i
    for s in range(n - 1 - k):
        print(" ", end="")
    for j in range(2 * k + 1):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = (i < n) ? i : 2 * n - 2 - i;
    for (int s = 0; s < n - 1 - k; s++) {
        System.out.print(" ");
    }
    for (int j = 0; j < 2 * k + 1; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = (i < n) ? i : 2 * n - 2 - i;
    for (int s = 0; s < n - 1 - k; s++)
        cout << " ";
    for (int j = 0; j < 2 * k + 1; j++)
        cout << "*";
    cout << endl;
}`,
        c: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = (i < n) ? i : 2 * n - 2 - i;
    for (int s = 0; s < n - 1 - k; s++)
        printf(" ");
    for (int j = 0; j < 2 * k + 1; j++)
        printf("*");
    printf("\\n");
}`,
        js: `for (let i = 0; i < 2 * n - 1; i++) {
  const k = i < n ? i : 2 * n - 2 - i;
  let row = "";
  for (let s = 0; s < n - 1 - k; s++) {
    row += " ";
  }
  for (let j = 0; j < 2 * k + 1; j++) {
    row += "*";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, cond: 2, space: 4, inner: 5, print: 6, newline: 7 },
        java: { outer: 1, cond: 2, space: 4, inner: 6, print: 7, newline: 9 },
        cpp: { outer: 1, cond: 2, space: 4, inner: 5, print: 6, newline: 7 },
        c: { outer: 1, cond: 2, space: 4, inner: 5, print: 6, newline: 7 },
        js: { outer: 1, cond: 2, space: 5, inner: 7, print: 8, newline: 10 }
      },
      trace(n, sym) {
        const size = 2 * n - 1;
        const b = tb(size, size);
        const rows = [];
        for (let i = 0; i < size; i++) {
          const k = i < n ? i : size - 1 - i;
          const sp = n - 1 - k;
          const st = 2 * k + 1;
          b.meta('outer', i, 0, { n, i, k, spaces: sp, stars: st }, `Row ${i}: mirrored depth k = ${k} → ${sp} space(s), ${st} star(s)`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, k, s }, `(${i}, ${s}): leading space`, `spaces = n - 1 - k = ${sp}`);
          }
          for (let j = 0; j < st; j++) {
            b.cell('print', i, sp + j, sym, 'star', { n, i, k, j }, `(${i}, ${sp + j}): diamond star`, `stars = 2*k + 1 = ${st}`);
          }
          b.newline(i, { n, i, k });
          rows.push({ i, spaces: sp, chars: st, preview: ' '.repeat(sp) + sym.repeat(st) });
        }
        return b.finish(rows, `Half-height n = ${n} → full diamond is ${size} × ${size} (no duplicated middle row!)`);
      },
      notes: {
        question: 'Print a symmetric diamond of stars with half-height n (total 2n - 1 rows).',
        steps: [
          'Notice the mirror symmetry around the middle row (i = n - 1).',
          'Define a helper index k = i (top half) or k = 2n - 2 - i (bottom half).',
          'Reuse the exact pyramid formulas: spaces = n - 1 - k, stars = 2*k + 1.'
        ],
        mistake: 'Writing two separate loops both of size n, which prints the widest middle row twice!',
        followup: 'Solve it with Manhattan distance: |i - (n-1)| + |j - (n-1)| <= n - 1.'
      }
    },

    /* 15. Hollow Diamond */
    {
      id: 'hollow-diamond',
      title: 'Hollow Diamond',
      difficulty: 'intermediate',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['Infosys', 'Zoho', 'Amazon', 'Capgemini'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Uses the Manhattan distance trick for an ultra-clean 5-line hollow diamond.',
      formula: 'Print * when |i - mid| + |j - mid| == n - 1  (mid = n - 1)',
      miniN: 3,
      code: {
        python: `size = 2 * n - 1
mid = n - 1
for i in range(size):
    for j in range(size):
        if abs(i - mid) + abs(j - mid) == mid:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `int size = 2 * n - 1, mid = n - 1;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        if (Math.abs(i - mid) + Math.abs(j - mid) == mid)
            System.out.print("*");
        else
            System.out.print(" ");
    }
    System.out.println();
}`,
        cpp: `int size = 2 * n - 1, mid = n - 1;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        if (abs(i - mid) + abs(j - mid) == mid)
            cout << "*";
        else
            cout << " ";
    }
    cout << endl;
}`,
        c: `int size = 2 * n - 1, mid = n - 1;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        if (abs(i - mid) + abs(j - mid) == mid)
            printf("*");
        else
            printf(" ");
    }
    printf("\\n");
}`,
        js: `const size = 2 * n - 1, mid = n - 1;
for (let i = 0; i < size; i++) {
  let row = "";
  for (let j = 0; j < size; j++) {
    row += Math.abs(i - mid) + Math.abs(j - mid) === mid ? "*" : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 9 },
        java: { outer: 2, inner: 3, cond: 4, print: 5, skip: 7, newline: 9 },
        cpp: { outer: 2, inner: 3, cond: 4, print: 5, skip: 7, newline: 9 },
        c: { outer: 2, inner: 3, cond: 4, print: 5, skip: 7, newline: 9 },
        js: { outer: 2, inner: 4, cond: 5, print: 5, skip: 5, newline: 7 }
      },
      trace(n, sym) {
        const size = 2 * n - 1;
        const mid = n - 1;
        const b = tb(size, size);
        const rows = [];
        for (let i = 0; i < size; i++) {
          let line = '';
          let count = 0;
          b.meta('outer', i, 0, { n, i, mid }, `Row ${i}: check Manhattan distance == ${mid}`);
          for (let j = 0; j < size; j++) {
            const dist = Math.abs(i - mid) + Math.abs(j - mid);
            if (dist === mid) {
              b.cell('print', i, j, sym, 'star', { n, i, j, dist },
                `(${i}, ${j}): |${i}-${mid}| + |${j}-${mid}| = ${dist} == ${mid} → print ${sym}`,
                `Manhattan distance ${dist} == mid (${mid})`);
              line += sym;
              count++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { n, i, j, dist },
                `(${i}, ${j}): dist = ${dist} ≠ ${mid} → space`,
                `Distance ${dist} ${dist < mid ? '< mid (inside)' : '> mid (outside)'}`);
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: Math.abs(i - mid), chars: count, preview: line.replace(/\s+$/, '') });
        }
        return b.finish(rows, `Grid: ${size} × ${size}, center = (${mid}, ${mid}). Interviewers LOVE the Manhattan distance solution!`);
      },
      notes: {
        question: 'Print a hollow diamond of radius n - 1 (total 2n - 1 rows).',
        steps: [
          'Think of a grid centered at (mid, mid) where mid = n - 1.',
          'Every cell on a diamond border has exact Manhattan distance |i - mid| + |j - mid| == mid.',
          'Change == to <= for a solid diamond, or >= for a Diamond-in-Box!'
        ],
        mistake: 'Writing four messy nested space/star loops instead of remembering the one-line Manhattan equation.',
        followup: 'Replace == with >= to immediately produce the classic Zoho "Diamond in Hollow Box" pattern!'
      }
    },

    /* 16. Hourglass / Sandglass */
    {
      id: 'hourglass',
      title: 'Hourglass (Sandglass)',
      difficulty: 'intermediate',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Wipro', 'Cognizant'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Inverted pyramid stacked directly on top of an upright pyramid sharing the center waist.',
      formula: 'k = |n - 1 - i| | Spaces: n - 1 - k | Stars: 2*k + 1',
      miniN: 3,
      code: {
        python: `for i in range(2 * n - 1):
    k = abs(n - 1 - i)
    for s in range(n - 1 - k):
        print(" ", end="")
    for j in range(2 * k + 1):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = Math.abs(n - 1 - i);
    for (int s = 0; s < n - 1 - k; s++) {
        System.out.print(" ");
    }
    for (int j = 0; j < 2 * k + 1; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = abs(n - 1 - i);
    for (int s = 0; s < n - 1 - k; s++)
        cout << " ";
    for (int j = 0; j < 2 * k + 1; j++)
        cout << "*";
    cout << endl;
}`,
        c: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = abs(n - 1 - i);
    for (int s = 0; s < n - 1 - k; s++)
        printf(" ");
    for (int j = 0; j < 2 * k + 1; j++)
        printf("*");
    printf("\\n");
}`,
        js: `for (let i = 0; i < 2 * n - 1; i++) {
  const k = Math.abs(n - 1 - i);
  console.log(" ".repeat(n - 1 - k) + "*".repeat(2 * k + 1));
}`
      },
      lineMap: {
        python: { outer: 1, cond: 2, space: 4, inner: 5, print: 6, newline: 7 },
        java: { outer: 1, cond: 2, space: 4, inner: 6, print: 7, newline: 9 },
        cpp: { outer: 1, cond: 2, space: 4, inner: 5, print: 6, newline: 7 },
        c: { outer: 1, cond: 2, space: 4, inner: 5, print: 6, newline: 7 },
        js: { outer: 1, cond: 2, print: 3, newline: 3 }
      },
      trace(n, sym) {
        const size = 2 * n - 1;
        const b = tb(size, size);
        const rows = [];
        for (let i = 0; i < size; i++) {
          const k = Math.abs(n - 1 - i);
          const sp = n - 1 - k;
          const st = 2 * k + 1;
          b.meta('outer', i, 0, { n, i, k, spaces: sp, stars: st }, `Row ${i}: k = |${n - 1} - ${i}| = ${k}`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, k, s }, `(${i}, ${s}): leading space`, `spaces = n - 1 - k = ${sp}`);
          }
          for (let j = 0; j < st; j++) {
            b.cell('print', i, sp + j, sym, 'star', { n, i, k, j }, `(${i}, ${sp + j}): hourglass star`, `stars = 2*k + 1 = ${st}`);
          }
          b.newline(i, { n, i, k });
          rows.push({ i, spaces: sp, chars: st, preview: ' '.repeat(sp) + sym.repeat(st) });
        }
        return b.finish(rows, `Hourglass is ${size} × ${size}: k shrinks n-1 → 0 → n-1`);
      },
      notes: {
        question: 'Print a sandglass / hourglass star pattern of width 2n - 1.',
        steps: [
          'Notice distance from the center row is k = |n - 1 - i|.',
          'At top & bottom, k = n - 1 (widest). At the waist, k = 0 (1 star).',
          'Reuse spaces = n - 1 - k and stars = 2*k + 1.'
        ],
        mistake: 'Repeating the single-star waist row twice when writing two separate loops.',
        followup: 'Make it hollow by keeping only j == 0, j == 2*k, or top/bottom rows.'
      }
    },

    /* 17. Butterfly Pattern */
    {
      id: 'butterfly',
      title: 'Butterfly Pattern',
      difficulty: 'intermediate',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Accenture', 'Zoho', 'Cognizant'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'An interview favorite: two symmetric wings separated by a shrinking-then-growing center gap.',
      formula: 'Left: k+1 stars | Gap: 2*(n - 1 - k) spaces | Right: k+1 stars',
      miniN: 3,
      code: {
        python: `for i in range(2 * n):
    k = i if i < n else 2 * n - 1 - i
    print("*" * (k + 1), end="")
    print(" " * (2 * (n - 1 - k)), end="")
    print("*" * (k + 1))`,
        java: `for (int i = 0; i < 2 * n; i++) {
    int k = (i < n) ? i : 2 * n - 1 - i;
    for (int j = 0; j <= k; j++) System.out.print("*");
    for (int s = 0; s < 2 * (n - 1 - k); s++) System.out.print(" ");
    for (int j = 0; j <= k; j++) System.out.print("*");
    System.out.println();
}`,
        cpp: `for (int i = 0; i < 2 * n; i++) {
    int k = (i < n) ? i : 2 * n - 1 - i;
    for (int j = 0; j <= k; j++) cout << "*";
    for (int s = 0; s < 2 * (n - 1 - k); s++) cout << " ";
    for (int j = 0; j <= k; j++) cout << "*";
    cout << endl;
}`,
        c: `for (int i = 0; i < 2 * n; i++) {
    int k = (i < n) ? i : 2 * n - 1 - i;
    for (int j = 0; j <= k; j++) printf("*");
    for (int s = 0; s < 2 * (n - 1 - k); s++) printf(" ");
    for (int j = 0; j <= k; j++) printf("*");
    printf("\\n");
}`,
        js: `for (let i = 0; i < 2 * n; i++) {
  const k = i < n ? i : 2 * n - 1 - i;
  const wing = "*".repeat(k + 1);
  const gap = " ".repeat(2 * (n - 1 - k));
  console.log(wing + gap + wing);
}`
      },
      lineMap: {
        python: { outer: 1, cond: 2, print: 3, space: 4, newline: 5 },
        java: { outer: 1, cond: 2, inner: 3, print: 3, space: 4, newline: 6 },
        cpp: { outer: 1, cond: 2, inner: 3, print: 3, space: 4, newline: 6 },
        c: { outer: 1, cond: 2, inner: 3, print: 3, space: 4, newline: 6 },
        js: { outer: 1, cond: 2, print: 3, space: 4, newline: 5 }
      },
      trace(n, sym) {
        const rowsN = 2 * n;
        const cols = 2 * n;
        const b = tb(rowsN, cols);
        const rows = [];
        for (let i = 0; i < rowsN; i++) {
          const k = i < n ? i : rowsN - 1 - i;
          const wing = k + 1;
          const gap = 2 * (n - 1 - k);
          b.meta('outer', i, 0, { n, i, k, wing, gap }, `Row ${i}: wing=${wing}, gap=${gap}, wing=${wing}`);
          let col = 0;
          for (let j = 0; j < wing; j++, col++) {
            b.cell('print', i, col, sym, 'star', { n, i, k, j }, `(${i}, ${col}): left wing star`, `Left wing (${j + 1}/${wing})`);
          }
          for (let s = 0; s < gap; s++, col++) {
            b.cell('space', i, col, '·', 'space', { n, i, k, s }, `(${i}, ${col}): center gap space`, `gap = 2*(n-1-k) = ${gap}`);
          }
          for (let j = 0; j < wing; j++, col++) {
            b.cell('print', i, col, sym, 'star', { n, i, k, j }, `(${i}, ${col}): right wing star`, `Right wing (${j + 1}/${wing})`);
          }
          b.newline(i, { n, i, k });
          rows.push({ i, spaces: gap, chars: wing * 2, preview: sym.repeat(wing) + ' '.repeat(gap) + sym.repeat(wing) });
        }
        return b.finish(rows, `Width invariant: (k+1) + 2(n-1-k) + (k+1) = 2n (${cols})`);
      },
      notes: {
        question: 'Print a symmetric Butterfly pattern of wing size n (2n rows × 2n columns).',
        steps: [
          'Think of every row as 3 segments: [left wing] + [center gap] + [right wing].',
          'For row k (0..n-1): wing = k + 1, gap = 2*(n - 1 - k).',
          'Mirror k back down for the bottom half.'
        ],
        mistake: 'Using only (n - 1 - k) gap spaces instead of 2*(n - 1 - k), which breaks the vertical alignment of the right wing.',
        followup: 'Make it a Hollow Butterfly (Hard section!) by hollowing out the interior of both wings.'
      }
    },

    /* 18. Hollow Right Triangle */
    {
      id: 'hollow-right-triangle',
      title: 'Hollow Right Triangle',
      difficulty: 'intermediate',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['TCS', 'Wipro', 'Mindtree'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Prints the vertical left leg, horizontal base, and diagonal hypotenuse of a right triangle.',
      formula: 'Print * when j == 0 || j == i || i == n - 1',
      code: {
        python: `for i in range(n):
    for j in range(i + 1):
        if j == 0 or j == i or i == n - 1:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        if (j == 0 || j == i || i == n - 1)
            System.out.print("*");
        else
            System.out.print(" ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        if (j == 0 || j == i || i == n - 1)
            cout << "*";
        else
            cout << " ";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        if (j == 0 || j == i || i == n - 1)
            printf("*");
        else
            printf(" ");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j <= i; j++) {
    row += (j === 0 || j === i || i === n - 1) ? "*" : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 7 },
        java: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 8 },
        cpp: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 8 },
        c: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 8 },
        js: { outer: 1, inner: 3, cond: 4, print: 4, skip: 4, newline: 6 }
      },
      trace(n, sym) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          let line = '';
          let cnt = 0;
          b.meta('outer', i, 0, { n, i }, `Row ${i}: borders at j=0, j=${i}, or i=${n - 1}`);
          for (let j = 0; j <= i; j++) {
            const ok = j === 0 || j === i || i === n - 1;
            const why = j === 0 ? 'left leg (j==0)' : j === i ? 'hypotenuse (j==i)' : i === n - 1 ? 'base (i==n-1)' : 'interior';
            if (ok) {
              b.cell('print', i, j, sym, 'star', { n, i, j }, `(${i}, ${j}): ${why} → print ${sym}`, why);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { n, i, j }, `(${i}, ${j}): hollow interior`, why);
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: cnt, preview: line });
        }
        return b.finish(rows, `3 conditions = 3 sides of the triangle!`);
      },
      notes: {
        question: 'Print a hollow right-angled triangle of height n.',
        steps: [
          'Identify the 3 sides: left vertical (j == 0), diagonal hypotenuse (j == i), and bottom edge (i == n - 1).',
          'OR those 3 conditions together inside a standard right-triangle loop.'
        ],
        mistake: 'Forgetting to handle the interior spaces, collapsing the hypotenuse onto the left edge.',
        followup: 'Flip it vertically so the base is at the top (i == 0).'
      }
    },

    /* 19. Half Diamond / Right Arrow */
    {
      id: 'half-diamond',
      title: 'Half Diamond (Arrow)',
      difficulty: 'intermediate',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Tech Mahindra'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Grows from 1 star up to n stars, then shrinks smoothly back down to 1.',
      formula: 'Rows: 2n - 1 | Stars(i) = (i < n) ? i + 1 : 2n - 1 - i',
      miniN: 3,
      code: {
        python: `for i in range(2 * n - 1):
    stars = i + 1 if i < n else 2 * n - 1 - i
    for j in range(stars):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < 2 * n - 1; i++) {
    int stars = (i < n) ? i + 1 : 2 * n - 1 - i;
    for (int j = 0; j < stars; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < 2 * n - 1; i++) {
    int stars = (i < n) ? i + 1 : 2 * n - 1 - i;
    for (int j = 0; j < stars; j++)
        cout << "*";
    cout << endl;
}`,
        c: `for (int i = 0; i < 2 * n - 1; i++) {
    int stars = (i < n) ? i + 1 : 2 * n - 1 - i;
    for (int j = 0; j < stars; j++)
        printf("*");
    printf("\\n");
}`,
        js: `for (let i = 0; i < 2 * n - 1; i++) {
  const stars = i < n ? i + 1 : 2 * n - 1 - i;
  console.log("*".repeat(stars));
}`
      },
      lineMap: {
        python: { outer: 1, cond: 2, inner: 3, print: 4, newline: 5 },
        java: { outer: 1, cond: 2, inner: 3, print: 4, newline: 6 },
        cpp: { outer: 1, cond: 2, inner: 3, print: 4, newline: 5 },
        c: { outer: 1, cond: 2, inner: 3, print: 4, newline: 5 },
        js: { outer: 1, cond: 2, print: 3, newline: 3 }
      },
      trace(n, sym) {
        const rowsN = 2 * n - 1;
        const b = tb(rowsN, n);
        const rows = [];
        for (let i = 0; i < rowsN; i++) {
          const stars = i < n ? i + 1 : rowsN - i;
          b.meta('outer', i, 0, { n, i, stars }, `Row ${i}: stars = ${stars}`);
          for (let j = 0; j < stars; j++) {
            b.cell('print', i, j, sym, 'star', { n, i, j, stars }, `(${i}, ${j}): star ${j + 1}/${stars}`, `stars = ${stars}`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: stars, preview: sym.repeat(stars) });
        }
        return b.finish(rows, `Peaks once at row n-1 (${n - 1}) with ${n} stars`);
      },
      notes: {
        question: 'Print a right-pointing half diamond with peak width n.',
        steps: [
          'Total rows = 2n - 1 (n growing rows, n-1 shrinking rows).',
          'Or write a single formula: stars = n - |n - 1 - i|.'
        ],
        mistake: 'Printing the peak row of n stars twice.',
        followup: 'Right-align it by adding (n - stars) leading spaces!'
      }
    },

    /* 20. Solid Rhombus */
    {
      id: 'solid-rhombus',
      title: 'Solid Rhombus',
      difficulty: 'intermediate',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Cognizant'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'A slanted square: leading spaces decrease by 1 each row while star count stays constant at n.',
      formula: 'Spaces: n - i - 1 | Stars: always n',
      code: {
        python: `for i in range(n):
    for s in range(n - i - 1):
        print(" ", end="")
    for j in range(n):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) {
        System.out.print(" ");
    }
    for (int j = 0; j < n; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++)
        cout << " ";
    for (int j = 0; j < n; j++)
        cout << "*";
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++)
        printf(" ");
    for (int j = 0; j < n; j++)
        printf("*");
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  console.log(" ".repeat(n - i - 1) + "*".repeat(n));
}`
      },
      lineMap: {
        python: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        java: { outer: 1, space: 3, inner: 5, print: 6, newline: 8 },
        cpp: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        c: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        js: { outer: 1, print: 2, newline: 2 }
      },
      trace(n, sym) {
        const cols = 2 * n - 1;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = n - i - 1;
          b.meta('outer', i, 0, { n, i, spaces: sp, stars: n }, `Row ${i}: shift by ${sp} space(s), then ${n} stars`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s }, `(${i}, ${s}): slant offset space`, `spaces = n - i - 1 = ${sp}`);
          }
          for (let j = 0; j < n; j++) {
            b.cell('print', i, sp + j, sym, 'star', { n, i, j }, `(${i}, ${sp + j}): rhombus star`, `Constant width n = ${n}`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: n, preview: ' '.repeat(sp) + sym.repeat(n) });
        }
        return b.finish(rows, `Just a Solid Square shifted left by 1 column per row!`);
      },
      notes: {
        question: 'Print a tilted solid rhombus of side n.',
        steps: [
          'Prefix each row of a Solid Square with (n - i - 1) spaces.',
          'The inner loop stays fixed at n stars.'
        ],
        mistake: 'Using i + 1 stars instead of n stars (which prints a mirror triangle instead of a rhombus).',
        followup: 'Turn it into a Hollow Rhombus by adding the Hollow Square border condition.'
      }
    },

    /* 21. Hollow Rhombus */
    {
      id: 'hollow-rhombus',
      title: 'Hollow Rhombus',
      difficulty: 'intermediate',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['Infosys', 'Accenture', 'Wipro'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Combines leading-space slanting with the classic Hollow Square border condition.',
      formula: 'Spaces: n - i - 1 | Border: i==0 || i==n-1 || j==0 || j==n-1',
      code: {
        python: `for i in range(n):
    for s in range(n - i - 1):
        print(" ", end="")
    for j in range(n):
        if i == 0 or i == n - 1 or j == 0 or j == n - 1:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) {
        System.out.print(" ");
    }
    for (int j = 0; j < n; j++) {
        if (i == 0 || i == n - 1 || j == 0 || j == n - 1)
            System.out.print("*");
        else
            System.out.print(" ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++)
        cout << " ";
    for (int j = 0; j < n; j++) {
        if (i == 0 || i == n - 1 || j == 0 || j == n - 1)
            cout << "*";
        else
            cout << " ";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++)
        printf(" ");
    for (int j = 0; j < n; j++) {
        if (i == 0 || i == n - 1 || j == 0 || j == n - 1)
            printf("*");
        else
            printf(" ");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = " ".repeat(n - i - 1);
  for (let j = 0; j < n; j++) {
    row += (i === 0 || i === n - 1 || j === 0 || j === n - 1) ? "*" : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, space: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 9 },
        java: { outer: 1, space: 3, inner: 5, cond: 6, print: 7, skip: 9, newline: 11 },
        cpp: { outer: 1, space: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 10 },
        c: { outer: 1, space: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 10 },
        js: { outer: 1, space: 2, inner: 3, cond: 4, print: 4, skip: 4, newline: 6 }
      },
      trace(n, sym) {
        const cols = 2 * n - 1;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = n - i - 1;
          let line = ' '.repeat(sp);
          let cnt = 0;
          b.meta('outer', i, 0, { n, i, spaces: sp }, `Row ${i}: offset ${sp} + hollow square row`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s }, `(${i}, ${s}): leading slant space`, `spaces = n - i - 1`);
          }
          for (let j = 0; j < n; j++) {
            const ok = i === 0 || i === n - 1 || j === 0 || j === n - 1;
            if (ok) {
              b.cell('print', i, sp + j, sym, 'star', { n, i, j }, `(${i}, ${sp + j}): border edge → print ${sym}`, `Hollow square border condition TRUE`);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, sp + j, ' ', 'skip', { n, i, j }, `(${i}, ${sp + j}): interior → space`, `Hollow square border condition FALSE`);
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: cnt, preview: line });
        }
        return b.finish(rows, `Reuses the exact Hollow Square condition shifted by (n - i - 1) spaces`);
      },
      notes: {
        question: 'Print a hollow slanted rhombus of side n.',
        steps: [
          'Combine two patterns you already know: leading spaces (n - i - 1) + Hollow Square.',
          'Think modularly — interviewers value decomposing complex shapes into simple building blocks.'
        ],
        mistake: 'Including leading spaces in the j coordinate check (keep s and j as separate loops!).',
        followup: 'Tilt the rhombus in the opposite direction (use s < i leading spaces).'
      }
    },

    /* 22. X-Pattern (Cross Diagonals) */
    {
      id: 'x-pattern',
      title: 'X-Pattern (Diagonals)',
      difficulty: 'intermediate',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['Zoho', 'Amazon', 'TCS', 'Infosys'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Prints both the primary and secondary diagonals of a square matrix — classic Zoho interview opener!',
      formula: 'Print when i == j (main diagonal) OR i + j == n - 1 (anti-diagonal)',
      code: {
        python: `for i in range(n):
    for j in range(n):
        if i == j or i + j == n - 1:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i == j || i + j == n - 1)
            System.out.print("*");
        else
            System.out.print(" ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i == j || i + j == n - 1)
            cout << "*";
        else
            cout << " ";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i == j || i + j == n - 1)
            printf("*");
        else
            printf(" ");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j < n; j++) {
    row += (i === j || i + j === n - 1) ? "*" : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 7 },
        java: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 8 },
        cpp: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 8 },
        c: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 8 },
        js: { outer: 1, inner: 3, cond: 4, print: 4, skip: 4, newline: 6 }
      },
      trace(n, sym) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          let line = '';
          let cnt = 0;
          b.meta('outer', i, 0, { n, i }, `Row ${i}: diagonal positions at j=${i} and j=${n - 1 - i}`);
          for (let j = 0; j < n; j++) {
            const d1 = i === j;
            const d2 = i + j === n - 1;
            if (d1 || d2) {
              const why = (d1 && d2) ? 'center intersection (both diagonals)' : d1 ? 'main diagonal (i==j)' : 'anti-diagonal (i+j==n-1)';
              b.cell('print', i, j, sym, 'star', { n, i, j, d1, d2 }, `(${i}, ${j}): ${why} → print ${sym}`, why);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { n, i, j, d1, d2 }, `(${i}, ${j}): off-diagonal → space`, 'Neither i==j nor i+j==n-1');
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: cnt, preview: line.replace(/\s+$/, '') });
        }
        return b.finish(rows, `For odd n, the two diagonals intersect at (${Math.floor(n / 2)}, ${Math.floor(n / 2)})`);
      },
      notes: {
        question: 'Print an X pattern of size n × n (Zoho classic: often asked with a string like "PROGRAM"!).',
        steps: [
          'Main diagonal (top-left to bottom-right): i == j.',
          'Anti-diagonal (top-right to bottom-left): i + j == n - 1.',
          'Combine both with logical OR inside an n × n loop.'
        ],
        mistake: 'Writing i + j == n (1-indexed formula) in a 0-indexed loop!',
        followup: 'Zoho twist: Given an odd-length string like "PROGRAM", print str[j] instead of * on the X!'
      }
    },

    /* 23. Hollow Inverted Pyramid */
    {
      id: 'hollow-inverted-pyramid',
      title: 'Hollow Inverted Pyramid',
      difficulty: 'intermediate',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Wipro'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Top solid bar with converging slanted hollow borders meeting at the bottom tip.',
      formula: 'Spaces: i | Border: i == 0 || j == 0 || j == 2*(n - i) - 2',
      code: {
        python: `for i in range(n):
    for s in range(i):
        print(" ", end="")
    width = 2 * (n - i) - 1
    for j in range(width):
        if i == 0 or j == 0 or j == width - 1:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < i; s++) System.out.print(" ");
    int width = 2 * (n - i) - 1;
    for (int j = 0; j < width; j++) {
        System.out.print((i == 0 || j == 0 || j == width - 1) ? "*" : " ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < i; s++) cout << " ";
    int width = 2 * (n - i) - 1;
    for (int j = 0; j < width; j++)
        cout << ((i == 0 || j == 0 || j == width - 1) ? "*" : " ");
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < i; s++) printf(" ");
    int width = 2 * (n - i) - 1;
    for (int j = 0; j < width; j++)
        printf((i == 0 || j == 0 || j == width - 1) ? "*" : " ");
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  const width = 2 * (n - i) - 1;
  let row = " ".repeat(i);
  for (let j = 0; j < width; j++) {
    row += (i === 0 || j === 0 || j === width - 1) ? "*" : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, space: 3, inner: 5, cond: 6, print: 7, skip: 9, newline: 10 },
        java: { outer: 1, space: 2, inner: 4, cond: 5, print: 5, skip: 5, newline: 7 },
        cpp: { outer: 1, space: 2, inner: 4, cond: 5, print: 5, skip: 5, newline: 6 },
        c: { outer: 1, space: 2, inner: 4, cond: 5, print: 5, skip: 5, newline: 6 },
        js: { outer: 1, space: 3, inner: 4, cond: 5, print: 5, skip: 5, newline: 7 }
      },
      trace(n, sym) {
        const cols = 2 * n - 1;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = i;
          const width = 2 * (n - i) - 1;
          let line = ' '.repeat(sp);
          let cnt = 0;
          b.meta('outer', i, 0, { n, i, spaces: sp, width }, `Row ${i}: ${sp} space(s), width=${width}`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s }, `(${i}, ${s}): leading space`, `spaces = i = ${sp}`);
          }
          for (let j = 0; j < width; j++) {
            const ok = i === 0 || j === 0 || j === width - 1;
            const why = i === 0 ? 'top edge (i==0)' : j === 0 ? 'left slant (j==0)' : j === width - 1 ? 'right slant (j==width-1)' : 'hollow inside';
            if (ok) {
              b.cell('print', i, sp + j, sym, 'star', { n, i, j, width }, `(${i}, ${sp + j}): ${why}`, why);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, sp + j, ' ', 'skip', { n, i, j, width }, `(${i}, ${sp + j}): interior skip`, why);
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: cnt, preview: line });
        }
        return b.finish(rows, `Storing width = 2*(n - i) - 1 makes the right-border check super clean: j == width - 1`);
      },
      notes: {
        question: 'Print an inverted hollow pyramid of height n with a solid top edge.',
        steps: [
          'Use the Inverted Pyramid loop structure (spaces = i, width = 2*(n - i) - 1).',
          'Keep only the top row (i == 0), left edge (j == 0), and right edge (j == width - 1).'
        ],
        mistake: 'Checking j == width instead of j == width - 1 (missing the entire right slant!).',
        followup: 'Stack on top of a Hollow Pyramid to form a Hollow Hourglass!'
      }
    },

    /* 24. Hollow Inverted Right Triangle */
    {
      id: 'hollow-inverted-right-triangle',
      title: 'Hollow Inverted Triangle',
      difficulty: 'intermediate',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['TCS', 'Wipro', 'Cognizant'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Top horizontal leg, left vertical leg, and diagonal hypotenuse of an inverted right triangle.',
      formula: 'Loop j = 0..n-i-1 | Print * if i == 0 || j == 0 || j == n - i - 1',
      code: {
        python: `for i in range(n):
    for j in range(n - i):
        if i == 0 or j == 0 or j == n - i - 1:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n - i; j++) {
        System.out.print((i == 0 || j == 0 || j == n - i - 1) ? "*" : " ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n - i; j++)
        cout << ((i == 0 || j == 0 || j == n - i - 1) ? "*" : " ");
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n - i; j++)
        printf((i == 0 || j == 0 || j == n - i - 1) ? "*" : " ");
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j < n - i; j++) {
    row += (i === 0 || j === 0 || j === n - i - 1) ? "*" : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 7 },
        java: { outer: 1, inner: 2, cond: 3, print: 3, skip: 3, newline: 5 },
        cpp: { outer: 1, inner: 2, cond: 3, print: 3, skip: 3, newline: 4 },
        c: { outer: 1, inner: 2, cond: 3, print: 3, skip: 3, newline: 4 },
        js: { outer: 1, inner: 3, cond: 4, print: 4, skip: 4, newline: 6 }
      },
      trace(n, sym) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          let line = '';
          let cnt = 0;
          const len = n - i;
          b.meta('outer', i, 0, { n, i, len }, `Row ${i}: length = ${len}`);
          for (let j = 0; j < len; j++) {
            const ok = i === 0 || j === 0 || j === len - 1;
            const why = i === 0 ? 'top edge (i==0)' : j === 0 ? 'left edge (j==0)' : j === len - 1 ? 'diagonal (j==n-i-1)' : 'hollow interior';
            if (ok) {
              b.cell('print', i, j, sym, 'star', { n, i, j }, `(${i}, ${j}): ${why}`, why);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { n, i, j }, `(${i}, ${j}): skip`, why);
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: cnt, preview: line });
        }
        return b.finish(rows, `3 conditions match the 3 sides: top, left, and diagonal`);
      },
      notes: {
        question: 'Print a hollow inverted right triangle of height n.',
        steps: [
          'Start with the Inverted Right Triangle loop (j < n - i).',
          'Keep first row (i == 0), first column (j == 0), and last column of the row (j == n - i - 1).'
        ],
        mistake: 'Checking i == n - 1 instead of i == 0 (leaves the top base open!).',
        followup: 'Combine with Hollow Right Triangle to outline a hollow sideways arrow.'
      }
    },

    /* 25. Left Half Diamond (Left Arrow) */
    {
      id: 'left-half-diamond',
      title: 'Left Half Diamond',
      difficulty: 'intermediate',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Accenture'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Right-aligned half diamond (left-pointing arrow) combining Right-Aligned Triangle and its inverse.',
      formula: 'stars = (i < n) ? i + 1 : 2n - 1 - i | spaces = n - stars',
      miniN: 3,
      code: {
        python: `for i in range(2 * n - 1):
    stars = i + 1 if i < n else 2 * n - 1 - i
    print(" " * (n - stars) + "*" * stars)`,
        java: `for (int i = 0; i < 2 * n - 1; i++) {
    int stars = (i < n) ? i + 1 : 2 * n - 1 - i;
    for (int s = 0; s < n - stars; s++) System.out.print(" ");
    for (int j = 0; j < stars; j++) System.out.print("*");
    System.out.println();
}`,
        cpp: `for (int i = 0; i < 2 * n - 1; i++) {
    int stars = (i < n) ? i + 1 : 2 * n - 1 - i;
    for (int s = 0; s < n - stars; s++) cout << " ";
    for (int j = 0; j < stars; j++) cout << "*";
    cout << endl;
}`,
        c: `for (int i = 0; i < 2 * n - 1; i++) {
    int stars = (i < n) ? i + 1 : 2 * n - 1 - i;
    for (int s = 0; s < n - stars; s++) printf(" ");
    for (int j = 0; j < stars; j++) printf("*");
    printf("\\n");
}`,
        js: `for (let i = 0; i < 2 * n - 1; i++) {
  const stars = i < n ? i + 1 : 2 * n - 1 - i;
  console.log(" ".repeat(n - stars) + "*".repeat(stars));
}`
      },
      lineMap: {
        python: { outer: 1, cond: 2, space: 3, print: 3, newline: 3 },
        java: { outer: 1, cond: 2, space: 3, inner: 4, print: 4, newline: 5 },
        cpp: { outer: 1, cond: 2, space: 3, inner: 4, print: 4, newline: 5 },
        c: { outer: 1, cond: 2, space: 3, inner: 4, print: 4, newline: 5 },
        js: { outer: 1, cond: 2, space: 3, print: 3, newline: 3 }
      },
      trace(n, sym) {
        const rowsN = 2 * n - 1;
        const b = tb(rowsN, n);
        const rows = [];
        for (let i = 0; i < rowsN; i++) {
          const stars = i < n ? i + 1 : rowsN - i;
          const sp = n - stars;
          b.meta('outer', i, 0, { n, i, spaces: sp, stars }, `Row ${i}: ${sp} space(s) + ${stars} star(s)`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s }, `(${i}, ${s}): leading space`, `spaces = n - stars = ${sp}`);
          }
          for (let j = 0; j < stars; j++) {
            b.cell('print', i, sp + j, sym, 'star', { n, i, j, stars }, `(${i}, ${sp + j}): star ${j + 1}/${stars}`, `stars = ${stars}`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: stars, preview: ' '.repeat(sp) + sym.repeat(stars) });
        }
        return b.finish(rows, `Always keep the invariant: spaces + stars = n (${n})`);
      },
      notes: {
        question: 'Print a left-pointing half diamond (right-aligned arrow) of peak width n.',
        steps: [
          'Reuse stars = (i < n) ? i + 1 : 2n - 1 - i from the right half diamond.',
          'Simply prepend (n - stars) leading spaces before each row.'
        ],
        mistake: 'Computing spaces separately with a second if/else when n - stars works in one expression!',
        followup: 'Mirror it side-by-side to see how the full Diamond emerges.'
      }
    },

    /* 26. Hollow Square with Diagonals (Framed X) */
    {
      id: 'framed-x-square',
      title: 'Hollow Square + Diagonals',
      difficulty: 'intermediate',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['Wipro', 'Zoho', 'TCS', 'Infosys'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Combines the Hollow Square outer border with both diagonals of the X-Pattern inside one clean condition.',
      formula: 'i==0 || i==n-1 || j==0 || j==n-1 || i==j || i+j==n-1',
      miniN: 5,
      code: {
        python: `for i in range(n):
    for j in range(n):
        if (i == 0 or i == n - 1 or j == 0 or j == n - 1
            or i == j or i + j == n - 1):
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        boolean star = i == 0 || i == n - 1 || j == 0 || j == n - 1
            || i == j || i + j == n - 1;
        System.out.print(star ? "*" : " ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        bool star = i == 0 || i == n - 1 || j == 0 || j == n - 1
            || i == j || i + j == n - 1;
        cout << (star ? "*" : " ");
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        int star = i == 0 || i == n - 1 || j == 0 || j == n - 1
            || i == j || i + j == n - 1;
        printf(star ? "*" : " ");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j < n; j++) {
    const star = i === 0 || i === n - 1 || j === 0 || j === n - 1
      || i === j || i + j === n - 1;
    row += star ? "*" : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, cond: 3, print: 5, skip: 7, newline: 8 },
        java: { outer: 1, inner: 2, cond: 3, print: 5, skip: 5, newline: 7 },
        cpp: { outer: 1, inner: 2, cond: 3, print: 5, skip: 5, newline: 7 },
        c: { outer: 1, inner: 2, cond: 3, print: 5, skip: 5, newline: 7 },
        js: { outer: 1, inner: 3, cond: 4, print: 6, skip: 6, newline: 8 }
      },
      trace(n, sym) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          let line = '';
          let cnt = 0;
          b.meta('outer', i, 0, { n, i }, `Row ${i}: union of border & both diagonals`);
          for (let j = 0; j < n; j++) {
            const border = i === 0 || i === n - 1 || j === 0 || j === n - 1;
            const diag = i === j || i + j === n - 1;
            if (border || diag) {
              const why = border ? 'outer frame border' : (i === j ? 'main diagonal (i==j)' : 'anti-diagonal (i+j==n-1)');
              b.cell('print', i, j, sym, border ? 'star' : 'num', { n, i, j, border, diag }, `(${i}, ${j}): ${why}`, why);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { n, i, j }, `(${i}, ${j}): open interior`, 'Not on frame or diagonal');
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: cnt, preview: line });
        }
        return b.finish(rows, `Boolean union trick: Border OR Diagonals = Framed X!`);
      },
      notes: {
        question: 'Print a hollow square with both diagonals drawn inside it.',
        steps: [
          'Combine two known boolean rules with OR: Hollow Square border + X-Pattern diagonals.',
          'Notice how cleanly complex ASCII patterns decompose into simple boolean predicates!'
        ],
        mistake: 'Trying to handle the 4 corner cells separately (OR already handles overlaps automatically!).',
        followup: 'Add the center cross (i == mid || j == mid) to turn it into a 4-pane window.'
      }
    },

    /* 27. Fibonacci Triangle */
    {
      id: 'fibonacci-triangle',
      title: 'Fibonacci Triangle',
      difficulty: 'intermediate',
      category: 'numbers',
      supportsSymbol: false,
      companies: ['TCS', 'Wipro', 'Accenture', 'Tech Mahindra'],
      time: 'O(n²)',
      space: 'O(1)',
      description: "Combines Floyd's Triangle layout with the Fibonacci recurrence (each term = sum of previous two).",
      formula: 'Start a=0, b=1 | next = a + b; print b; a, b = b, next',
      miniN: 4,
      code: {
        python: `for i in range(n):
    a, b = 0, 1
    for j in range(i + 1):
        print(b, end=" ")
        a, b = b, a + b
    print()`,
        java: `for (int i = 0; i < n; i++) {
    int a = 0, b = 1;
    for (int j = 0; j <= i; j++) {
        System.out.print(b + " ");
        int next = a + b;
        a = b;
        b = next;
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    int a = 0, b = 1;
    for (int j = 0; j <= i; j++) {
        cout << b << " ";
        int next = a + b;
        a = b; b = next;
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    int a = 0, b = 1;
    for (int j = 0; j <= i; j++) {
        printf("%d ", b);
        int next = a + b;
        a = b; b = next;
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let a = 0, b = 1, row = [];
  for (let j = 0; j <= i; j++) {
    row.push(b);
    [a, b] = [b, a + b];
  }
  console.log(row.join(" "));
}`
      },
      lineMap: {
        python: { outer: 1, cond: 2, inner: 3, print: 4, newline: 6 },
        java: { outer: 1, cond: 2, inner: 3, print: 4, newline: 9 },
        cpp: { outer: 1, cond: 2, inner: 3, print: 4, newline: 8 },
        c: { outer: 1, cond: 2, inner: 3, print: 4, newline: 8 },
        js: { outer: 1, cond: 2, inner: 3, print: 4, newline: 7 }
      },
      trace(n) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          let x = 0, y = 1;
          const vals = [];
          b.meta('outer', i, 0, { n, i, a: x, b: y }, `Row ${i}: reset Fibonacci pair a=0, b=1`);
          for (let j = 0; j <= i; j++) {
            const cur = y;
            const next = x + y;
            b.cell('print', i, j, String(cur), 'num', { n, i, j, a: x, b: y, next },
              `(${i}, ${j}): print ${cur}, next = ${x} + ${y} = ${next}`,
              `Fibonacci term F(${j + 1}) = ${cur}`);
            vals.push(cur);
            x = y;
            y = next;
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: i + 1, preview: vals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Row-reset variant shown here (1 / 1 1 / 1 1 2 / 1 1 2 3). Move a,b outside for continuous!`, stdout);
      },
      notes: {
        question: 'Print a Fibonacci number triangle of height n.',
        steps: [
          'Always clarify with the interviewer: does Fibonacci reset to 1 on every row, or continue across rows?',
          'Keep a = 0, b = 1. Each step print b, compute next = a + b, then shift a = b, b = next.'
        ],
        mistake: 'Forgetting a temporary variable (or tuple swap) when updating a = b and b = a + b!',
        followup: 'Explain overflow risk for large n (use long / BigInteger in Java for n > 45).'
      }
    }
  ];

  PL.registerPatterns(INTERMEDIATE_PATTERNS);
})(window);
