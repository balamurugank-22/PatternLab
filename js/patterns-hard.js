/* ==========================================================
   PatternLab — Hard Patterns (10 Placement & Matrix Classics)
   ========================================================== */
(function (global) {
  'use strict';
  const PL = global.PATTERN_LAB;
  const tb = PL.createTraceBuilder;

  const HARD_PATTERNS = [
    /* 23. Palindromic Number Pyramid */
    {
      id: 'palindrome-pyramid',
      title: 'Palindromic Number Pyramid',
      difficulty: 'hard',
      category: 'numbers',
      supportsSymbol: false,
      companies: ['Infosys', 'Wipro', 'TCS', 'Amazon'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Each row reads identically forwards and backwards: 1, 121, 12321, 1234321.',
      formula: 'Spaces: n-i-1 | Ascend: 1..i+1 | Descend: i..1',
      code: {
        python: `for i in range(n):
    print(" " * (n - i - 1), end="")
    for j in range(1, i + 2):
        print(j, end="")
    for j in range(i, 0, -1):
        print(j, end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) System.out.print(" ");
    for (int j = 1; j <= i + 1; j++) System.out.print(j);
    for (int j = i; j >= 1; j--) System.out.print(j);
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) cout << " ";
    for (int j = 1; j <= i + 1; j++) cout << j;
    for (int j = i; j >= 1; j--) cout << j;
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) printf(" ");
    for (int j = 1; j <= i + 1; j++) printf("%d", j);
    for (int j = i; j >= 1; j--) printf("%d", j);
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = " ".repeat(n - i - 1);
  for (let j = 1; j <= i + 1; j++) row += j;
  for (let j = i; j >= 1; j--) row += j;
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, space: 2, inner: 3, print: 4, cond: 5, newline: 7 },
        java: { outer: 1, space: 2, inner: 3, print: 3, cond: 4, newline: 5 },
        cpp: { outer: 1, space: 2, inner: 3, print: 3, cond: 4, newline: 5 },
        c: { outer: 1, space: 2, inner: 3, print: 3, cond: 4, newline: 5 },
        js: { outer: 1, space: 2, inner: 3, print: 3, cond: 4, newline: 5 }
      },
      trace(n) {
        const cols = 2 * n - 1;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = n - i - 1;
          let col = 0;
          let line = ' '.repeat(sp);
          b.meta('outer', i, 0, { n, i, spaces: sp }, `Row ${i}: ascend 1..${i + 1}, descend ${i}..1`);
          for (let s = 0; s < sp; s++, col++) {
            b.cell('space', i, col, '·', 'space', { n, i, s }, `(${i}, ${col}): leading space`, `spaces = n - i - 1 = ${sp}`);
          }
          for (let j = 1; j <= i + 1; j++, col++) {
            b.cell('print', i, col, String(j), 'num', { n, i, j, phase: 'asc' },
              `(${i}, ${col}): ascending half → ${j}`, `Ascending 1..${i + 1}`);
            line += j;
          }
          for (let j = i; j >= 1; j--, col++) {
            b.cell('print', i, col, String(j), 'alpha', { n, i, j, phase: 'desc' },
              `(${i}, ${col}): descending mirror → ${j}`, `Descending ${i}..1`);
            line += j;
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: 2 * i + 1, preview: line });
        }
        return b.finish(rows, `Center peak = (i + 1). Width = 2i + 1, matching the Centered Pyramid!`);
      },
      notes: {
        question: 'Print a centered palindromic number pyramid of height n.',
        steps: [
          'Split each row into 3 sequential loops: leading spaces, ascending numbers, descending numbers.',
          'Spaces: n - i - 1. Ascending: 1 to i + 1. Descending: i down to 1 (skips peak so it prints only once!).'
        ],
        mistake: 'Starting the descending loop at i + 1 instead of i, which doubles the peak digit (e.g., 123321).',
        followup: 'Make it start from the row number (e.g. 1 / 232 / 34543) — Google/Infosys variation!'
      }
    },

    /* 24. Pascal's Triangle */
    {
      id: 'pascals-triangle',
      title: "Pascal's Triangle",
      difficulty: 'hard',
      category: 'numbers',
      supportsSymbol: false,
      companies: ['Amazon', 'Google', 'TCS', 'Infosys', 'Zoho'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Computes binomial coefficients C(i, j) iteratively with O(1) extra space — a staple DSA + pattern interview question.',
      formula: 'Start val = 1 | Next: val = val * (i - j) // (j + 1)',
      miniN: 5,
      code: {
        python: `for i in range(n):
    val = 1
    for s in range(n - i - 1):
        print(" ", end="")
    for j in range(i + 1):
        print(val, end=" ")
        val = val * (i - j) // (j + 1)
    print()`,
        java: `for (int i = 0; i < n; i++) {
    int val = 1;
    for (int s = 0; s < n - i - 1; s++) System.out.print(" ");
    for (int j = 0; j <= i; j++) {
        System.out.print(val + " ");
        val = val * (i - j) / (j + 1);
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    int val = 1;
    for (int s = 0; s < n - i - 1; s++) cout << " ";
    for (int j = 0; j <= i; j++) {
        cout << val << " ";
        val = val * (i - j) / (j + 1);
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    int val = 1;
    for (int s = 0; s < n - i - 1; s++) printf(" ");
    for (int j = 0; j <= i; j++) {
        printf("%d ", val);
        val = val * (i - j) / (j + 1);
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let val = 1;
  let row = " ".repeat(n - i - 1);
  for (let j = 0; j <= i; j++) {
    row += val + " ";
    val = Math.floor(val * (i - j) / (j + 1));
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, space: 4, inner: 5, print: 6, cond: 7, newline: 8 },
        java: { outer: 1, space: 3, inner: 4, print: 5, cond: 6, newline: 8 },
        cpp: { outer: 1, space: 3, inner: 4, print: 5, cond: 6, newline: 8 },
        c: { outer: 1, space: 3, inner: 4, print: 5, cond: 6, newline: 8 },
        js: { outer: 1, space: 3, inner: 4, print: 5, cond: 6, newline: 8 }
      },
      trace(n) {
        const cols = 2 * n - 1;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = n - i - 1;
          let val = 1;
          let outVals = [];
          b.meta('outer', i, 0, { n, i, val: 1 }, `Row ${i}: C(${i}, 0..${i})`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s }, `(${i}, ${s}): centering space`, `spaces = n - i - 1`);
          }
          for (let j = 0; j <= i; j++) {
            const cur = val;
            const col = sp + j * 2;
            b.cell('print', i, col, String(cur), 'num', { n, i, j, val: cur },
              `C(${i},${j}) = ${cur}  → next: ${cur}×(${i}-${j})/(${j}+1)`,
              `Binomial coeff C(${i}, ${j}) = ${cur}`);
            outVals.push(cur);
            if (j < i) {
              b.cell('space', i, col + 1, '·', 'space', { n, i, j }, `spacing between numbers`, 'Gap separator');
            }
            val = Math.round(val * (i - j) / (j + 1));
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: i + 1, preview: ' '.repeat(sp) + outVals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `O(1) extra space! Avoids factorial overflow and 2D DP arrays.`, stdout);
      },
      notes: {
        question: "Generate the first n rows of Pascal's Triangle without using factorials or a 2D array (LeetCode 118).",
        steps: [
          'Every row starts with val = 1 (since C(i, 0) = 1).',
          'Compute the next element directly from the previous: val = val * (i - j) / (j + 1).',
          'Multiply BEFORE dividing so the result is always an exact integer!'
        ],
        mistake: 'Writing val *= (i - j) / (j + 1) — integer division truncates (i - j) / (j + 1) to 0!',
        followup: 'Return only the k-th row in O(k) time and O(k) space (LeetCode 119).'
      }
    },

    /* 25. Concentric Number Square */
    {
      id: 'concentric-square',
      title: 'Concentric Number Square',
      difficulty: 'hard',
      category: 'matrix',
      supportsSymbol: false,
      companies: ['Zoho', 'Amazon', 'Infosys', 'HackerRank'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Famous HackerRank "Printing Pattern Using Loops" problem! Ring value equals max minus minimum distance to any border.',
      formula: 'size = 2n-1 | val = n - min(i, j, size-1-i, size-1-j)',
      miniN: 3,
      code: {
        python: `size = 2 * n - 1
for i in range(size):
    for j in range(size):
        dist = min(i, j, size - 1 - i, size - 1 - j)
        print(n - dist, end=" ")
    print()`,
        java: `int size = 2 * n - 1;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        int dist = Math.min(Math.min(i, j), Math.min(size - 1 - i, size - 1 - j));
        System.out.print((n - dist) + " ");
    }
    System.out.println();
}`,
        cpp: `int size = 2 * n - 1;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        int dist = min({i, j, size - 1 - i, size - 1 - j});
        cout << (n - dist) << " ";
    }
    cout << endl;
}`,
        c: `int size = 2 * n - 1;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        int m = i < j ? i : j;
        if (size - 1 - i < m) m = size - 1 - i;
        if (size - 1 - j < m) m = size - 1 - j;
        printf("%d ", n - m);
    }
    printf("\\n");
}`,
        js: `const size = 2 * n - 1;
for (let i = 0; i < size; i++) {
  let row = [];
  for (let j = 0; j < size; j++) {
    const dist = Math.min(i, j, size - 1 - i, size - 1 - j);
    row.push(n - dist);
  }
  console.log(row.join(" "));
}`
      },
      lineMap: {
        python: { outer: 2, inner: 3, cond: 4, print: 5, newline: 6 },
        java: { outer: 2, inner: 3, cond: 4, print: 5, newline: 7 },
        cpp: { outer: 2, inner: 3, cond: 4, print: 5, newline: 7 },
        c: { outer: 2, inner: 3, cond: 4, print: 7, newline: 9 },
        js: { outer: 2, inner: 4, cond: 5, print: 6, newline: 8 }
      },
      trace(n) {
        const size = 2 * n - 1;
        const b = tb(size, size);
        const rows = [];
        for (let i = 0; i < size; i++) {
          const vals = [];
          b.meta('outer', i, 0, { n, size, i }, `Row ${i}: compute min distance to all 4 walls`);
          for (let j = 0; j < size; j++) {
            const top = i, left = j, bottom = size - 1 - i, right = size - 1 - j;
            const dist = Math.min(top, left, bottom, right);
            const val = n - dist;
            b.cell('print', i, j, String(val), val % 2 === 1 ? 'num' : 'alpha',
              { i, j, top, left, bottom, right, dist, val },
              `(${i}, ${j}): min(${top},${left},${bottom},${right}) = ${dist} → ${n} - ${dist} = ${val}`,
              `Wall distances T=${top} L=${left} B=${bottom} R=${right} → ring ${val}`);
            vals.push(val);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: size, preview: vals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Outer layer = n (${n}), center = 1. Grid = ${size} × ${size}`, stdout);
      },
      notes: {
        question: 'For integer n, print concentric square layers from n on the outside down to 1 at the center.',
        steps: [
          'For every cell (i, j), find its distance to all 4 edges: top=i, left=j, bottom=size-1-i, right=size-1-j.',
          'The layer depth from the outside is min(top, left, bottom, right).',
          'Subtract that depth from n: value = n - dist.'
        ],
        mistake: 'Trying to track 4 separate quadrants with nested if/else statements instead of min of 4 wall distances!',
        followup: 'Flip it so 1 is on the outside and n is at the center (simply print dist + 1).'
      }
    },

    /* 26. Spiral Matrix */
    {
      id: 'spiral-matrix',
      title: 'Spiral Matrix (1..N²)',
      difficulty: 'hard',
      category: 'matrix',
      supportsSymbol: false,
      companies: ['Amazon', 'Google', 'Zoho', 'Microsoft', 'TCS Digital'],
      time: 'O(n²)',
      space: 'O(n²)',
      description: 'Fills an n × n matrix clockwise in spiral order using four shrinking boundaries (top, bottom, left, right).',
      formula: 'Loop: → right (top++) · ↓ down (right--) · ← left (bottom--) · ↑ up (left++)',
      miniN: 4,
      code: {
        python: `mat = [[0] * n for _ in range(n)]
top, bottom, left, right = 0, n - 1, 0, n - 1
num = 1
while top <= bottom and left <= right:
    for c in range(left, right + 1):
        mat[top][c] = num; num += 1
    top += 1
    for r in range(top, bottom + 1):
        mat[r][right] = num; num += 1
    right -= 1
    for c in range(right, left - 1, -1):
        mat[bottom][c] = num; num += 1
    bottom -= 1
    for r in range(bottom, top - 1, -1):
        mat[r][left] = num; num += 1
    left += 1`,
        java: `int[][] mat = new int[n][n];
int top = 0, bottom = n - 1, left = 0, right = n - 1, num = 1;
while (top <= bottom && left <= right) {
    for (int c = left; c <= right; c++) mat[top][c] = num++;
    top++;
    for (int r = top; r <= bottom; r++) mat[r][right] = num++;
    right--;
    for (int c = right; c >= left; c--) mat[bottom][c] = num++;
    bottom--;
    for (int r = bottom; r >= top; r--) mat[r][left] = num++;
    left++;
}`,
        cpp: `vector<vector<int>> mat(n, vector<int>(n));
int top = 0, bottom = n - 1, left = 0, right = n - 1, num = 1;
while (top <= bottom && left <= right) {
    for (int c = left; c <= right; c++) mat[top][c] = num++;
    top++;
    for (int r = top; r <= bottom; r++) mat[r][right] = num++;
    right--;
    for (int c = right; c >= left; c--) mat[bottom][c] = num++;
    bottom--;
    for (int r = bottom; r >= top; r--) mat[r][left] = num++;
    left++;
}`,
        c: `int mat[20][20];
int top = 0, bottom = n - 1, left = 0, right = n - 1, num = 1;
while (top <= bottom && left <= right) {
    for (int c = left; c <= right; c++) mat[top][c] = num++;
    top++;
    for (int r = top; r <= bottom; r++) mat[r][right] = num++;
    right--;
    for (int c = right; c >= left; c--) mat[bottom][c] = num++;
    bottom--;
    for (int r = bottom; r >= top; r--) mat[r][left] = num++;
    left++;
}`,
        js: `const mat = Array.from({ length: n }, () => Array(n).fill(0));
let top = 0, bottom = n - 1, left = 0, right = n - 1, num = 1;
while (top <= bottom && left <= right) {
  for (let c = left; c <= right; c++) mat[top][c] = num++;
  top++;
  for (let r = top; r <= bottom; r++) mat[r][right] = num++;
  right--;
  for (let c = right; c >= left; c--) mat[bottom][c] = num++;
  bottom--;
  for (let r = bottom; r >= top; r--) mat[r][left] = num++;
  left++;
}`
      },
      lineMap: {
        python: { outer: 4, print: 6, space: 9, inner: 12, cond: 15, newline: 4 },
        java: { outer: 3, print: 4, space: 6, inner: 8, cond: 10, newline: 3 },
        cpp: { outer: 3, print: 4, space: 6, inner: 8, cond: 10, newline: 3 },
        c: { outer: 3, print: 4, space: 6, inner: 8, cond: 10, newline: 3 },
        js: { outer: 3, print: 4, space: 6, inner: 8, cond: 10, newline: 3 }
      },
      trace(n) {
        const b = tb(n, n);
        const mat = Array.from({ length: n }, () => Array(n).fill(0));
        let top = 0, bottom = n - 1, left = 0, right = n - 1, num = 1;
        while (top <= bottom && left <= right) {
          b.meta('outer', top, left, { top, bottom, left, right, num }, `Layer bounds: T=${top} B=${bottom} L=${left} R=${right}`);
          for (let c = left; c <= right; c++) {
            mat[top][c] = num;
            b.cell('print', top, c, String(num), 'num', { top, bottom, left, right, dir: '→', num },
              `→ right (${top}, ${c}) = ${num}`, `Sweep RIGHT along top=${top}`);
            num++;
          }
          top++;
          for (let r = top; r <= bottom; r++) {
            mat[r][right] = num;
            b.cell('print', r, right, String(num), 'alpha', { top, bottom, left, right, dir: '↓', num },
              `↓ down (${r}, ${right}) = ${num}`, `Sweep DOWN along right=${right}`);
            num++;
          }
          right--;
          if (top <= bottom) {
            for (let c = right; c >= left; c--) {
              mat[bottom][c] = num;
              b.cell('print', bottom, c, String(num), 'star', { top, bottom, left, right, dir: '←', num },
                `← left (${bottom}, ${c}) = ${num}`, `Sweep LEFT along bottom=${bottom}`);
              num++;
            }
            bottom--;
          }
          if (left <= right) {
            for (let r = bottom; r >= top; r--) {
              mat[r][left] = num;
              b.cell('print', r, left, String(num), 'num', { top, bottom, left, right, dir: '↑', num },
                `↑ up (${r}, ${left}) = ${num}`, `Sweep UP along left=${left}`);
              num++;
            }
            left++;
          }
        }
        const padW = String(n * n).length;
        const rows = mat.map((r, i) => ({
          i, spaces: 0, chars: n,
          preview: r.map(v => String(v).padStart(padW, ' ')).join(' ')
        }));
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Watch the 4 directions animate clockwise! (LeetCode 59)`, stdout);
      },
      notes: {
        question: 'Generate an n × n matrix filled with 1 to n² in clockwise spiral order (LeetCode 59).',
        steps: [
          'Maintain 4 wall indices: top = 0, bottom = n - 1, left = 0, right = n - 1.',
          'Sweep top row → (top++), right col ↓ (right--), bottom row ← (bottom--), left col ↑ (left++).',
          'For non-square matrices, guard the ← and ↑ loops with if (top <= bottom) and if (left <= right).'
        ],
        mistake: 'Forgetting to shrink the boundary immediately after each sweep, causing corner cells to be overwritten twice!',
        followup: 'Traverse an existing m × n matrix in spiral order (LeetCode 54) or fill counter-clockwise.'
      }
    },

    /* 27. Zig-Zag Wave Pattern */
    {
      id: 'zigzag-wave',
      title: 'Zig-Zag Wave (3-Row)',
      difficulty: 'hard',
      category: 'stars',
      supportsSymbol: true,
      companies: ['Zoho', 'TCS Digital', 'Infosys'],
      time: 'O(n)',
      space: 'O(1)',
      description: 'Prints a repeating 3-row sine-wave zig-zag of stars using modulo-4 periodicity.',
      formula: 'Row i ∈ {0,1,2} | Print * if (i + j) % 4 == 0 OR (i == 1 && j % 2 == 1)',
      miniN: 6,
      code: {
        python: `for i in range(3):
    for j in range(width):
        if (i + j) % 4 == 0 or (i == 1 and j % 2 == 1):
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `for (int i = 0; i < 3; i++) {
    for (int j = 0; j < width; j++) {
        if ((i + j) % 4 == 0 || (i == 1 && j % 2 == 1))
            System.out.print("*");
        else
            System.out.print(" ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < 3; i++) {
    for (int j = 0; j < width; j++) {
        if ((i + j) % 4 == 0 || (i == 1 && j % 2 == 1))
            cout << "*";
        else
            cout << " ";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < 3; i++) {
    for (int j = 0; j < width; j++) {
        if ((i + j) % 4 == 0 || (i == 1 && j % 2 == 1))
            printf("*");
        else
            printf(" ");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < 3; i++) {
  let row = "";
  for (let j = 0; j < width; j++) {
    row += ((i + j) % 4 === 0 || (i === 1 && j % 2 === 1)) ? "*" : " ";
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
        const width = Math.max(9, n * 2 + 1);
        const b = tb(3, width);
        const rows = [];
        for (let i = 0; i < 3; i++) {
          let line = '';
          let cnt = 0;
          b.meta('outer', i, 0, { i, width }, `Wave row i = ${i}`);
          for (let j = 0; j < width; j++) {
            const c1 = (i + j) % 4 === 0;
            const c2 = i === 1 && j % 2 === 1;
            if (c1 || c2) {
              const why = c1 ? `(i+j)%4 == 0` : `middle row & odd col (j%2==1)`;
              b.cell('print', i, j, sym, 'star', { i, j, mod: (i + j) % 4 }, `(${i}, ${j}): ${why} → print ${sym}`, why);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { i, j, mod: (i + j) % 4 }, `(${i}, ${j}): wave gap`, 'Neither wave condition met');
              line += ' ';
            }
          }
          b.newline(i, { i });
          rows.push({ i, spaces: 0, chars: cnt, preview: line.replace(/\s+$/, '') });
        }
        return b.finish(rows, `Wave width scales with n → width = ${width} columns (3 fixed rows)`);
      },
      notes: {
        question: 'Print a 3-row zig-zag wave of stars across w columns (also asked in LeetCode 6 Zigzag Conversion!).',
        steps: [
          'Write down the coordinates of stars in one repeating cycle of 4 columns (0-indexed):',
          'Row 0: col 0 | Row 1: cols 1 & 3 | Row 2: col 2.',
          'Condition (i + j) % 4 == 0 catches (0,0), (1,3), (2,2), and (i == 1 && j % 2 == 1) catches the rising slope (1,1), (1,5)...'
        ],
        mistake: 'Using 0-indexed vs 1-indexed modulo values incorrectly — always test the first 4 columns by hand!',
        followup: 'Generalize the zig-zag cycle period to ANY height h: period = 2 * (h - 1).'
      }
    },

    /* 28. Hollow Butterfly */
    {
      id: 'hollow-butterfly',
      title: 'Hollow Butterfly',
      difficulty: 'hard',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['Zoho', 'Infosys', 'TCS Digital'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Combines Butterfly wing symmetry with hollow interior borders on both left and right wings.',
      formula: 'Wing edge: j == 0 || j == k | Gap: 2*(n - 1 - k)',
      miniN: 3,
      code: {
        python: `for i in range(2 * n):
    k = i if i < n else 2 * n - 1 - i
    for j in range(k + 1):
        print("*" if j == 0 or j == k else " ", end="")
    print(" " * (2 * (n - 1 - k)), end="")
    for j in range(k + 1):
        print("*" if j == 0 or j == k else " ", end="")
    print()`,
        java: `for (int i = 0; i < 2 * n; i++) {
    int k = (i < n) ? i : 2 * n - 1 - i;
    for (int j = 0; j <= k; j++)
        System.out.print((j == 0 || j == k) ? "*" : " ");
    for (int s = 0; s < 2 * (n - 1 - k); s++)
        System.out.print(" ");
    for (int j = 0; j <= k; j++)
        System.out.print((j == 0 || j == k) ? "*" : " ");
    System.out.println();
}`,
        cpp: `for (int i = 0; i < 2 * n; i++) {
    int k = (i < n) ? i : 2 * n - 1 - i;
    for (int j = 0; j <= k; j++)
        cout << ((j == 0 || j == k) ? "*" : " ");
    for (int s = 0; s < 2 * (n - 1 - k); s++)
        cout << " ";
    for (int j = 0; j <= k; j++)
        cout << ((j == 0 || j == k) ? "*" : " ");
    cout << endl;
}`,
        c: `for (int i = 0; i < 2 * n; i++) {
    int k = (i < n) ? i : 2 * n - 1 - i;
    for (int j = 0; j <= k; j++)
        printf((j == 0 || j == k) ? "*" : " ");
    for (int s = 0; s < 2 * (n - 1 - k); s++)
        printf(" ");
    for (int j = 0; j <= k; j++)
        printf((j == 0 || j == k) ? "*" : " ");
    printf("\\n");
}`,
        js: `for (let i = 0; i < 2 * n; i++) {
  const k = i < n ? i : 2 * n - 1 - i;
  let wing = "";
  for (let j = 0; j <= k; j++) wing += (j === 0 || j === k) ? "*" : " ";
  console.log(wing + " ".repeat(2 * (n - 1 - k)) + wing);
}`
      },
      lineMap: {
        python: { outer: 1, cond: 2, inner: 3, print: 4, space: 5, newline: 8 },
        java: { outer: 1, cond: 2, inner: 3, print: 4, space: 6, newline: 9 },
        cpp: { outer: 1, cond: 2, inner: 3, print: 4, space: 6, newline: 9 },
        c: { outer: 1, cond: 2, inner: 3, print: 4, space: 6, newline: 9 },
        js: { outer: 1, cond: 2, inner: 4, print: 4, space: 5, newline: 5 }
      },
      trace(n, sym) {
        const size = 2 * n;
        const b = tb(size, size);
        const rows = [];
        for (let i = 0; i < size; i++) {
          const k = i < n ? i : size - 1 - i;
          const gap = 2 * (n - 1 - k);
          let col = 0;
          let line = '';
          let cnt = 0;
          b.meta('outer', i, 0, { n, i, k, gap }, `Row ${i}: hollow wings of width ${k + 1}, gap ${gap}`);
          for (let j = 0; j <= k; j++, col++) {
            const ok = j === 0 || j === k;
            b.cell(ok ? 'print' : 'skip', i, col, ok ? sym : ' ', ok ? 'star' : 'skip', { n, i, k, j },
              `(${i}, ${col}): left wing ${ok ? 'edge' : 'interior'}`, ok ? 'j == 0 || j == k' : 'Inside left wing');
            line += ok ? sym : ' ';
            if (ok) cnt++;
          }
          for (let s = 0; s < gap; s++, col++) {
            b.cell('space', i, col, '·', 'space', { n, i, k, s }, `(${i}, ${col}): center gap`, `gap = 2*(n-1-k) = ${gap}`);
            line += ' ';
          }
          for (let j = 0; j <= k; j++, col++) {
            const ok = j === 0 || j === k;
            b.cell(ok ? 'print' : 'skip', i, col, ok ? sym : ' ', ok ? 'star' : 'skip', { n, i, k, j },
              `(${i}, ${col}): right wing ${ok ? 'edge' : 'interior'}`, ok ? 'j == 0 || j == k' : 'Inside right wing');
            line += ok ? sym : ' ';
            if (ok) cnt++;
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: gap, chars: cnt, preview: line });
        }
        return b.finish(rows, `Clean decomposition: just add 'j == 0 || j == k' to the Butterfly wings!`);
      },
      notes: {
        question: 'Print a hollow butterfly pattern of size 2n × 2n.',
        steps: [
          'Start with the solid Butterfly structure: left wing + gap + right wing.',
          'Each wing row has length k + 1, so only print * at its two endpoints (j == 0 and j == k).'
        ],
        mistake: 'Adding a bottom-border check inside the wing (which accidentally puts a solid horizontal bar across the middle!).',
        followup: 'Replace spaces inside the wings with a contrasting character like "." or "-".'
      }
    },

    /* 29. Swastika / Plus Cross */
    {
      id: 'swastika',
      title: 'Swastika Pattern',
      difficulty: 'hard',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['Zoho', 'Infosys', 'TCS Digital'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Classic coordinate-geometry interview question: center cross plus four directional outer arm segments on an odd grid.',
      formula: 'mid = size//2 | Center: i==mid || j==mid | Plus 4 outer arm rules',
      miniN: 5,
      code: {
        python: `size = n if n % 2 == 1 else n + 1
mid = size // 2
for i in range(size):
    for j in range(size):
        if (i == mid or j == mid or
            (i == 0 and j > mid) or (j == 0 and i < mid) or
            (i == size - 1 and j < mid) or (j == size - 1 and i > mid)):
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `int size = (n % 2 == 1) ? n : n + 1;
int mid = size / 2;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        boolean star = i == mid || j == mid ||
            (i == 0 && j > mid) || (j == 0 && i < mid) ||
            (i == size - 1 && j < mid) || (j == size - 1 && i > mid);
        System.out.print(star ? "*" : " ");
    }
    System.out.println();
}`,
        cpp: `int size = (n % 2 == 1) ? n : n + 1;
int mid = size / 2;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        bool star = i == mid || j == mid ||
            (i == 0 && j > mid) || (j == 0 && i < mid) ||
            (i == size - 1 && j < mid) || (j == size - 1 && i > mid);
        cout << (star ? "*" : " ");
    }
    cout << endl;
}`,
        c: `int size = (n % 2 == 1) ? n : n + 1;
int mid = size / 2;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        int star = i == mid || j == mid ||
            (i == 0 && j > mid) || (j == 0 && i < mid) ||
            (i == size - 1 && j < mid) || (j == size - 1 && i > mid);
        printf(star ? "*" : " ");
    }
    printf("\\n");
}`,
        js: `const size = n % 2 === 1 ? n : n + 1;
const mid = Math.floor(size / 2);
for (let i = 0; i < size; i++) {
  let row = "";
  for (let j = 0; j < size; j++) {
    const star = i === mid || j === mid ||
      (i === 0 && j > mid) || (j === 0 && i < mid) ||
      (i === size - 1 && j < mid) || (j === size - 1 && i > mid);
    row += star ? "*" : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 3, inner: 4, cond: 5, print: 8, skip: 10, newline: 11 },
        java: { outer: 3, inner: 4, cond: 5, print: 8, skip: 8, newline: 10 },
        cpp: { outer: 3, inner: 4, cond: 5, print: 8, skip: 8, newline: 10 },
        c: { outer: 3, inner: 4, cond: 5, print: 8, skip: 8, newline: 10 },
        js: { outer: 3, inner: 5, cond: 6, print: 9, skip: 9, newline: 11 }
      },
      trace(n, sym) {
        const size = n % 2 === 1 ? n : n + 1;
        const mid = Math.floor(size / 2);
        const b = tb(size, size);
        const rows = [];
        for (let i = 0; i < size; i++) {
          let line = '';
          let cnt = 0;
          b.meta('outer', i, 0, { size, mid, i }, `Row ${i}: mid = ${mid}`);
          for (let j = 0; j < size; j++) {
            let why = '';
            if (i === mid) why = 'center row (i==mid)';
            else if (j === mid) why = 'center col (j==mid)';
            else if (i === 0 && j > mid) why = 'top-right arm';
            else if (j === 0 && i < mid) why = 'top-left arm';
            else if (i === size - 1 && j < mid) why = 'bottom-left arm';
            else if (j === size - 1 && i > mid) why = 'bottom-right arm';

            if (why) {
              b.cell('print', i, j, sym, 'star', { i, j, mid }, `(${i}, ${j}): ${why}`, why);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { i, j, mid }, `(${i}, ${j}): blank quadrant`, 'Not on center cross or outer arms');
              line += ' ';
            }
          }
          b.newline(i, { size, i });
          rows.push({ i, spaces: 0, chars: cnt, preview: line.replace(/\s+$/, '') });
        }
        const note = n % 2 === 0 ? `Auto-adjusted even n=${n} → odd grid ${size} × ${size} for exact center symmetry` : `Odd grid ${size} × ${size} centered at (${mid}, ${mid})`;
        return b.finish(rows, note);
      },
      notes: {
        question: 'Print a Swastika symbol on an odd n × n grid.',
        steps: [
          'Always ensure grid size is odd so a single center row/col mid = size / 2 exists.',
          'Draw the center plus: i == mid || j == mid.',
          'Add each of the 4 outer half-arms using boundary + half-comparison checks.'
        ],
        mistake: 'Allowing an even grid size (there is no single center cell when n is even!).',
        followup: 'Explain how quadrant symmetry lets you write this cleanly using a helper function.'
      }
    },

    /* 30. K-Shape Alphabet Pattern */
    {
      id: 'k-shape-alpha',
      title: 'K-Shape Alphabet Pattern',
      difficulty: 'hard',
      category: 'alphabets',
      supportsSymbol: false,
      companies: ['Wipro', 'Cognizant', 'TCS'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Prints shrinking letter rows down to A, then mirrors back up to the full alphabet sequence.',
      formula: 'len(i) = |n - 1 - i| + 1 | Print chr(65 + j) for j in 0..len-1',
      miniN: 4,
      code: {
        python: `for i in range(2 * n - 1):
    count = abs(n - 1 - i) + 1
    for j in range(count):
        print(chr(65 + j), end=" ")
    print()`,
        java: `for (int i = 0; i < 2 * n - 1; i++) {
    int count = Math.abs(n - 1 - i) + 1;
    for (int j = 0; j < count; j++) {
        System.out.print((char)('A' + j) + " ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < 2 * n - 1; i++) {
    int count = abs(n - 1 - i) + 1;
    for (int j = 0; j < count; j++)
        cout << char('A' + j) << " ";
    cout << endl;
}`,
        c: `for (int i = 0; i < 2 * n - 1; i++) {
    int count = abs(n - 1 - i) + 1;
    for (int j = 0; j < count; j++)
        printf("%c ", 'A' + j);
    printf("\\n");
}`,
        js: `for (let i = 0; i < 2 * n - 1; i++) {
  const count = Math.abs(n - 1 - i) + 1;
  let row = [];
  for (let j = 0; j < count; j++) {
    row.push(String.fromCharCode(65 + j));
  }
  console.log(row.join(" "));
}`
      },
      lineMap: {
        python: { outer: 1, cond: 2, inner: 3, print: 4, newline: 5 },
        java: { outer: 1, cond: 2, inner: 3, print: 4, newline: 6 },
        cpp: { outer: 1, cond: 2, inner: 3, print: 4, newline: 6 },
        c: { outer: 1, cond: 2, inner: 3, print: 4, newline: 6 },
        js: { outer: 1, cond: 2, inner: 4, print: 5, newline: 7 }
      },
      trace(n) {
        const rowsN = 2 * n - 1;
        const b = tb(rowsN, n);
        const rows = [];
        for (let i = 0; i < rowsN; i++) {
          const count = Math.abs(n - 1 - i) + 1;
          const vals = [];
          b.meta('outer', i, 0, { n, i, count }, `Row ${i}: prints ${count} letter(s) A..${String.fromCharCode(64 + count)}`);
          for (let j = 0; j < count; j++) {
            const ch = String.fromCharCode(65 + j);
            b.cell('print', i, j, ch, 'alpha', { n, i, j, count, ch }, `(${i}, ${j}): 'A' + ${j} = '${ch}'`, `count = |n-1-i| + 1 = ${count}`);
            vals.push(ch);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: count, preview: vals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Single abs() formula handles both shrinking top and growing bottom halves!`, stdout);
      },
      notes: {
        question: 'Print a K-shape alphabet pattern starting and ending with A..n-th letter.',
        steps: [
          'Count per row goes: n, n-1, ..., 2, 1, 2, ..., n-1, n.',
          'That sequence is simply |n - 1 - i| + 1 over 2n - 1 rows.'
        ],
        mistake: 'Duplicating the single "A" waist row when splitting into two loops.',
        followup: 'Reverse the inner sequence so every row ends with A.'
      }
    },

    /* 31. Symmetric Alphabet Diamond */
    {
      id: 'alpha-diamond',
      title: 'Alphabet Diamond (A..C..A)',
      difficulty: 'hard',
      category: 'alphabets',
      supportsSymbol: false,
      companies: ['Infosys', 'Zoho', 'Accenture', 'TCS'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Combines Diamond symmetry with Palindromic ASCII letters reading left-to-right and right-to-left.',
      formula: 'k = (i<n) ? i : 2n-2-i | Letter index = k - |j - k|',
      miniN: 3,
      code: {
        python: `for i in range(2 * n - 1):
    k = i if i < n else 2 * n - 2 - i
    print(" " * (n - 1 - k), end="")
    for j in range(2 * k + 1):
        ch = chr(65 + k - abs(j - k))
        print(ch, end="")
    print()`,
        java: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = (i < n) ? i : 2 * n - 2 - i;
    for (int s = 0; s < n - 1 - k; s++) System.out.print(" ");
    for (int j = 0; j < 2 * k + 1; j++) {
        char ch = (char)('A' + k - Math.abs(j - k));
        System.out.print(ch);
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = (i < n) ? i : 2 * n - 2 - i;
    for (int s = 0; s < n - 1 - k; s++) cout << " ";
    for (int j = 0; j < 2 * k + 1; j++)
        cout << char('A' + k - abs(j - k));
    cout << endl;
}`,
        c: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = (i < n) ? i : 2 * n - 2 - i;
    for (int s = 0; s < n - 1 - k; s++) printf(" ");
    for (int j = 0; j < 2 * k + 1; j++)
        printf("%c", 'A' + k - abs(j - k));
    printf("\\n");
}`,
        js: `for (let i = 0; i < 2 * n - 1; i++) {
  const k = i < n ? i : 2 * n - 2 - i;
  let row = " ".repeat(n - 1 - k);
  for (let j = 0; j < 2 * k + 1; j++) {
    row += String.fromCharCode(65 + k - Math.abs(j - k));
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, cond: 2, space: 3, inner: 4, print: 6, newline: 7 },
        java: { outer: 1, cond: 2, space: 3, inner: 4, print: 6, newline: 8 },
        cpp: { outer: 1, cond: 2, space: 3, inner: 4, print: 5, newline: 6 },
        c: { outer: 1, cond: 2, space: 3, inner: 4, print: 5, newline: 6 },
        js: { outer: 1, cond: 2, space: 3, inner: 4, print: 5, newline: 7 }
      },
      trace(n) {
        const size = 2 * n - 1;
        const b = tb(size, size);
        const rows = [];
        for (let i = 0; i < size; i++) {
          const k = i < n ? i : size - 1 - i;
          const sp = n - 1 - k;
          let line = ' '.repeat(sp);
          b.meta('outer', i, 0, { n, i, k, spaces: sp }, `Row ${i}: mirror depth k=${k}, peak='${String.fromCharCode(65 + k)}'`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, k, s }, `(${i}, ${s}): leading space`, `spaces = n - 1 - k`);
          }
          for (let j = 0; j < 2 * k + 1; j++) {
            const offset = k - Math.abs(j - k);
            const ch = String.fromCharCode(65 + offset);
            b.cell('print', i, sp + j, ch, offset === k ? 'star' : 'alpha',
              { n, i, k, j, offset, ch },
              `(${i}, ${sp + j}): offset = ${k} - |${j}-${k}| = ${offset} → '${ch}'`,
              `Palindrome offset formula: k - |j - k|`);
            line += ch;
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: 2 * k + 1, preview: line });
        }
        return b.finish(rows, `One formula ('A' + k - |j - k|) replaces separate ascending & descending loops!`);
      },
      notes: {
        question: 'Print a centered palindromic alphabet diamond (A / ABA / ABCBA / ABA / A).',
        steps: [
          'Use the standard Diamond row mirror k = (i < n) ? i : 2n - 2 - i.',
          'Within each row of width 2k+1, distance from center is |j - k|.',
          'So letter offset = k - |j - k| rises 0 → k → 0 automatically!'
        ],
        mistake: 'Forgetting that (char) casting is mandatory in Java/C++ when adding offsets to characters.',
        followup: 'Make it hollow so only the outer "A" letters appear (keep j == 0 || j == 2*k).'
      }
    },

    /* 32. Diamond in Hollow Box */
    {
      id: 'diamond-in-box',
      title: 'Diamond in Hollow Box',
      difficulty: 'hard',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['Zoho', 'Amazon', 'TCS Digital', 'Infosys'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Inverts the Manhattan diamond formula to carve a crisp diamond cutout inside a solid square frame.',
      formula: 'Print * when |i - mid| + |j - mid| >= mid',
      miniN: 3,
      code: {
        python: `size = 2 * n - 1
mid = n - 1
for i in range(size):
    for j in range(size):
        if abs(i - mid) + abs(j - mid) >= mid:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `int size = 2 * n - 1, mid = n - 1;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        if (Math.abs(i - mid) + Math.abs(j - mid) >= mid)
            System.out.print("*");
        else
            System.out.print(" ");
    }
    System.out.println();
}`,
        cpp: `int size = 2 * n - 1, mid = n - 1;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        if (abs(i - mid) + abs(j - mid) >= mid)
            cout << "*";
        else
            cout << " ";
    }
    cout << endl;
}`,
        c: `int size = 2 * n - 1, mid = n - 1;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        if (abs(i - mid) + abs(j - mid) >= mid)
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
    row += Math.abs(i - mid) + Math.abs(j - mid) >= mid ? "*" : " ";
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
          let cnt = 0;
          b.meta('outer', i, 0, { n, size, mid, i }, `Row ${i}: fill cells with Manhattan dist ≥ ${mid}`);
          for (let j = 0; j < size; j++) {
            const dist = Math.abs(i - mid) + Math.abs(j - mid);
            if (dist >= mid) {
              b.cell('print', i, j, sym, 'star', { i, j, dist, mid },
                `(${i}, ${j}): dist ${dist} ≥ ${mid} → frame star`, `Outside diamond cutout (dist=${dist})`);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { i, j, dist, mid },
                `(${i}, ${j}): dist ${dist} < ${mid} → hollow cutout`, `Inside hollow diamond (dist=${dist})`);
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: size - cnt, chars: cnt, preview: line });
        }
        return b.finish(rows, `One operator flip from Hollow Diamond: == becomes >= !`);
      },
      notes: {
        question: 'Print a solid square box with a hollow diamond carved out of its center (classic Zoho/TCS Digital question).',
        steps: [
          'Compare all 3 Manhattan diamond variants side by side:',
          '• Solid Diamond: |i-mid| + |j-mid| <= mid',
          '• Hollow Diamond: |i-mid| + |j-mid| == mid',
          '• Diamond in Box: |i-mid| + |j-mid| >= mid'
        ],
        mistake: 'Trying to print 4 separate corner triangles with 6 nested loops during a timed interview!',
        followup: 'Print the distance value itself instead of * to create a diamond gradient matrix!'
      }
    },

    /* 33. Number Crown (Double Hill — Striver A2Z #12) */
    {
      id: 'number-crown',
      title: 'Number Crown (Double Hill)',
      difficulty: 'hard',
      category: 'numbers',
      supportsSymbol: false,
      companies: ['TCS', 'Infosys', 'Accenture', 'Striver A2Z'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Striver A2Z Sheet #12: ascending numbers on the left, shrinking gap in the center, descending mirror on the right.',
      formula: 'Left: 1..i+1 | Gap: 2*(n - 1 - i) spaces | Right: i+1..1',
      miniN: 4,
      code: {
        python: `for i in range(n):
    for j in range(1, i + 2):
        print(j, end="")
    for s in range(2 * (n - 1 - i)):
        print(" ", end="")
    for j in range(i + 1, 0, -1):
        print(j, end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 1; j <= i + 1; j++) System.out.print(j);
    for (int s = 0; s < 2 * (n - 1 - i); s++) System.out.print(" ");
    for (int j = i + 1; j >= 1; j--) System.out.print(j);
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 1; j <= i + 1; j++) cout << j;
    for (int s = 0; s < 2 * (n - 1 - i); s++) cout << " ";
    for (int j = i + 1; j >= 1; j--) cout << j;
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 1; j <= i + 1; j++) printf("%d", j);
    for (int s = 0; s < 2 * (n - 1 - i); s++) printf(" ");
    for (int j = i + 1; j >= 1; j--) printf("%d", j);
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let left = "", right = "";
  for (let j = 1; j <= i + 1; j++) left += j;
  for (let j = i + 1; j >= 1; j--) right += j;
  console.log(left + " ".repeat(2 * (n - 1 - i)) + right);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, print: 3, space: 5, cond: 6, newline: 8 },
        java: { outer: 1, inner: 2, print: 2, space: 3, cond: 4, newline: 5 },
        cpp: { outer: 1, inner: 2, print: 2, space: 3, cond: 4, newline: 5 },
        c: { outer: 1, inner: 2, print: 2, space: 3, cond: 4, newline: 5 },
        js: { outer: 1, inner: 3, print: 3, space: 5, cond: 4, newline: 5 }
      },
      trace(n) {
        const cols = 2 * n;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const gap = 2 * (n - 1 - i);
          let col = 0;
          let line = '';
          b.meta('outer', i, 0, { n, i, wing: i + 1, gap }, `Row ${i}: 1..${i + 1} + ${gap} space(s) + ${i + 1}..1`);
          for (let j = 1; j <= i + 1; j++, col++) {
            b.cell('print', i, col, String(j), 'num', { n, i, j, side: 'L' }, `(${i}, ${col}): left climb → ${j}`, `Left hill 1..${i + 1}`);
            line += j;
          }
          for (let s = 0; s < gap; s++, col++) {
            b.cell('space', i, col, '·', 'space', { n, i, s }, `(${i}, ${col}): center gap`, `gap = 2*(n-1-i) = ${gap}`);
            line += ' ';
          }
          for (let j = i + 1; j >= 1; j--, col++) {
            b.cell('print', i, col, String(j), 'alpha', { n, i, j, side: 'R' }, `(${i}, ${col}): right mirror → ${j}`, `Right hill ${i + 1}..1`);
            line += j;
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: gap, chars: 2 * (i + 1), preview: line });
        }
        return b.finish(rows, `Exact Butterfly gap formula! Width = (i+1) + 2(n-1-i) + (i+1) = 2n (${cols})`);
      },
      notes: {
        question: 'Print a Number Crown: 1      1 / 12    21 / 123  321 / 12344321 (Striver A2Z #12).',
        steps: [
          'Split each row into 3 sequential loops: ascending numbers, shrinking gap, descending numbers.',
          'Gap formula is identical to Butterfly: 2 * (n - 1 - i).'
        ],
        mistake: 'Using only (n - 1 - i) spaces instead of 2*(n - 1 - i), causing the right column to slant diagonally.',
        followup: 'Replace numbers with letters (A..C / C..A) to build an Alphabet Crown.'
      }
    },

    /* 34. Row-Offset Number Pyramid */
    {
      id: 'row-offset-pyramid',
      title: 'Row-Offset Number Pyramid',
      difficulty: 'hard',
      category: 'numbers',
      supportsSymbol: false,
      companies: ['Infosys', 'Google', 'TCS Digital', 'Wipro'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Each row starts at (i + 1), climbs up to its peak (2i + 1), and descends symmetrically back to (i + 1).',
      formula: 'Spaces: n-i-1 | Peak: 2*i+1 | Asc: i+1..2i+1 | Desc: 2i..i+1',
      miniN: 4,
      code: {
        python: `for i in range(n):
    print(" " * (n - i - 1), end="")
    for j in range(i + 1, 2 * i + 2):
        print(j, end="")
    for j in range(2 * i, i, -1):
        print(j, end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) System.out.print(" ");
    for (int j = i + 1; j <= 2 * i + 1; j++) System.out.print(j);
    for (int j = 2 * i; j >= i + 1; j--) System.out.print(j);
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) cout << " ";
    for (int j = i + 1; j <= 2 * i + 1; j++) cout << j;
    for (int j = 2 * i; j >= i + 1; j--) cout << j;
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) printf(" ");
    for (int j = i + 1; j <= 2 * i + 1; j++) printf("%d", j);
    for (int j = 2 * i; j >= i + 1; j--) printf("%d", j);
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = " ".repeat(n - i - 1);
  for (let j = i + 1; j <= 2 * i + 1; j++) row += j;
  for (let j = 2 * i; j >= i + 1; j--) row += j;
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, space: 2, inner: 3, print: 4, cond: 5, newline: 7 },
        java: { outer: 1, space: 2, inner: 3, print: 3, cond: 4, newline: 5 },
        cpp: { outer: 1, space: 2, inner: 3, print: 3, cond: 4, newline: 5 },
        c: { outer: 1, space: 2, inner: 3, print: 3, cond: 4, newline: 5 },
        js: { outer: 1, space: 2, inner: 3, print: 3, cond: 4, newline: 5 }
      },
      trace(n) {
        const cols = 2 * n - 1;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = n - i - 1;
          const peak = 2 * i + 1;
          let col = 0;
          let line = ' '.repeat(sp);
          b.meta('outer', i, 0, { n, i, start: i + 1, peak }, `Row ${i}: climbs ${i + 1}→${peak}→${i + 1}`);
          for (let s = 0; s < sp; s++, col++) {
            b.cell('space', i, col, '·', 'space', { n, i, s }, `(${i}, ${col}): leading space`, `spaces = n - i - 1`);
          }
          for (let j = i + 1; j <= peak; j++, col++) {
            b.cell('print', i, col, String(j), j === peak ? 'star' : 'num', { n, i, j, phase: 'asc' },
              `(${i}, ${col}): climb → ${j}`, `Ascending ${i + 1}..${peak}`);
            line += j;
          }
          for (let j = peak - 1; j >= i + 1; j--, col++) {
            b.cell('print', i, col, String(j), 'alpha', { n, i, j, phase: 'desc' },
              `(${i}, ${col}): mirror → ${j}`, `Descending ${peak - 1}..${i + 1}`);
            line += j;
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: 2 * i + 1, preview: line });
        }
        return b.finish(rows, `Every row is shifted up by +i compared to the Palindromic Number Pyramid!`);
      },
      notes: {
        question: 'Print: 1 / 232 / 34543 / 4567654 for n = 4 (Infosys & TCS Digital classic).',
        steps: [
          'Start value on row i is (i + 1); peak value is (i + 1) + i = 2i + 1.',
          'First loop climbs i+1 to 2i+1; second loop descends 2i back down to i+1.'
        ],
        mistake: 'Writing the upper bound as 2*i instead of 2*i + 1, which drops the row peak!',
        followup: 'Print values mod 10 so multi-digit peaks (n >= 6) stay cleanly single-column aligned.'
      }
    },

    /* 35. Hollow Hourglass */
    {
      id: 'hollow-hourglass',
      title: 'Hollow Hourglass',
      difficulty: 'hard',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['TCS Digital', 'Infosys', 'Zoho'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Pairs Hollow Inverted Pyramid on top with Hollow Pyramid on bottom sharing a single waist star.',
      formula: 'k = |n - 1 - i| | Border: k == n-1 || j == 0 || j == 2*k',
      miniN: 3,
      code: {
        python: `for i in range(2 * n - 1):
    k = abs(n - 1 - i)
    print(" " * (n - 1 - k), end="")
    for j in range(2 * k + 1):
        if k == n - 1 or j == 0 or j == 2 * k:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = Math.abs(n - 1 - i);
    for (int s = 0; s < n - 1 - k; s++) System.out.print(" ");
    for (int j = 0; j < 2 * k + 1; j++) {
        System.out.print((k == n - 1 || j == 0 || j == 2 * k) ? "*" : " ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = abs(n - 1 - i);
    for (int s = 0; s < n - 1 - k; s++) cout << " ";
    for (int j = 0; j < 2 * k + 1; j++)
        cout << ((k == n - 1 || j == 0 || j == 2 * k) ? "*" : " ");
    cout << endl;
}`,
        c: `for (int i = 0; i < 2 * n - 1; i++) {
    int k = abs(n - 1 - i);
    for (int s = 0; s < n - 1 - k; s++) printf(" ");
    for (int j = 0; j < 2 * k + 1; j++)
        printf((k == n - 1 || j == 0 || j == 2 * k) ? "*" : " ");
    printf("\\n");
}`,
        js: `for (let i = 0; i < 2 * n - 1; i++) {
  const k = Math.abs(n - 1 - i);
  let row = " ".repeat(n - 1 - k);
  for (let j = 0; j < 2 * k + 1; j++) {
    row += (k === n - 1 || j === 0 || j === 2 * k) ? "*" : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, cond: 2, space: 3, inner: 4, print: 6, skip: 8, newline: 9 },
        java: { outer: 1, cond: 2, space: 3, inner: 4, print: 5, skip: 5, newline: 7 },
        cpp: { outer: 1, cond: 2, space: 3, inner: 4, print: 5, skip: 5, newline: 6 },
        c: { outer: 1, cond: 2, space: 3, inner: 4, print: 5, skip: 5, newline: 6 },
        js: { outer: 1, cond: 2, space: 3, inner: 4, print: 5, skip: 5, newline: 7 }
      },
      trace(n, sym) {
        const size = 2 * n - 1;
        const b = tb(size, size);
        const rows = [];
        for (let i = 0; i < size; i++) {
          const k = Math.abs(n - 1 - i);
          const sp = n - 1 - k;
          let line = ' '.repeat(sp);
          let cnt = 0;
          b.meta('outer', i, 0, { n, i, k, spaces: sp }, `Row ${i}: k = ${k} (${k === n - 1 ? 'solid cap' : 'hollow slant'})`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, k, s }, `(${i}, ${s}): leading space`, `spaces = n - 1 - k`);
          }
          for (let j = 0; j < 2 * k + 1; j++) {
            const ok = k === n - 1 || j === 0 || j === 2 * k;
            const why = k === n - 1 ? 'top/bottom bar (k==n-1)' : j === 0 ? 'left edge (j==0)' : j === 2 * k ? 'right edge (j==2*k)' : 'hollow inside';
            if (ok) {
              b.cell('print', i, sp + j, sym, 'star', { n, i, k, j }, `(${i}, ${sp + j}): ${why}`, why);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, sp + j, ' ', 'skip', { n, i, k, j }, `(${i}, ${sp + j}): skip`, why);
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: cnt, preview: line });
        }
        return b.finish(rows, `Checking k == n - 1 handles BOTH the top and bottom solid caps at once!`);
      },
      notes: {
        question: 'Print a hollow hourglass / sandglass pattern of width 2n - 1.',
        steps: [
          'Use the single mirrored parameter k = |n - 1 - i|.',
          'Solid caps are exactly where k == n - 1; slant edges are j == 0 and j == 2*k.'
        ],
        mistake: 'Forgetting that k == 0 (the center waist) prints a single star where j == 0 and j == 2*k both hold.',
        followup: 'Turn it into an X inside a top/bottom bar — this is literally the exact same shape!'
      }
    },

    /* 36. Snake Number Matrix */
    {
      id: 'snake-matrix',
      title: 'Snake Number Matrix',
      difficulty: 'hard',
      category: 'matrix',
      supportsSymbol: false,
      companies: ['Amazon', 'Zoho', 'TCS Digital', 'Infosys'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Boustrophedon traversal: even rows sweep left → right while odd rows snake right → left.',
      formula: 'Row i even: i*n + j + 1 | Row i odd: (i + 1)*n - j',
      miniN: 4,
      code: {
        python: `for i in range(n):
    for j in range(n):
        if i % 2 == 0:
            val = i * n + j + 1
        else:
            val = (i + 1) * n - j
        print(val, end=" ")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        int val = (i % 2 == 0) ? (i * n + j + 1) : ((i + 1) * n - j);
        System.out.print(val + " ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        int val = (i % 2 == 0) ? (i * n + j + 1) : ((i + 1) * n - j);
        cout << val << " ";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        int val = (i % 2 == 0) ? (i * n + j + 1) : ((i + 1) * n - j);
        printf("%d ", val);
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = [];
  for (let j = 0; j < n; j++) {
    row.push(i % 2 === 0 ? i * n + j + 1 : (i + 1) * n - j);
  }
  console.log(row.join(" "));
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, cond: 3, print: 7, newline: 8 },
        java: { outer: 1, inner: 2, cond: 3, print: 4, newline: 6 },
        cpp: { outer: 1, inner: 2, cond: 3, print: 4, newline: 6 },
        c: { outer: 1, inner: 2, cond: 3, print: 4, newline: 6 },
        js: { outer: 1, inner: 3, cond: 4, print: 4, newline: 6 }
      },
      trace(n) {
        const b = tb(n, n);
        const padW = String(n * n).length;
        const rows = [];
        let num = 1;
        for (let i = 0; i < n; i++) {
          const even = i % 2 === 0;
          const rowVals = new Array(n);
          b.meta('outer', i, even ? 0 : n - 1, { n, i, dir: even ? '→' : '←' }, `Row ${i} (${even ? 'even →' : 'odd ←'})`);
          for (let step = 0; step < n; step++) {
            const c = even ? step : n - 1 - step;
            const val = num++;
            rowVals[c] = val;
            b.cell('print', i, c, String(val), even ? 'num' : 'alpha', { n, i, col: c, dir: even ? '→' : '←', val },
              `(${i}, ${c}): ${even ? 'L→R' : 'R→L'} → ${val}`,
              even ? `i*n + j + 1 = ${val}` : `(i+1)*n - j = ${val}`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: n, preview: rowVals.map(v => String(v).padStart(padW, ' ')).join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `O(1) space formula computes any cell directly without allocating a 2D array!`, stdout);
      },
      notes: {
        question: 'Print an n × n snake/zig-zag matrix (1 2 3 / 6 5 4 / 7 8 9) in O(1) extra space.',
        steps: [
          'Even rows run left → right: i*n + 1 up to i*n + n.',
          'Odd rows run right → left: (i+1)*n down to i*n + 1.',
          'Watch the animation above trace the actual serpentine path!'
        ],
        mistake: 'Using a 2D array when the interviewer specifically asks for O(1) extra space.',
        followup: 'LeetCode 498 / GFG classic: Traverse a matrix in snake pattern vs spiral pattern.'
      }
    },

    /* 37. Diagonal Fill Matrix */
    {
      id: 'diagonal-matrix',
      title: 'Diagonal Fill Matrix',
      difficulty: 'hard',
      category: 'matrix',
      supportsSymbol: false,
      companies: ['Amazon', 'TCS Digital', 'Zoho', 'Google'],
      time: 'O(n²)',
      space: 'O(n²)',
      description: 'Fills 1..n² along anti-diagonals (where row + col = d stays constant from 0 to 2n - 2).',
      formula: 'For d = 0..2n-2: every cell with (r + c == d) lies on diagonal d',
      miniN: 4,
      code: {
        python: `mat = [[0] * n for _ in range(n)]
num = 1
for d in range(2 * n - 1):
    r = 0 if d < n else d - n + 1
    c = d if d < n else n - 1
    while r < n and c >= 0:
        mat[r][c] = num
        num += 1
        r += 1; c -= 1`,
        java: `int[][] mat = new int[n][n];
int num = 1;
for (int d = 0; d < 2 * n - 1; d++) {
    int r = (d < n) ? 0 : d - n + 1;
    int c = (d < n) ? d : n - 1;
    while (r < n && c >= 0) {
        mat[r][c] = num++;
        r++; c--;
    }
}`,
        cpp: `vector<vector<int>> mat(n, vector<int>(n));
int num = 1;
for (int d = 0; d < 2 * n - 1; d++) {
    int r = (d < n) ? 0 : d - n + 1;
    int c = (d < n) ? d : n - 1;
    while (r < n && c >= 0) {
        mat[r][c] = num++;
        r++; c--;
    }
}`,
        c: `int mat[20][20], num = 1;
for (int d = 0; d < 2 * n - 1; d++) {
    int r = (d < n) ? 0 : d - n + 1;
    int c = (d < n) ? d : n - 1;
    while (r < n && c >= 0) {
        mat[r][c] = num++;
        r++; c--;
    }
}`,
        js: `const mat = Array.from({ length: n }, () => Array(n).fill(0));
let num = 1;
for (let d = 0; d < 2 * n - 1; d++) {
  let r = d < n ? 0 : d - n + 1;
  let c = d < n ? d : n - 1;
  while (r < n && c >= 0) {
    mat[r][c] = num++;
    r++; c--;
  }
}`
      },
      lineMap: {
        python: { outer: 3, cond: 4, inner: 6, print: 7, newline: 9 },
        java: { outer: 3, cond: 4, inner: 6, print: 7, newline: 8 },
        cpp: { outer: 3, cond: 4, inner: 6, print: 7, newline: 8 },
        c: { outer: 2, cond: 3, inner: 5, print: 6, newline: 7 },
        js: { outer: 3, cond: 4, inner: 6, print: 7, newline: 8 }
      },
      trace(n) {
        const b = tb(n, n);
        const mat = Array.from({ length: n }, () => Array(n).fill(0));
        let num = 1;
        for (let d = 0; d < 2 * n - 1; d++) {
          let r = d < n ? 0 : d - n + 1;
          let c = d < n ? d : n - 1;
          b.meta('outer', r, c, { d, r, c, num }, `Diagonal d = ${d} (invariant: r + c = ${d})`);
          while (r < n && c >= 0) {
            mat[r][c] = num;
            b.cell('print', r, c, String(num), d % 2 === 0 ? 'num' : 'alpha', { d, r, c, num },
              `↙ diag ${d}: (${r}, ${c}) = ${num}`,
              `r + c = ${r + c} = d (${d})`);
            num++;
            r++;
            c--;
          }
        }
        const padW = String(n * n).length;
        const rows = mat.map((r, i) => ({
          i, spaces: 0, chars: n,
          preview: r.map(v => String(v).padStart(padW, ' ')).join(' ')
        }));
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Key insight: there are exactly (2n - 1) anti-diagonals; every cell on one has the same (r + c)!`, stdout);
      },
      notes: {
        question: 'Fill an n × n matrix with 1..n² sweeping down each anti-diagonal (top-right to bottom-left).',
        steps: [
          'An n × n matrix has 2n - 1 anti-diagonals indexed d = 0..2n-2.',
          'First n diagonals start along top row (0, d). Remaining diagonals start along right edge (d - n + 1, n - 1).',
          'Walk diagonally down-left: r++, c-- until out of bounds.'
        ],
        mistake: 'Forgetting the second half of diagonals starting on the rightmost column!',
        followup: 'LeetCode 498 (Diagonal Traverse): reverse direction on alternating diagonals!'
      }
    },

    /* 38. String X-Pattern (Zoho Round 2 Classic!) */
    {
      id: 'string-x-pattern',
      title: 'String X-Pattern (Zoho)',
      difficulty: 'hard',
      category: 'alphabets',
      supportsSymbol: false,
      supportsWord: true,
      defaultWord: 'PROGRAM',
      companies: ['Zoho', 'TCS Digital', 'Infosys', 'Amazon'],
      time: 'O(L²)',
      space: 'O(1)',
      description: "Zoho's most famous Round-2 interview pattern! Type your own word in the toolbar above to print it along both X diagonals.",
      formula: 'If i == j OR i + j == len - 1 → print word[j]',
      miniN: 5,
      code: {
        python: `word = "PROGRAM"
L = len(word)
for i in range(L):
    for j in range(L):
        if i == j or i + j == L - 1:
            print(word[j], end="")
        else:
            print(" ", end="")
    print()`,
        java: `String word = "PROGRAM";
int L = word.length();
for (int i = 0; i < L; i++) {
    for (int j = 0; j < L; j++) {
        if (i == j || i + j == L - 1)
            System.out.print(word.charAt(j));
        else
            System.out.print(" ");
    }
    System.out.println();
}`,
        cpp: `string word = "PROGRAM";
int L = word.length();
for (int i = 0; i < L; i++) {
    for (int j = 0; j < L; j++) {
        if (i == j || i + j == L - 1)
            cout << word[j];
        else
            cout << " ";
    }
    cout << endl;
}`,
        c: `char word[] = "PROGRAM";
int L = strlen(word);
for (int i = 0; i < L; i++) {
    for (int j = 0; j < L; j++) {
        if (i == j || i + j == L - 1)
            printf("%c", word[j]);
        else
            printf(" ");
    }
    printf("\\n");
}`,
        js: `const word = "PROGRAM";
const L = word.length;
for (let i = 0; i < L; i++) {
  let row = "";
  for (let j = 0; j < L; j++) {
    row += (i === j || i + j === L - 1) ? word[j] : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 9 },
        java: { outer: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 10 },
        cpp: { outer: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 10 },
        c: { outer: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 10 },
        js: { outer: 3, inner: 5, cond: 6, print: 6, skip: 6, newline: 8 }
      },
      trace(n, sym, customWord) {
        const cleaned = String(customWord || 'PROGRAM').toUpperCase().replace(/[^A-Z0-9]/g, '');
        const word = cleaned.length >= 3 ? cleaned.slice(0, 11) : 'PROGRAM';
        const L = word.length;
        const b = tb(L, L);
        const rows = [];
        for (let i = 0; i < L; i++) {
          let line = '';
          let cnt = 0;
          b.meta('outer', i, 0, { word, L, i }, `Row ${i}: diagonal chars at j=${i} ('${word[i]}') & j=${L - 1 - i} ('${word[L - 1 - i]}')`);
          for (let j = 0; j < L; j++) {
            const d1 = i === j;
            const d2 = i + j === L - 1;
            if (d1 || d2) {
              const ch = word[j];
              const why = (d1 && d2) ? `center intersection → word[${j}]='${ch}'` : d1 ? `main diag (i==j) → word[${j}]='${ch}'` : `anti-diag (i+j==L-1) → word[${j}]='${ch}'`;
              b.cell('print', i, j, ch, (d1 && d2) ? 'star' : 'alpha', { word, i, j, ch }, `(${i}, ${j}): ${why}`, why);
              line += ch;
              cnt++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { word, i, j }, `(${i}, ${j}): blank space`, 'Off-diagonal cell');
              line += ' ';
            }
          }
          b.newline(i, { L, i });
          rows.push({ i, spaces: 0, chars: cnt, preview: line.replace(/\s+$/, '') });
        }
        const tip = L % 2 === 0
          ? `Tip: "${word}" has even length (${L}) — try an odd word like PROGRAM for a single center letter!`
          : `Word "${word}" (${L} × ${L}) — change it using the Word input box in the toolbar!`;
        return b.finish(rows, tip);
      },
      notes: {
        question: 'Given an odd-length string like "PROGRAM", print it in an X pattern (Zoho Round 2 classic!).',
        steps: [
          'Use the exact X-Pattern condition: i == j || i + j == L - 1.',
          'Instead of printing "*", print word[j] (so characters stay vertically aligned in their column!).',
          'Note: some variations ask for word[i] instead — always check the sample output!'
        ],
        mistake: 'Printing word[i] when the sample shows the full word reading horizontally column-by-column (word[j]).',
        followup: 'What if the input string has even length? Clarify whether to reject or allow a 2×2 center.'
      }
    },

    /* 39. Heart Star Pattern */
    {
      id: 'heart-pattern',
      title: 'Heart Star Pattern',
      difficulty: 'hard',
      category: 'stars',
      supportsSymbol: true,
      companies: ['Fresher Lab', 'TCS', 'Wipro'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Classic composite shape: two rounded side-by-side upper lobes placed directly over an inverted triangle.',
      formula: 'Top lobes: i = n/2..n-1 | Bottom inverted pyramid: i = n..1',
      miniN: 6,
      code: {
        python: `# Upper two rounded lobes
for i in range(n // 2, n, 2):
    print(" " * ((n - i) // 2), end="")
    print("*" * i, end="")
    print(" " * (n - i), end="")
    print("*" * i)
# Lower inverted triangle
for i in range(n, 0, -1):
    print(" " * (n - i), end="")
    print("*" * (2 * i - 1))`,
        java: `for (int i = n / 2; i < n; i += 2) {
    for (int s = 1; s < n - i; s += 2) System.out.print(" ");
    for (int j = 0; j < i; j++) System.out.print("*");
    for (int s = 0; s < n - i; s++) System.out.print(" ");
    for (int j = 0; j < i; j++) System.out.print("*");
    System.out.println();
}
for (int i = n; i >= 1; i--) {
    for (int s = 0; s < n - i; s++) System.out.print(" ");
    for (int j = 0; j < 2 * i - 1; j++) System.out.print("*");
    System.out.println();
}`,
        cpp: `for (int i = n / 2; i < n; i += 2) {
    for (int s = 1; s < n - i; s += 2) cout << " ";
    for (int j = 0; j < i; j++) cout << "*";
    for (int s = 0; s < n - i; s++) cout << " ";
    for (int j = 0; j < i; j++) cout << "*";
    cout << endl;
}
for (int i = n; i >= 1; i--) {
    for (int s = 0; s < n - i; s++) cout << " ";
    for (int j = 0; j < 2 * i - 1; j++) cout << "*";
    cout << endl;
}`,
        c: `for (int i = n / 2; i < n; i += 2) {
    for (int s = 1; s < n - i; s += 2) printf(" ");
    for (int j = 0; j < i; j++) printf("*");
    for (int s = 0; s < n - i; s++) printf(" ");
    for (int j = 0; j < i; j++) printf("*");
    printf("\\n");
}
for (int i = n; i >= 1; i--) {
    for (int s = 0; s < n - i; s++) printf(" ");
    for (int j = 0; j < 2 * i - 1; j++) printf("*");
    printf("\\n");
}`,
        js: `for (let i = Math.floor(n / 2); i < n; i += 2) {
  const lead = " ".repeat(Math.floor((n - i) / 2));
  const lobe = "*".repeat(i);
  const gap = " ".repeat(n - i);
  console.log(lead + lobe + gap + lobe);
}
for (let i = n; i >= 1; i--) {
  console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
}`
      },
      lineMap: {
        python: { outer: 2, space: 3, print: 4, inner: 8, newline: 6 },
        java: { outer: 1, space: 2, print: 3, inner: 8, newline: 6 },
        cpp: { outer: 1, space: 2, print: 3, inner: 8, newline: 6 },
        c: { outer: 1, space: 2, print: 3, inner: 8, newline: 6 },
        js: { outer: 1, space: 2, print: 3, inner: 7, newline: 5 }
      },
      trace(n, sym) {
        const size = Math.max(6, n);
        const topRows = [];
        for (let i = Math.floor(size / 2); i < size; i += 2) {
          topRows.push(i);
        }
        const totalRows = topRows.length + size;
        const maxCols = Math.max(
          2 * size - 1,
          ...topRows.map(i => Math.floor((size - i) / 2) + i + (size - i) + i)
        );
        const b = tb(totalRows, maxCols);
        const rows = [];
        let rowIdx = 0;

        for (const i of topRows) {
          const lead = Math.floor((size - i) / 2);
          const gap = size - i;
          let col = 0;
          b.meta('outer', rowIdx, 0, { n: size, i, part: 'lobes', lead, gap }, `Upper lobe row: lead=${lead}, lobe=${i}, gap=${gap}`);
          for (let s = 0; s < lead; s++, col++) {
            b.cell('space', rowIdx, col, '·', 'space', { row: rowIdx, s }, `(${rowIdx}, ${col}): lobe lead space`, `lead = (n - i) / 2 = ${lead}`);
          }
          for (let j = 0; j < i; j++, col++) {
            b.cell('print', rowIdx, col, sym, 'star', { row: rowIdx, j, part: 'left-lobe' }, `(${rowIdx}, ${col}): left lobe star`, `Left lobe (${j + 1}/${i})`);
          }
          for (let s = 0; s < gap; s++, col++) {
            b.cell('space', rowIdx, col, '·', 'space', { row: rowIdx, s }, `(${rowIdx}, ${col}): notch gap`, `gap = n - i = ${gap}`);
          }
          for (let j = 0; j < i; j++, col++) {
            b.cell('print', rowIdx, col, sym, 'star', { row: rowIdx, j, part: 'right-lobe' }, `(${rowIdx}, ${col}): right lobe star`, `Right lobe (${j + 1}/${i})`);
          }
          b.newline(rowIdx, { row: rowIdx });
          rows.push({ i: rowIdx, spaces: lead + gap, chars: 2 * i, preview: ' '.repeat(lead) + sym.repeat(i) + ' '.repeat(gap) + sym.repeat(i) });
          rowIdx++;
        }

        for (let i = size; i >= 1; i--) {
          const sp = size - i;
          const st = 2 * i - 1;
          let col = 0;
          b.meta('inner', rowIdx, 0, { n: size, i, part: 'point', spaces: sp, stars: st }, `Lower heart tip: spaces=${sp}, stars=${st}`);
          for (let s = 0; s < sp; s++, col++) {
            b.cell('space', rowIdx, col, '·', 'space', { row: rowIdx, s }, `(${rowIdx}, ${col}): leading space`, `spaces = n - i = ${sp}`);
          }
          for (let j = 0; j < st; j++, col++) {
            b.cell('print', rowIdx, col, sym, 'star', { row: rowIdx, j, part: 'triangle' }, `(${rowIdx}, ${col}): lower triangle star`, `stars = 2*i - 1 = ${st}`);
          }
          b.newline(rowIdx, { row: rowIdx });
          rows.push({ i: rowIdx, spaces: sp, chars: st, preview: ' '.repeat(sp) + sym.repeat(st) });
          rowIdx++;
        }

        const note = n < 6 ? `Auto-sized to n=${size} so the rounded lobes stay crisp (looks best at n = 6)` : `Upper lobes + inverted pyramid (classic composite design!)`;
        return b.finish(rows, note);
      },
      notes: {
        question: 'Print a heart shape made of stars.',
        steps: [
          'Decompose it visually into two stacked sub-patterns:',
          '1. Top half: two growing star lobes separated by a shrinking notch gap.',
          '2. Bottom half: a standard Inverted Pyramid of height n.'
        ],
        mistake: 'Trying to find one giant if-statement instead of composing lobes + inverted pyramid.',
        followup: 'Bonus: print your name centered inside the middle row of the heart!'
      }
    }
  ];

  PL.registerPatterns(HARD_PATTERNS);
})(window);
