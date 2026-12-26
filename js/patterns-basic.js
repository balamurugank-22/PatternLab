/* ==========================================================
   PatternLab — Basic Patterns (10 Fundamental Loop Patterns)
   ========================================================== */
(function (global) {
  'use strict';
  const PL = global.PATTERN_LAB;
  const tb = PL.createTraceBuilder;

  const BASIC_PATTERNS = [
    /* 1. Solid Square */
    {
      id: 'solid-square',
      title: 'Solid Square',
      difficulty: 'basic',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Wipro', 'Cognizant'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Prints an n × n grid of stars — the essential starting point for mastering nested loops.',
      formula: 'Rows: i = 0..n-1 | Cols: j = 0..n-1 | Always print *',
      code: {
        python: `for i in range(n):
    for j in range(n):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        cout << "*";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        printf("*");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j < n; j++) {
    row += "*";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, print: 3, newline: 4 },
        java: { outer: 1, inner: 2, print: 3, newline: 5 },
        cpp: { outer: 1, inner: 2, print: 3, newline: 5 },
        c: { outer: 1, inner: 2, print: 3, newline: 5 },
        js: { outer: 1, inner: 3, print: 4, newline: 6 }
      },
      trace(n, sym) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          b.meta('outer', i, 0, { n, i }, `Start row i = ${i}`);
          for (let j = 0; j < n; j++) {
            b.cell('print', i, j, sym, 'star', { n, i, j },
              `(${i}, ${j}): inside n×n grid → print ${sym}`,
              `Always prints because 0 ≤ i, j < ${n}`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: n, preview: sym.repeat(n) });
        }
        return b.finish(rows, `Output dimensions: ${n} rows × ${n} columns`);
      },
      notes: {
        question: 'Given an integer n, print a solid n × n square of stars using nested loops.',
        steps: [
          'Outer loop runs n times (one iteration per row, i = 0 to n - 1).',
          'Inner loop runs n times for each row (j = 0 to n - 1) and prints * without a newline.',
          'After the inner loop finishes a row, print a newline to move down.'
        ],
        mistake: 'Forgetting to move to the next line AFTER the inner loop (either printing newline inside the inner loop or never printing it).',
        followup: 'Convert it into a hollow square, or fill it with sequential numbers 1..n².'
      }
    },

    /* 2. Hollow Square */
    {
      id: 'hollow-square',
      title: 'Hollow Square',
      difficulty: 'basic',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Accenture'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Prints stars only along the four borders of an n × n square, leaving the interior blank.',
      formula: 'Border condition: i == 0 || i == n-1 || j == 0 || j == n-1',
      code: {
        python: `for i in range(n):
    for j in range(n):
        if i == 0 or i == n - 1 or j == 0 or j == n - 1:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i == 0 || i == n - 1 || j == 0 || j == n - 1) {
            System.out.print("*");
        } else {
            System.out.print(" ");
        }
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i == 0 || i == n - 1 || j == 0 || j == n - 1)
            cout << "*";
        else
            cout << " ";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i == 0 || i == n - 1 || j == 0 || j == n - 1)
            printf("*");
        else
            printf(" ");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j < n; j++) {
    if (i === 0 || i === n - 1 || j === 0 || j === n - 1) {
      row += "*";
    } else {
      row += " ";
    }
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 7 },
        java: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 9 },
        cpp: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 8 },
        c: { outer: 1, inner: 2, cond: 3, print: 4, skip: 6, newline: 8 },
        js: { outer: 1, inner: 3, cond: 4, print: 5, skip: 7, newline: 10 }
      },
      trace(n, sym) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          let line = '';
          let count = 0;
          b.meta('outer', i, 0, { n, i }, `Row i = ${i}`);
          for (let j = 0; j < n; j++) {
            const onBorder = i === 0 || i === n - 1 || j === 0 || j === n - 1;
            const why = i === 0 ? 'top edge (i==0)' : i === n - 1 ? 'bottom edge (i==n-1)' : j === 0 ? 'left edge (j==0)' : j === n - 1 ? 'right edge (j==n-1)' : 'interior cell';
            if (onBorder) {
              b.cell('print', i, j, sym, 'star', { n, i, j, border: true },
                `(${i}, ${j}): ${why} → print ${sym}`,
                `Border check TRUE (${why})`);
              line += sym;
              count++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { n, i, j, border: false },
                `(${i}, ${j}): interior → print space`,
                'Border check FALSE → hollow interior');
              line += ' ';
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: count, preview: line });
        }
        return b.finish(rows, `Output dimensions: ${n} × ${n} hollow border`);
      },
      notes: {
        question: 'Print a hollow square border of size n × n.',
        steps: [
          'Keep the exact same n × n nested loops as Solid Square.',
          'A cell is on the border if it is in the first row (i == 0), last row (i == n-1), first col (j == 0), or last col (j == n-1).',
          'Print * on borders, and a space " " for interior cells.'
        ],
        mistake: 'Using && instead of || in the border condition, or forgetting to print the interior space (which collapses the right edge onto the left edge!).',
        followup: 'Add both diagonals (i == j || i + j == n - 1) inside the hollow square.'
      }
    },

    /* 3. Right-Angled Triangle */
    {
      id: 'right-triangle',
      title: 'Right-Angled Triangle',
      difficulty: 'basic',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Wipro', 'Capgemini'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Each row prints one more star than the previous row: 1, 2, 3, ..., n.',
      formula: 'Row i has (i + 1) stars (0-indexed) | Inner loop: j <= i',
      code: {
        python: `for i in range(n):
    for j in range(i + 1):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        cout << "*";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        printf("*");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j <= i; j++) {
    row += "*";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, print: 3, newline: 4 },
        java: { outer: 1, inner: 2, print: 3, newline: 5 },
        cpp: { outer: 1, inner: 2, print: 3, newline: 5 },
        c: { outer: 1, inner: 2, print: 3, newline: 5 },
        js: { outer: 1, inner: 3, print: 4, newline: 6 }
      },
      trace(n, sym) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          b.meta('outer', i, 0, { n, i, cols: i + 1 }, `Row ${i}: will print ${i + 1} star(s)`);
          for (let j = 0; j <= i; j++) {
            b.cell('print', i, j, sym, 'star', { n, i, j },
              `(${i}, ${j}): j ≤ i (${j} ≤ ${i}) → print ${sym}`,
              `Inner bound j ≤ i (${j} ≤ ${i})`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: i + 1, preview: sym.repeat(i + 1) });
        }
        return b.finish(rows, `Row i prints exactly (i + 1) stars — total ${n * (n + 1) / 2} stars`);
      },
      notes: {
        question: 'Print a left-aligned right-angled triangle of height n.',
        steps: [
          'Row 0 prints 1 star, row 1 prints 2 stars, ..., row i prints i + 1 stars.',
          'Tie the inner loop upper bound directly to i: j <= i (or range(i + 1) in Python).',
          'No leading spaces are needed.'
        ],
        mistake: 'Using range(i) in Python instead of range(i + 1), which leaves row 0 completely blank!',
        followup: 'Flip it vertically (Inverted Triangle) or right-align it with leading spaces.'
      }
    },

    /* 4. Inverted Right Triangle */
    {
      id: 'inverted-right-triangle',
      title: 'Inverted Right Triangle',
      difficulty: 'basic',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Wipro', 'Hexaware'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Starts with n stars on the top row and shrinks by 1 star each row down to 1.',
      formula: 'Row i has (n - i) stars | Inner loop: j = 0 .. n - i - 1',
      code: {
        python: `for i in range(n):
    for j in range(n - i):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n - i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n - i; j++) {
        cout << "*";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j < n - i; j++) {
        printf("*");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j < n - i; j++) {
    row += "*";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, print: 3, newline: 4 },
        java: { outer: 1, inner: 2, print: 3, newline: 5 },
        cpp: { outer: 1, inner: 2, print: 3, newline: 5 },
        c: { outer: 1, inner: 2, print: 3, newline: 5 },
        js: { outer: 1, inner: 3, print: 4, newline: 6 }
      },
      trace(n, sym) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const count = n - i;
          b.meta('outer', i, 0, { n, i, cols: count }, `Row ${i}: n - i = ${count} star(s)`);
          for (let j = 0; j < count; j++) {
            b.cell('print', i, j, sym, 'star', { n, i, j },
              `(${i}, ${j}): j < n - i (${j} < ${count}) → print ${sym}`,
              `Prints while j < n - i (${count})`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: count, preview: sym.repeat(count) });
        }
        return b.finish(rows, `Row i shrinks from n (${n}) down to 1`);
      },
      notes: {
        question: 'Print an inverted right-angled triangle starting with n stars.',
        steps: [
          'For row 0 → n stars, row 1 → n-1 stars, ..., row i → n - i stars.',
          'Alternatively, loop i backwards from n down to 1 and print i stars.'
        ],
        mistake: 'Writing j < n - i - 1 instead of j < n - i, dropping the last star from every row.',
        followup: 'Combine Right Triangle and Inverted Triangle to create a Half Diamond / Right Arrow.'
      }
    },

    /* 5. Right-Aligned Triangle (Mirror) */
    {
      id: 'mirror-triangle',
      title: 'Right-Aligned Triangle',
      difficulty: 'basic',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Cognizant'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'First pattern introducing a dedicated leading-space loop before printing stars.',
      formula: 'Spaces: n - i - 1 | Stars: i + 1 | Total per row = n',
      code: {
        python: `for i in range(n):
    for s in range(n - i - 1):
        print(" ", end="")
    for j in range(i + 1):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) {
        System.out.print(" ");
    }
    for (int j = 0; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) {
        cout << " ";
    }
    for (int j = 0; j <= i; j++) {
        cout << "*";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) {
        printf(" ");
    }
    for (int j = 0; j <= i; j++) {
        printf("*");
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let s = 0; s < n - i - 1; s++) {
    row += " ";
  }
  for (let j = 0; j <= i; j++) {
    row += "*";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        java: { outer: 1, space: 3, inner: 5, print: 6, newline: 8 },
        cpp: { outer: 1, space: 3, inner: 5, print: 6, newline: 8 },
        c: { outer: 1, space: 3, inner: 5, print: 6, newline: 8 },
        js: { outer: 1, space: 4, inner: 6, print: 7, newline: 9 }
      },
      trace(n, sym) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = n - i - 1;
          const st = i + 1;
          b.meta('outer', i, 0, { n, i, spaces: sp, stars: st }, `Row ${i}: ${sp} space(s) + ${st} star(s)`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s },
              `(${i}, ${s}): leading space s < ${sp}`,
              `Leading space (${s + 1} of ${sp})`);
          }
          for (let j = 0; j < st; j++) {
            b.cell('print', i, sp + j, sym, 'star', { n, i, j },
              `(${i}, ${sp + j}): star ${j + 1} of ${st}`,
              `Right-aligned star (col ${sp + j})`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: st, preview: ' '.repeat(sp) + sym.repeat(st) });
        }
        return b.finish(rows, `Notice the invariant: spaces + stars = (n-i-1) + (i+1) = n (${n})`);
      },
      notes: {
        question: 'Print a right-aligned staircase/triangle of stars (HackerRank Staircase problem).',
        steps: [
          'Every row has total width n.',
          'First inner loop prints (n - i - 1) leading spaces.',
          'Second inner loop prints (i + 1) stars immediately after.'
        ],
        mistake: 'Using n - i spaces instead of n - i - 1, which shifts the entire triangle one column right.',
        followup: 'Replace the star loop with numbers or build a full Centered Pyramid (2*i + 1 stars).'
      }
    },

    /* 6. Number Triangle (Column 1..i) */
    {
      id: 'number-triangle-col',
      title: 'Number Triangle (1..i)',
      difficulty: 'basic',
      category: 'numbers',
      supportsSymbol: false,
      companies: ['TCS', 'Infosys', 'Tech Mahindra'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Prints ascending column numbers starting at 1 on every row.',
      formula: 'Print (j + 1) inside triangle loop j = 0..i',
      code: {
        python: `for i in range(n):
    for j in range(i + 1):
        print(j + 1, end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        System.out.print(j + 1);
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        cout << (j + 1);
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        printf("%d", j + 1);
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j <= i; j++) {
    row += (j + 1);
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, print: 3, newline: 4 },
        java: { outer: 1, inner: 2, print: 3, newline: 5 },
        cpp: { outer: 1, inner: 2, print: 3, newline: 5 },
        c: { outer: 1, inner: 2, print: 3, newline: 5 },
        js: { outer: 1, inner: 3, print: 4, newline: 6 }
      },
      trace(n) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          let line = '';
          b.meta('outer', i, 0, { n, i }, `Row ${i}: prints 1 to ${i + 1}`);
          for (let j = 0; j <= i; j++) {
            const val = String(j + 1);
            b.cell('print', i, j, val, 'num', { n, i, j, val: j + 1 },
              `(${i}, ${j}): print column j + 1 = ${val}`,
              `Value depends on column j → j + 1 = ${val}`);
            line += val;
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: i + 1, preview: line });
        }
        return b.finish(rows, `Values reset to 1 on every row because we print inner index (j + 1)`);
      },
      notes: {
        question: 'Print 1 on row 1, 12 on row 2, 123 on row 3, up to n.',
        steps: [
          'Use the standard Right-Angled Triangle nested loop.',
          'Whenever values change across a row (1, 2, 3...), print a function of j.'
        ],
        mistake: 'Printing i instead of j, which repeats the same number across the row.',
        followup: 'Print 1..i then reverse i-1..1 to create a Palindromic Number Pyramid.'
      }
    },

    /* 7. Repeated Row Number Triangle */
    {
      id: 'number-triangle-row',
      title: 'Repeated Row Number',
      difficulty: 'basic',
      category: 'numbers',
      supportsSymbol: false,
      companies: ['Wipro', 'Cognizant', 'TCS'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Each row repeats its own row number: 1, 22, 333, 4444.',
      formula: 'Print (i + 1) inside triangle loop j = 0..i',
      code: {
        python: `for i in range(n):
    for j in range(i + 1):
        print(i + 1, end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        System.out.print(i + 1);
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        cout << (i + 1);
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        printf("%d", i + 1);
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j <= i; j++) {
    row += (i + 1);
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, print: 3, newline: 4 },
        java: { outer: 1, inner: 2, print: 3, newline: 5 },
        cpp: { outer: 1, inner: 2, print: 3, newline: 5 },
        c: { outer: 1, inner: 2, print: 3, newline: 5 },
        js: { outer: 1, inner: 3, print: 4, newline: 6 }
      },
      trace(n) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const val = String(i + 1);
          b.meta('outer', i, 0, { n, i, val: i + 1 }, `Row ${i}: repeats outer index ${val}`);
          for (let j = 0; j <= i; j++) {
            b.cell('print', i, j, val, 'num', { n, i, j, val: i + 1 },
              `(${i}, ${j}): print row i + 1 = ${val}`,
              `Value stays constant across row because it uses i`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: i + 1, preview: val.repeat(i + 1) });
        }
        return b.finish(rows, `Compare with Number Triangle (1..i): only 'j + 1' changed to 'i + 1'`);
      },
      notes: {
        question: 'Print a triangle where row k consists of digit k repeated k times.',
        steps: [
          'Notice every element in a given row is identical → it depends on outer variable i.',
          'Simply print (i + 1) inside the inner loop.'
        ],
        mistake: 'Confusing when to print i vs j — quick rule: same across row = i, changing across row = j.',
        followup: 'Reverse the row numbers from n down to 1.'
      }
    },

    /* 8. Floyd's Triangle */
    {
      id: 'floyds-triangle',
      title: "Floyd's Triangle",
      difficulty: 'basic',
      category: 'numbers',
      supportsSymbol: false,
      companies: ['TCS', 'Infosys', 'Accenture', 'Zoho'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Fills a right-angled triangle with continuously incrementing integers starting at 1.',
      formula: 'Maintain counter num = 1 outside both loops; print num then num++',
      code: {
        python: `num = 1
for i in range(n):
    for j in range(i + 1):
        print(num, end=" ")
        num += 1
    print()`,
        java: `int num = 1;
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        System.out.print(num + " ");
        num++;
    }
    System.out.println();
}`,
        cpp: `int num = 1;
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        cout << num++ << " ";
    }
    cout << endl;
}`,
        c: `int num = 1;
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        printf("%d ", num++);
    }
    printf("\\n");
}`,
        js: `let num = 1;
