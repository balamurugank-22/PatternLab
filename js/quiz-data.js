/* ==========================================================
   PatternLab — Placement Interview Quiz Bank (14 Questions)
   ========================================================== */
(function (global) {
  'use strict';

  global.PATTERN_LAB_QUIZ = [
    {
      tag: 'Formula',
      diff: 'basic',
      question: 'For a 0-indexed Centered Pyramid of height n, how many leading spaces and stars are printed on row i?',
      prompt: 'Example for n = 4:\n   *\n  ***\n *****\n*******',
      options: [
        'spaces = n - i - 1, stars = 2 * i + 1',
        'spaces = n - i, stars = 2 * i',
        'spaces = i, stars = 2 * (n - i) - 1',
        'spaces = n - i - 1, stars = i + 1'
      ],
      answer: 0,
      explain: 'Row 0 needs n-1 spaces and 1 star (2*0+1 = 1). Row 3 needs 0 spaces and 7 stars (2*3+1 = 7).'
    },
    {
      tag: 'Bug Hunt',
      diff: 'basic',
      question: "A candidate wants to print Floyd's Triangle but gets the wrong output below. What is the bug?",
      prompt: `for i in range(4):\n    num = 1\n    for j in range(i + 1):\n        print(num, end=" ")\n        num += 1\n    print()\n\nActual Output:\n1\n1 2\n1 2 3\n1 2 3 4`,
      options: [
        'num = 1 must be declared BEFORE the outer loop',
        'range(i + 1) should be range(i)',
        'num += 1 should be num += 2',
        'print() should be inside the inner loop'
      ],
      answer: 0,
      explain: "Initializing num = 1 inside the outer loop resets it every row. Declaring num = 1 before the outer loop makes it continue: 1 / 2 3 / 4 5 6 / 7 8 9 10."
    },
    {
      tag: 'Output',
      diff: 'basic',
      question: 'What does row 3 (0-indexed: i = 3) print in the Binary 0-1 Triangle?',
      prompt: `for i in range(n):\n    for j in range(i + 1):\n        print(1 if (i + j) % 2 == 0 else 0, end=" ")`,
      options: [
        '0 1 0 1',
        '1 0 1 0',
        '1 1 0 0',
        '0 0 1 1'
      ],
      answer: 0,
      explain: 'At i = 3 and j = 0,1,2,3: sums are 3 (odd→0), 4 (even→1), 5 (odd→0), 6 (even→1) → "0 1 0 1".'
    },
    {
      tag: 'Condition',
      diff: 'basic',
      question: 'Which condition prints a Hollow Square border on a 0-indexed n × n grid?',
      prompt: '* * * *\n*     *\n*     *\n* * * *',
      options: [
        'i == 0 || i == n - 1 || j == 0 || j == n - 1',
        'i == 0 && i == n - 1 && j == 0 && j == n - 1',
        'i == j || i + j == n - 1',
        'i == 0 || j == n'
      ],
      answer: 0,
      explain: 'A cell lies on the border if it is on ANY of the 4 outer edges, so combine the 4 checks with logical OR (||).'
    },
    {
      tag: 'Formula',
      diff: 'intermediate',
      question: 'In a Butterfly pattern of wing size n (rows 0..n-1 in top half), how many spaces separate the left and right wings on row i?',
      prompt: 'For n = 4, row i = 1:\n**    **',
      options: [
        '2 * (n - 1 - i)',
        'n - 1 - i',
        '2 * i',
        '2 * (n - i)'
      ],
      answer: 0,
      explain: 'Total width is 2n. Both wings take (i+1) + (i+1) = 2i + 2. Remaining gap = 2n - (2i + 2) = 2*(n - 1 - i).'
    },
    {
      tag: 'Geometry',
      diff: 'intermediate',
      question: 'On a (2n-1) × (2n-1) grid with mid = n - 1, what shape does |i - mid| + |j - mid| == mid draw?',
      prompt: 'Manhattan distance equality check in a nested loop',
      options: [
        'Hollow Diamond',
        'Hollow Square',
        'X-Pattern (Diagonals)',
        'Hourglass'
      ],
      answer: 0,
      explain: 'Points at equal Manhattan distance from center form a diamond border! Change == to <= for solid diamond, or >= for Diamond-in-Box.'
    },
    {
      tag: 'Condition',
      diff: 'intermediate',
      question: 'In the X-Pattern on a 0-indexed n × n grid, which formula identifies the anti-diagonal (top-right to bottom-left)?',
      prompt: 'n = 5: cells (0,4), (1,3), (2,2), (3,1), (4,0)',
      options: [
        'i + j == n - 1',
        'i == j',
        'i + j == n',
        'i - j == n - 1'
      ],
      answer: 0,
      explain: 'Every cell on the anti-diagonal satisfies row + col = n - 1 (0+4=4, 1+3=4, 2+2=4, ...).'
    },
    {
      tag: 'Bug Hunt',
      diff: 'intermediate',
      question: 'Someone builds a Diamond by printing a pyramid of n rows followed by an inverted pyramid of n rows. What goes wrong?',
      prompt: 'Expected for n = 3: 5 rows total\nActual: 6 rows total',
      options: [
        'The widest middle row is printed twice',
        'The top tip star is missing',
        'Leading spaces shift right by 1',
        'The bottom pyramid prints upside-down'
      ],
      answer: 0,
      explain: 'The lower half should only run n - 1 rows (starting at i = n - 2 down to 0) so the widest middle row appears once.'
    },
    {
      tag: 'Formula',
      diff: 'hard',
      question: "In Pascal's Triangle, how do you compute the next coefficient in row i from the current val in O(1) time without factorials?",
      prompt: 'Row 4: 1, 4, 6, 4, 1',
      options: [
        'val = val * (i - j) / (j + 1)',
        'val = val * (j + 1) / (i - j)',
        'val = val * (i + j) / 2',
        'val = val * (i - j + 1) / j'
      ],
      answer: 0,
      explain: 'Since C(i, j+1) = C(i, j) * (i - j) / (j + 1), always multiply BEFORE dividing to avoid integer truncation to 0!'
    },
    {
      tag: 'Matrix',
      diff: 'hard',
      question: 'In the Concentric Number Square (outer = n, center = 1, size = 2n-1), what is the value at cell (i, j)?',
      prompt: 'n = 3:\n3 3 3 3 3\n3 2 2 2 3\n3 2 1 2 3\n3 2 2 2 3\n3 3 3 3 3',
      options: [
        'n - min(i, j, size - 1 - i, size - 1 - j)',
        'max(i, j) - n',
        'min(i, j) + 1',
        'abs(i - j) + 1'
      ],
      answer: 0,
      explain: 'The minimum distance to the 4 edges gives the layer depth from the outside (0 on border, n-1 at center). Subtracting from n gives the ring value.'
    },
    {
      tag: 'Output',
      diff: 'hard',
      question: 'In a 4 × 4 clockwise Spiral Matrix filled 1..16, which number lands at row 1, col 1 (0-indexed)?',
      prompt: ' 1  2  3  4\n12  ?  ?  5\n11  ?  ?  6\n10  9  8  7',
      options: [
        '13',
        '14',
        '12',
        '15'
      ],
      answer: 0,
      explain: 'The outer ring holds 12 numbers (1..12). After left++ shrinks the left wall, the second spiral ring begins at (1, 1) with 13!'
    },
    {
      tag: 'Output',
      diff: 'hard',
      question: 'What is printed on row i = 2 of the Alphabet Diamond (A..C..A) for n = 4?',
      prompt: 'Row 0:    A\nRow 1:   ABA\nRow 2:  ?????',
      options: [
        'ABCBA',
        'ABBBA',
        'ABCCBA',
        'EDCDE'
      ],
      answer: 0,
      explain: 'Row k = 2 uses offset = k - |j - k|, rising 0→1→2→1→0 which maps to A, B, C, B, A → "ABCBA".'
    },
    {
      tag: 'Complexity',
      diff: 'intermediate',
      question: 'What is the time complexity of printing a Right-Angled Triangle of height n?',
      prompt: 'Total printed stars = 1 + 2 + 3 + ... + n = n(n+1)/2',
      options: [
        'O(n²)',
        'O(n)',
        'O(n log n)',
        'O(2ⁿ)'
      ],
      answer: 0,
      explain: 'n(n + 1) / 2 expands to (n² + n) / 2. Dropping constants and lower-order terms gives O(n²).'
    },
    {
      tag: 'Condition',
      diff: 'hard',
      question: 'In a 3-row 0-indexed Zig-Zag Wave (period 4), why is (i == 1 && j % 2 == 1) paired with (i + j) % 4 == 0?',
      prompt: '*   *   *\n * * * *\n  *   *',
      options: [
        'To catch the rising-slope middle cells like (1,1) and (1,5)',
        'To print the bottom peaks at row 2',
        'To double the wave width',
        'To skip row 0 entirely'
      ],
      answer: 0,
      explain: '(i + j) % 4 == 0 covers row 0 peaks (0,4,8), falling middle cells (1,3,7), and row 2 valleys (2,6,10). The second rule adds the rising middle cells (1,1), (1,5)...'
    },
    {
      tag: 'Formula',
      diff: 'hard',
      question: 'In Striver A2Z #12 (Number Crown) for n = 4, what does row i = 2 (0-indexed) print?',
      prompt: 'Row 0: 1      1\nRow 1: 12    21\nRow 2: ????????',
      options: [
        '123  321',
        '123 321',
        '123   321',
        '123321'
      ],
      answer: 0,
      explain: 'Left is 123, gap is 2*(n - 1 - i) = 2*(4 - 1 - 2) = 2 spaces, right is 321 → "123  321".'
    },
    {
      tag: 'Matrix',
      diff: 'hard',
      question: 'In a 4 × 4 Snake Number Matrix (0-indexed rows, O(1) space), what is the formula for row i when i is ODD?',
      prompt: 'Row 0:  1  2  3  4\nRow 1:  8  7  6  5\nRow 2:  9 10 11 12',
      options: [
        '(i + 1) * n - j',
        'i * n + j + 1',
        'i * n - j',
        '(i + 1) * n + j'
      ],
      answer: 0,
      explain: 'At i = 1, n = 4: (1+1)*4 - j gives 8, 7, 6, 5 for j = 0, 1, 2, 3!'
    },
    {
      tag: 'Output',
      diff: 'hard',
      question: 'In the Zoho String X-Pattern for "PROGRAM" (printing word[j] on both diagonals), what prints on row i = 1?',
      prompt: 'Row 0: P     M\nRow 1:  ?????',
      options: [
        ' R   A ',
        ' O   O ',
        ' R   R ',
        ' G   G '
      ],
      answer: 0,
      explain: 'At i = 1, L = 7: diagonals fall at j = 1 (word[1] = R) and j = 5 (word[5] = A) → " R   A ".'
    },
    {
      tag: 'Logic',
      diff: 'intermediate',
      question: 'To print Reverse Floyd\'s Triangle of height n ending at 1, what starting number must you initialize num to?',
      prompt: 'Example for n = 4:\n10\n9 8\n7 6 5\n4 3 2 1',
      options: [
        'n * (n + 1) / 2',
        'n * n',
        'n * (n - 1) / 2',
        '2 * n - 1'
      ],
      answer: 0,
      explain: 'An n-row triangle contains 1 + 2 + ... + n = n*(n+1)/2 numbers. Starting there lands exactly on 1 at the bottom-right corner!'
    },
    {
      tag: 'DSA',
      diff: 'easy',
      question: 'Which approach solves "Subarray Sum Equals K" in O(n) time when the array contains NEGATIVE numbers?',
      prompt: 'arr = [1, 2, -1, 2, 1, -2, 3], k = 3',
      options: [
        'Prefix Sum + Hash Map',
        'Sliding Window',
        'Binary Search',
        'Greedy sorting'
      ],
      answer: 0,
      explain: 'Negative numbers break Sliding Window monotonicity. Prefix Sum + Hash Map tracks freq[prefix - k] in O(n) time regardless of signs!'
    },
    {
      tag: 'DSA',
      diff: 'medium',
      question: 'In Floyd\'s Cycle Detection, why must fast move 2 steps and slow move 1 step?',
      prompt: 'slow = slow.next; fast = fast.next.next;',
      options: [
        'Inside a cycle their relative gap shrinks by 1 each step, guaranteeing collision',
        'To sort the linked list simultaneously',
        'To reduce space complexity from O(n) to O(log n)',
        'Because fast skips over the cycle entry'
      ],
      answer: 0,
      explain: 'Moving +2 vs +1 means fast catches up by 1 node per iteration inside the loop, so it can never jump past slow!'
    },
    {
      tag: 'DSA',
      diff: 'medium',
      question: 'For the Activity Selection (maximum non-overlapping meetings) problem, which Greedy sorting key is ALWAYS optimal?',
      prompt: 'Intervals: (1,3), (2,5), (4,6), (3,8), (6,9)',
      options: [
        'Earliest end / finish time ascending',
        'Earliest start time ascending',
        'Shortest duration first',
        'Latest start time descending'
      ],
      answer: 0,
      explain: 'Picking the meeting that finishes earliest leaves the maximum remaining time for all future meetings!'
    },
    {
      tag: 'DSA',
      diff: 'medium',
      question: 'In BFS on an unweighted graph, WHEN should you mark a neighbor node as visited?',
      prompt: 'while q:\n  u = q.popleft()\n  for v in adj[u]: ...',
      options: [
        'Immediately when enqueuing v into the queue',
        'Only after popping v from the queue',
        'After finishing the entire graph',
        'Never, BFS cannot loop'
      ],
      answer: 0,
      explain: 'Marking visited on enqueue prevents the same node from being pushed multiple times by different parents!'
    },
    {
      tag: 'DSA',
      diff: 'hard',
      question: 'Why does Greedy fail on Coin Change with coins = [1, 3, 4] and target = 6?',
      prompt: 'Greedy picks: 4 + 1 + 1 = 3 coins\nDP finds:     3 + 3 = 2 coins',
      options: [
        'Largest coin first does not guarantee global minimum for non-canonical coin sets',
        'Greedy takes O(2ⁿ) time',
        'Coin 3 cannot be reused',
        'DP ignores coin 1'
      ],
      answer: 0,
      explain: 'Dynamic Programming checks ALL subproblems dp[a - c], finding 3 + 3 = 2 coins instead of Greedy\'s suboptimal 4 + 1 + 1 = 3!'
    },
    {
      tag: 'DSA',
      diff: 'medium',
      question: 'What is the time complexity of finding Next Greater Element for every element using a Monotonic Stack?',
      prompt: 'for i in range(n):\n  while st and arr[st[-1]] < arr[i]:\n    res[st.pop()] = arr[i]\n  st.append(i)',
      options: [
        'O(n) amortized (each element pushed & popped at most once)',
        'O(n²)',
        'O(n log n)',
        'O(1)'
      ],
      answer: 0,
      explain: 'Even though there is a while loop inside a for loop, total pop operations across the entire run cannot exceed n, so it runs in O(n)!'
    },
    {
      tag: 'DSA',
      diff: 'easy',
      question: 'When reversing a singly linked list iteratively, what MUST happen BEFORE setting curr.next = prev?',
      prompt: 'prev = None; curr = head\nwhile curr:\n  ???\n  curr.next = prev\n  prev = curr; curr = nxt',
      options: [
        'Save nxt = curr.next so the remaining list is not lost',
        'Set prev = head',
        'Delete the tail node',
        'Sort the list first'
      ],
      answer: 0,
      explain: 'Overwriting curr.next first breaks the link to the rest of the list. Saving nxt = curr.next preserves the reference!'
    },
    {
      tag: 'DSA',
      diff: 'hard',
      question: 'When does Dijkstra\'s Shortest Path algorithm FAIL to guarantee the correct shortest path?',
      prompt: 'Using a Min-Heap selecting minimum tentative distance',
      options: [
        'When the graph contains negative edge weights',
        'When the graph is disconnected',
        'When the graph is undirected',
        'When the graph has cycles of positive weights'
      ],
      answer: 0,
      explain: 'Dijkstra assumes locking a popped node is final because future edges can only add ≥ 0. Negative edges can create a shorter path later (use Bellman-Ford instead!).'
    },
    {
      tag: 'DSA',
      diff: 'medium',
      question: 'In Kahn\'s Topological Sort (BFS), how do you detect that a directed graph contains a cycle?',
      prompt: 'Run BFS processing nodes whose in-degree reaches 0',
      options: [
        'The output ordering contains fewer than V nodes (order.length < V)',
        'A node starts with in-degree 0',
        'The queue becomes empty',
        'Two nodes share the same out-degree'
      ],
      answer: 0,
      explain: 'Nodes inside a cycle never drop to in-degree 0, so they are never enqueued and order.length ends up strictly less than V!'
    },
    {
      tag: 'DSA',
      diff: 'easy',
      question: 'What does the bitwise expression n & (n - 1) do for any positive integer n?',
      prompt: 'Example: n = 44 (00101100)\nn - 1 = 43 (00101011)\nn & (n - 1) = 40 (00101000)',
      options: [
        'Clears (sets to 0) the rightmost set 1-bit of n',
        'Doubles the value of n',
        'Flips all bits of n',
        'Extracts the highest set 1-bit'
      ],
      answer: 0,
      explain: 'Subtracting 1 flips the lowest 1-bit to 0 and trailing 0s to 1s. ANDing removes that single lowest 1-bit — powering Brian Kernighan\'s bit count and the O(1) Power-of-2 check!'
    }
  ];
})(window);