for (let i = 0; i < n; i++) {
  let row = [];
  for (let j = 0; j <= i; j++) {
    row.push(num++);
  }
  console.log(row.join(" "));
}`
      },
      lineMap: {
        python: { outer: 2, inner: 3, print: 4, newline: 6 },
        java: { outer: 2, inner: 3, print: 4, newline: 7 },
        cpp: { outer: 2, inner: 3, print: 4, newline: 6 },
        c: { outer: 2, inner: 3, print: 4, newline: 6 },
        js: { outer: 2, inner: 4, print: 5, newline: 7 }
      },
      trace(n) {
        const b = tb(n, n);
        const rows = [];
        let num = 1;
        for (let i = 0; i < n; i++) {
          const vals = [];
          b.meta('outer', i, 0, { n, i, num }, `Row ${i}: counter resumes at num = ${num}`);
          for (let j = 0; j <= i; j++) {
            const cur = num;
            b.cell('print', i, j, String(cur), 'num', { n, i, j, num: cur, next: cur + 1 },
              `(${i}, ${j}): print num = ${cur}, then num++ → ${cur + 1}`,
              `Persistent counter across rows (value = ${cur})`);
            vals.push(cur);
            num++;
          }
          b.newline(i, { n, i, num });
          rows.push({ i, spaces: 0, chars: i + 1, preview: vals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Ends at triangular number n(n+1)/2 = ${num - 1}`, stdout);
      },
      notes: {
        question: "Print Floyd's Triangle for n rows (1 / 2 3 / 4 5 6 / ...).",
        steps: [
          'Declare a counter variable num = 1 BEFORE the outer loop so it never resets.',
          'Use the standard triangle nested loop.',
          'Print num and increment num++ on every inner iteration.'
        ],
        mistake: 'Initializing num = 1 inside the outer loop (that resets every row to 1, 2, 3 instead of continuing).',
        followup: "Print Floyd's Triangle in reverse order starting from n*(n+1)/2 down to 1."
      }
    },

    /* 9. Binary Triangle (0-1 Checkerboard) */
    {
      id: 'binary-triangle',
      title: 'Binary 0-1 Triangle',
      difficulty: 'basic',
      category: 'numbers',
      supportsSymbol: false,
      companies: ['TCS', 'Infosys', 'Capgemini'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Alternates 1 and 0 in a checkerboard triangle using coordinate parity.',
      formula: 'If (i + j) % 2 == 0 → print 1, else print 0',
      code: {
        python: `for i in range(n):
    for j in range(i + 1):
        val = 1 if (i + j) % 2 == 0 else 0
        print(val, end=" ")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        System.out.print(((i + j) % 2 == 0 ? 1 : 0) + " ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        cout << ((i + j) % 2 == 0 ? 1 : 0) << " ";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        printf("%d ", (i + j) % 2 == 0 ? 1 : 0);
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = [];
  for (let j = 0; j <= i; j++) {
    row.push((i + j) % 2 === 0 ? 1 : 0);
  }
  console.log(row.join(" "));
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, cond: 3, print: 4, newline: 5 },
        java: { outer: 1, inner: 2, print: 3, newline: 5 },
        cpp: { outer: 1, inner: 2, print: 3, newline: 5 },
        c: { outer: 1, inner: 2, print: 3, newline: 5 },
        js: { outer: 1, inner: 3, print: 4, newline: 6 }
      },
      trace(n) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const vals = [];
          b.meta('outer', i, 0, { n, i }, `Row ${i}: starts with ${(i % 2 === 0) ? 1 : 0}`);
          for (let j = 0; j <= i; j++) {
            const even = (i + j) % 2 === 0;
            const val = even ? '1' : '0';
            b.cell('print', i, j, val, even ? 'num' : 'alpha', { n, i, j, sum: i + j, val },
              `(${i}, ${j}): i+j = ${i + j} (${even ? 'even' : 'odd'}) → print ${val}`,
              `(i + j) % 2 == ${(i + j) % 2} → ${val}`);
            vals.push(val);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: i + 1, preview: vals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Parity trick: adjacent cells always differ in (i + j) % 2`, stdout);
      },
      notes: {
        question: 'Print a binary triangle: 1 / 0 1 / 1 0 1 / 0 1 0 1 ...',
        steps: [
          'Check the sum (i + j) for each cell.',
          'Whenever (i + j) is even, print 1; when odd, print 0.',
          'This works with zero extra toggle state!'
        ],
        mistake: 'Using only j % 2 (which makes every row start with 1 instead of alternating rows).',
        followup: 'Explain how (i + j) % 2 generalizes to chessboard coloring problems.'
      }
    },

    /* 10. Alphabet Triangle */
    {
      id: 'alpha-triangle',
      title: 'Alphabet Triangle',
      difficulty: 'basic',
      category: 'alphabets',
      supportsSymbol: false,
      companies: ['TCS', 'Wipro', 'Mindtree'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Uses ASCII character offset math to print A, A B, A B C, ...',
      formula: "char = chr(ord('A') + j)  // ASCII 65 + j",
      code: {
        python: `for i in range(n):
    for j in range(i + 1):
        print(chr(65 + j), end=" ")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        System.out.print((char)('A' + j) + " ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        cout << char('A' + j) << " ";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        printf("%c ", 'A' + j);
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  let row = [];
  for (let j = 0; j <= i; j++) {
    row.push(String.fromCharCode(65 + j));
  }
  console.log(row.join(" "));
}`
      },
      lineMap: {
        python: { outer: 1, inner: 2, print: 3, newline: 4 },
        java: { outer: 1, inner: 2, print: 3, newline: 5 },
        cpp: { outer: 1, inner: 2, print: 3, newline: 5 },
        c: { outer: 1, inner: 2, print: 3, newline: 5 },
        js: { outer: 1, inner: 3, print: 4, newline: 6 }
      },
      trace(n) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const vals = [];
          b.meta('outer', i, 0, { n, i }, `Row ${i}: ASCII 65..${65 + i}`);
          for (let j = 0; j <= i; j++) {
            const code = 65 + j;
            const ch = String.fromCharCode(code);
            b.cell('print', i, j, ch, 'alpha', { n, i, j, ascii: code, ch },
              `(${i}, ${j}): ASCII 65 + ${j} = ${code} → '${ch}'`,
              `chr(ord('A') + ${j}) = '${ch}'`);
            vals.push(ch);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: i + 1, preview: vals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Remember: 'A' = 65, 'a' = 97, '0' = 48`, stdout);
      },
      notes: {
        question: 'Print an alphabet triangle: A / A B / A B C ...',
        steps: [
          'Remember ASCII code of uppercase A is 65.',
          'Compute character = (char)(65 + j) on each inner iteration.'
        ],
        mistake: 'Forgetting to cast (char) in Java/C++ (which prints integers 65, 66, 67 instead of A, B, C!).',
        followup: 'Print continuous letters (A / B C / D E F) or reverse rows starting from the nth letter.'
      }
    },

    /* 11. Inverted Right-Aligned Triangle */
    {
      id: 'inverted-mirror-triangle',
      title: 'Inverted Right-Aligned Triangle',
      difficulty: 'basic',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Wipro', 'Cognizant'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Completes the 4 basic triangle orientations: leading spaces grow while stars shrink from n down to 1.',
      formula: 'Spaces: i | Stars: n - i | Total width = n',
      code: {
        python: `for i in range(n):
    for s in range(i):
        print(" ", end="")
    for j in range(n - i):
        print("*", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < i; s++) System.out.print(" ");
    for (int j = 0; j < n - i; j++) System.out.print("*");
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < i; s++) cout << " ";
    for (int j = 0; j < n - i; j++) cout << "*";
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < i; s++) printf(" ");
    for (int j = 0; j < n - i; j++) printf("*");
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  console.log(" ".repeat(i) + "*".repeat(n - i));
}`
      },
      lineMap: {
        python: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        java: { outer: 1, space: 2, inner: 3, print: 3, newline: 4 },
        cpp: { outer: 1, space: 2, inner: 3, print: 3, newline: 4 },
        c: { outer: 1, space: 2, inner: 3, print: 3, newline: 4 },
        js: { outer: 1, print: 2, newline: 2 }
      },
      trace(n, sym) {
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = i;
          const st = n - i;
          b.meta('outer', i, 0, { n, i, spaces: sp, stars: st }, `Row ${i}: ${sp} space(s) + ${st} star(s)`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s }, `(${i}, ${s}): leading space`, `spaces = i = ${sp}`);
          }
          for (let j = 0; j < st; j++) {
            b.cell('print', i, sp + j, sym, 'star', { n, i, j }, `(${i}, ${sp + j}): star ${j + 1}/${st}`, `stars = n - i = ${st}`);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: st, preview: ' '.repeat(sp) + sym.repeat(st) });
        }
        return b.finish(rows, `Invariant: spaces + stars = i + (n - i) = n (${n})`);
      },
      notes: {
        question: 'Print a right-aligned inverted triangle of height n.',
        steps: [
          'Spaces increase each row: 0, 1, 2, ..., n-1 → spaces = i.',
          'Stars decrease each row: n, n-1, ..., 1 → stars = n - i.'
        ],
        mistake: 'Forgetting to align the sum: spaces + stars must always equal n.',
        followup: 'Stack below Right-Aligned Triangle to build a Left Half Diamond (Left Arrow).'
      }
    },

    /* 12. Spaced Star Pyramid */
    {
      id: 'spaced-pyramid',
      title: 'Spaced Star Pyramid',
      difficulty: 'basic',
      category: 'stars',
      supportsSymbol: true,
      companies: ['TCS', 'Infosys', 'Capgemini'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Prints a centered-looking pyramid using only (i + 1) iterations by printing "* " with a trailing space.',
      formula: 'Spaces: n - i - 1 | Loop j = 0..i printing "* "',
      code: {
        python: `for i in range(n):
    for s in range(n - i - 1):
        print(" ", end="")
    for j in range(i + 1):
        print("* ", end="")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) System.out.print(" ");
    for (int j = 0; j <= i; j++) System.out.print("* ");
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) cout << " ";
    for (int j = 0; j <= i; j++) cout << "* ";
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    for (int s = 0; s < n - i - 1; s++) printf(" ");
    for (int j = 0; j <= i; j++) printf("* ");
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  console.log(" ".repeat(n - i - 1) + "* ".repeat(i + 1).trimEnd());
}`
      },
      lineMap: {
        python: { outer: 1, space: 3, inner: 4, print: 5, newline: 6 },
        java: { outer: 1, space: 2, inner: 3, print: 3, newline: 4 },
        cpp: { outer: 1, space: 2, inner: 3, print: 3, newline: 4 },
        c: { outer: 1, space: 2, inner: 3, print: 3, newline: 4 },
        js: { outer: 1, print: 2, newline: 2 }
      },
      trace(n, sym) {
        const cols = 2 * n - 1;
        const b = tb(n, cols);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const sp = n - i - 1;
          const vals = [];
          b.meta('outer', i, 0, { n, i, spaces: sp, stars: i + 1 }, `Row ${i}: ${sp} space(s) + ${i + 1} spaced star(s)`);
          for (let s = 0; s < sp; s++) {
            b.cell('space', i, s, '·', 'space', { n, i, s }, `(${i}, ${s}): leading space`, `spaces = n - i - 1`);
          }
          for (let j = 0; j <= i; j++) {
            const col = sp + j * 2;
            b.cell('print', i, col, sym, 'star', { n, i, j }, `(${i}, ${col}): spaced star ${j + 1}/${i + 1}`, `Prints "${sym} " inside j <= i`);
            vals.push(sym);
            if (j < i) {
              b.cell('space', i, col + 1, '·', 'space', { n, i, j }, `separator space`, 'Space between adjacent stars');
            }
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: sp, chars: i + 1, preview: ' '.repeat(sp) + vals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Classic fresher shortcut: same centering as 2i+1 pyramid, but airy "* " spacing!`, stdout);
      },
      notes: {
        question: 'Print an equilateral triangle of stars separated by single spaces (* / * * / * * *).',
        steps: [
          'Leading spaces: n - i - 1.',
          'Print "* " exactly (i + 1) times — the single trailing space automatically centers the next row!'
        ],
        mistake: 'Confusing Spaced Pyramid (i+1 stars with gaps) with Solid Pyramid (2*i+1 adjacent stars).',
        followup: 'Check whether the interviewer wants trailing spaces stripped at the end of each line.'
      }
    },

    /* 13. Plus (+) Pattern */
    {
      id: 'plus-pattern',
      title: 'Plus (+) Pattern',
      difficulty: 'basic',
      category: 'hollow',
      supportsSymbol: true,
      companies: ['TCS', 'Wipro', 'Cognizant'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Draws a crisp centered plus sign using the middle row and middle column on an odd grid.',
      formula: 'mid = size // 2 | Print * when i == mid || j == mid',
      miniN: 5,
      code: {
        python: `size = n if n % 2 == 1 else n + 1
mid = size // 2
for i in range(size):
    for j in range(size):
        if i == mid or j == mid:
            print("*", end="")
        else:
            print(" ", end="")
    print()`,
        java: `int size = (n % 2 == 1) ? n : n + 1;
int mid = size / 2;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++) {
        System.out.print((i == mid || j == mid) ? "*" : " ");
    }
    System.out.println();
}`,
        cpp: `int size = (n % 2 == 1) ? n : n + 1;
int mid = size / 2;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++)
        cout << ((i == mid || j == mid) ? "*" : " ");
    cout << endl;
}`,
        c: `int size = (n % 2 == 1) ? n : n + 1;
int mid = size / 2;
for (int i = 0; i < size; i++) {
    for (int j = 0; j < size; j++)
        printf((i == mid || j == mid) ? "*" : " ");
    printf("\\n");
}`,
        js: `const size = n % 2 === 1 ? n : n + 1;
const mid = Math.floor(size / 2);
for (let i = 0; i < size; i++) {
  let row = "";
  for (let j = 0; j < size; j++) {
    row += (i === mid || j === mid) ? "*" : " ";
  }
  console.log(row);
}`
      },
      lineMap: {
        python: { outer: 3, inner: 4, cond: 5, print: 6, skip: 8, newline: 9 },
        java: { outer: 3, inner: 4, cond: 5, print: 5, skip: 5, newline: 7 },
        cpp: { outer: 3, inner: 4, cond: 5, print: 5, skip: 5, newline: 6 },
        c: { outer: 3, inner: 4, cond: 5, print: 5, skip: 5, newline: 6 },
        js: { outer: 3, inner: 5, cond: 6, print: 6, skip: 6, newline: 8 }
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
            const ok = i === mid || j === mid;
            const why = (i === mid && j === mid) ? 'center intersection' : i === mid ? 'center horizontal bar (i==mid)' : j === mid ? 'center vertical bar (j==mid)' : 'blank quadrant';
            if (ok) {
              b.cell('print', i, j, sym, 'star', { i, j, mid }, `(${i}, ${j}): ${why}`, why);
              line += sym;
              cnt++;
            } else {
              b.cell('skip', i, j, ' ', 'skip', { i, j, mid }, `(${i}, ${j}): blank`, why);
              line += ' ';
            }
          }
          b.newline(i, { size, i });
          rows.push({ i, spaces: 0, chars: cnt, preview: line.replace(/\s+$/, '') });
        }
        const note = n % 2 === 0 ? `Auto-adjusted even n=${n} → odd grid ${size} × ${size} for centered plus` : `Odd grid ${size} × ${size}, center at (${mid}, ${mid})`;
        return b.finish(rows, note);
      },
      notes: {
        question: 'Print a centered plus (+) star pattern of odd size n.',
        steps: [
          'Ensure grid size is odd so mid = size // 2 has an exact center row and column.',
          'Print * whenever i == mid OR j == mid, otherwise print space.'
        ],
        mistake: 'Using even n without adjusting — there is no symmetric single center cell on an even grid.',
        followup: 'Extend this with 4 corner arms to get the classic Swastika pattern!'
      }
    },

    /* 14. Continuous Alphabet Triangle */
    {
      id: 'continuous-alpha-triangle',
      title: 'Continuous Alphabet Triangle',
      difficulty: 'basic',
      category: 'alphabets',
      supportsSymbol: false,
      companies: ['TCS', 'Infosys', 'Wipro', 'Accenture'],
      time: 'O(n²)',
      space: 'O(1)',
      description: "The alphabet twin of Floyd's Triangle: prints A / B C / D E F / G H I J without resetting per row.",
      formula: "code = 65 outside loops | print chr(code) then code++ (wraps % 26)",
      code: {
        python: `ch = 0
for i in range(n):
    for j in range(i + 1):
        print(chr(65 + ch % 26), end=" ")
        ch += 1
    print()`,
        java: `int ch = 0;
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        System.out.print((char)('A' + (ch % 26)) + " ");
        ch++;
    }
    System.out.println();
}`,
        cpp: `int ch = 0;
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        cout << char('A' + (ch % 26)) << " ";
        ch++;
    }
    cout << endl;
}`,
        c: `int ch = 0;
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        printf("%c ", 'A' + (ch % 26));
        ch++;
    }
    printf("\\n");
}`,
        js: `let ch = 0;
for (let i = 0; i < n; i++) {
  let row = [];
  for (let j = 0; j <= i; j++) {
    row.push(String.fromCharCode(65 + (ch++ % 26)));
  }
  console.log(row.join(" "));
}`
      },
      lineMap: {
        python: { outer: 2, inner: 3, print: 4, newline: 6 },
        java: { outer: 2, inner: 3, print: 4, newline: 7 },
        cpp: { outer: 2, inner: 3, print: 4, newline: 7 },
        c: { outer: 2, inner: 3, print: 4, newline: 7 },
        js: { outer: 2, inner: 4, print: 5, newline: 7 }
      },
      trace(n) {
        const b = tb(n, n);
        const rows = [];
        let chIdx = 0;
        for (let i = 0; i < n; i++) {
          const vals = [];
          b.meta('outer', i, 0, { n, i, chIdx }, `Row ${i}: continues at '${String.fromCharCode(65 + (chIdx % 26))}'`);
          for (let j = 0; j <= i; j++) {
            const letter = String.fromCharCode(65 + (chIdx % 26));
            b.cell('print', i, j, letter, 'alpha', { n, i, j, ascii: 65 + (chIdx % 26), letter },
              `(${i}, ${j}): offset ${chIdx} → '${letter}'`, `Persistent counter wraps modulo 26`);
            vals.push(letter);
            chIdx++;
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: i + 1, preview: vals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Wraps safely after 'Z' using % 26 (handles n = 7, 8, 9 cleanly!)`, stdout);
      },
      notes: {
        question: 'Print a continuous alphabet triangle: A / B C / D E F / G H I J.',
        steps: [
          'Maintain a counter ch = 0 outside both loops (just like Floyd\'s Triangle).',
          'Use (ch % 26) so large n values wrap back to A instead of printing ASCII punctuation like [ or \\!'
        ],
        mistake: 'Forgetting % 26 — for n = 8 (36 letters), ASCII crosses 90 (\'Z\') into symbols!',
        followup: 'Compare with Reverse-Start Alphabet Triangle (Striver Sheet #18).'
      }
    },

    /* 15. Reverse Floyd's Triangle */
    {
      id: 'reverse-floyds-triangle',
      title: "Reverse Floyd's Triangle",
      difficulty: 'basic',
      category: 'numbers',
      supportsSymbol: false,
      companies: ['TCS', 'Infosys', 'Tech Mahindra'],
      time: 'O(n²)',
      space: 'O(1)',
      description: "Starts from the triangular number n(n+1)/2 at the top-left and counts down to 1.",
      formula: 'num = n * (n + 1) // 2 | Decrement num-- each cell',
      code: {
        python: `num = n * (n + 1) // 2
for i in range(n):
    for j in range(i + 1):
        print(num, end=" ")
        num -= 1
    print()`,
        java: `int num = n * (n + 1) / 2;
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        System.out.print(num + " ");
        num--;
    }
    System.out.println();
}`,
        cpp: `int num = n * (n + 1) / 2;
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        cout << num-- << " ";
    }
    cout << endl;
}`,
        c: `int num = n * (n + 1) / 2;
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        printf("%d ", num--);
    }
    printf("\\n");
}`,
        js: `let num = (n * (n + 1)) / 2;
for (let i = 0; i < n; i++) {
  let row = [];
  for (let j = 0; j <= i; j++) {
    row.push(num--);
  }
  console.log(row.join(" "));
}`
      },
      lineMap: {
        python: { outer: 2, inner: 3, print: 4, newline: 6 },
        java: { outer: 2, inner: 3, print: 4, newline: 7 },
        cpp: { outer: 2, inner: 3, print: 4, newline: 6 },
        c: { outer: 2, inner: 3, print: 4, newline: 6 },
        js: { outer: 2, inner: 4, print: 5, newline: 7 }
      },
      trace(n) {
        const b = tb(n, n);
        const rows = [];
        let num = (n * (n + 1)) / 2;
        const start = num;
        for (let i = 0; i < n; i++) {
          const vals = [];
          b.meta('outer', i, 0, { n, i, num }, `Row ${i}: resumes counting down from ${num}`);
          for (let j = 0; j <= i; j++) {
            const cur = num;
            b.cell('print', i, j, String(cur), 'num', { n, i, j, num: cur },
              `(${i}, ${j}): print ${cur}, then num-- → ${cur - 1}`,
              `Starts at n(n+1)/2 = ${start}`);
            vals.push(cur);
            num--;
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: i + 1, preview: vals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Exact triangular start value: n(n+1)/2 = ${start} down to 1`, stdout);
      },
      notes: {
        question: "Print Floyd's Triangle in reverse order starting from n(n+1)/2 down to 1.",
        steps: [
          'Total elements in an n-row triangle = n × (n + 1) / 2.',
          'Initialize num to that exact value and decrement num-- inside the inner loop.'
        ],
        mistake: 'Starting from n² instead of n(n+1)/2 (leaves you ending at a positive number instead of 1!).',
        followup: 'Print an inverted triangle starting at n(n+1)/2 so the bottom row contains just 1.'
      }
    },

    /* 16. Reverse-Start Alphabet Triangle (Striver A2Z #18) */
    {
      id: 'reverse-start-alpha',
      title: 'Reverse-Start Alphabet',
      difficulty: 'basic',
      category: 'alphabets',
      supportsSymbol: false,
      companies: ['TCS', 'Infosys', 'Cognizant', 'Striver A2Z'],
      time: 'O(n²)',
      space: 'O(1)',
      description: 'Striver A2Z Sheet #18: counts backwards from the nth letter so every row climbs up to that final letter (E / D E / C D E).',
      formula: "start = n - 1 - i | print chr('A' + start + j) for j = 0..i",
      code: {
        python: `for i in range(n):
    start = n - 1 - i
    for j in range(i + 1):
        print(chr(65 + start + j), end=" ")
    print()`,
        java: `for (int i = 0; i < n; i++) {
    int start = n - 1 - i;
    for (int j = 0; j <= i; j++) {
        System.out.print((char)('A' + start + j) + " ");
    }
    System.out.println();
}`,
        cpp: `for (int i = 0; i < n; i++) {
    int start = n - 1 - i;
    for (int j = 0; j <= i; j++) {
        cout << char('A' + start + j) << " ";
    }
    cout << endl;
}`,
        c: `for (int i = 0; i < n; i++) {
    int start = n - 1 - i;
    for (int j = 0; j <= i; j++) {
        printf("%c ", 'A' + start + j);
    }
    printf("\\n");
}`,
        js: `for (let i = 0; i < n; i++) {
  const start = n - 1 - i;
  let row = [];
  for (let j = 0; j <= i; j++) {
    row.push(String.fromCharCode(65 + start + j));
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
        const b = tb(n, n);
        const rows = [];
        for (let i = 0; i < n; i++) {
          const start = n - 1 - i;
          const vals = [];
          b.meta('outer', i, 0, { n, i, start }, `Row ${i}: starts at '${String.fromCharCode(65 + start)}'`);
          for (let j = 0; j <= i; j++) {
            const ch = String.fromCharCode(65 + start + j);
            b.cell('print', i, j, ch, 'alpha', { n, i, j, start, ch },
              `(${i}, ${j}): 'A' + ${start} + ${j} = '${ch}'`,
              `Row starts at n-1-i = ${start} and climbs to '${String.fromCharCode(64 + n)}'`);
            vals.push(ch);
          }
          b.newline(i, { n, i });
          rows.push({ i, spaces: 0, chars: i + 1, preview: vals.join(' ') });
        }
        const stdout = rows.map(r => r.preview).join('\n');
        return b.finish(rows, `Every row ends on the same letter '${String.fromCharCode(64 + n)}' (Striver A2Z #18)`, stdout);
      },
      notes: {
        question: 'For n = 5, print: E / D E / C D E / B C D E / A B C D E (Striver A2Z #18).',
        steps: [
          'The starting letter index steps down by 1 each row: start = n - 1 - i.',
          'Then loop j from 0 to i, printing \'A\' + start + j.'
        ],
        mistake: 'Decrementing inside the inner loop (prints E D C instead of C D E!).',
        followup: 'Reverse the inner loop to print E / E D / E D C / E D C B / E D C B A.'
      }
    }
  ];

  PL.registerPatterns(BASIC_PATTERNS);
})(window);
