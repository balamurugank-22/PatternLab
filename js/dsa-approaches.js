/* ==========================================================
   PatternLab — DSA Problem-Solving Approaches (14 Paradigms)
   Synchronized step-by-step traces + 5-language code + notes
   ========================================================== */
(function (global) {
  'use strict';

  const DSA_APPROACHES = [
    /* 1. Two Pointers */
    {
      id: 'two-pointers',
      title: 'Two Pointers',
      problem: 'Pair Sum in Sorted Array',
      category: 'pointers',
      difficulty: 'easy',
      vizType: 'array-pointers',
      companies: ['Amazon', 'TCS', 'Infosys', 'Microsoft'],
      time: 'O(n)',
      space: 'O(1)',
      signal: 'Sorted array / palindrome / pair or triplet search from both ends.',
      code: {
        python: `l, r = 0, len(arr) - 1
while l < r:
    s = arr[l] + arr[r]
    if s == target:
        return (l, r)
    elif s < target:
        l += 1
    else:
        r -= 1`,
        java: `int l = 0, r = arr.length - 1;
while (l < r) {
    int s = arr[l] + arr[r];
    if (s == target) return new int[]{l, r};
    else if (s < target) l++;
    else r--;
}`,
        cpp: `int l = 0, r = n - 1;
while (l < r) {
    int s = arr[l] + arr[r];
    if (s == target) return {l, r};
    else if (s < target) l++;
    else r--;
}`,
        c: `int l = 0, r = n - 1;
while (l < r) {
    int s = arr[l] + arr[r];
    if (s == target) break;
    else if (s < target) l++;
    else r--;
}`,
        js: `let l = 0, r = arr.length - 1;
while (l < r) {
  const s = arr[l] + arr[r];
  if (s === target) return [l, r];
  else if (s < target) l++;
  else r--;
}`
      },
      lineMap: {
        python: { init: 1, loop: 2, check: 3, found: 5, moveL: 7, moveR: 9 },
        java: { init: 1, loop: 2, check: 3, found: 4, moveL: 5, moveR: 6 },
        cpp: { init: 1, loop: 2, check: 3, found: 4, moveL: 5, moveR: 6 },
        c: { init: 1, loop: 2, check: 3, found: 4, moveL: 5, moveR: 6 },
        js: { init: 1, loop: 2, check: 3, found: 4, moveL: 5, moveR: 6 }
      },
      buildTrace() {
        const arr = [1, 2, 4, 6, 8, 11, 14];
        const target = 14;
        const steps = [];
        let l = 0, r = arr.length - 1;
        steps.push({ role: 'init', arr, target, l, r, sum: null, status: 'info', vars: { l, r, target }, explain: `Start pointers at both ends: l=0 (${arr[l]}), r=${r} (${arr[r]}). Target = ${target}.` });
        while (l < r) {
          const s = arr[l] + arr[r];
          if (s === target) {
            steps.push({ role: 'found', arr, target, l, r, sum: s, status: 'found', vars: { l, r, sum: s, target }, explain: `${arr[l]} + ${arr[r]} = ${s} == ${target} → Pair found at indices (${l}, ${r})!` });
            break;
          } else if (s < target) {
            steps.push({ role: 'moveL', arr, target, l, r, sum: s, status: 'low', vars: { l, r, sum: s, target }, explain: `${arr[l]} + ${arr[r]} = ${s} < ${target} (too small) → move l++ to get a larger value.` });
            l++;
          } else {
            steps.push({ role: 'moveR', arr, target, l, r, sum: s, status: 'high', vars: { l, r, sum: s, target }, explain: `${arr[l]} + ${arr[r]} = ${s} > ${target} (too large) → move r-- to get a smaller value.` });
            r--;
          }
        }
        return steps;
      },
      notes: {
        question: 'Given a sorted array and a target, find two indices whose values sum to target in O(n) time and O(1) space.',
        whenToUse: ['Input array/string is sorted', 'Checking palindromes or reversing in-place', 'Reducing O(n²) nested pair loops to O(n)'],
        steps: ['Place l = 0 (smallest) and r = n - 1 (largest).', 'If sum < target, increasing l is the only way to raise the sum.', 'If sum > target, decreasing r is the only way to lower the sum.'],
        mistake: 'Forgetting to sort the array first when the input is unsorted (or losing original indices if sorting!).',
        classicProblems: ['Two Sum II', 'Valid Palindrome', 'Container With Most Water', '3Sum', 'Trapping Rain Water']
      }
    },

    /* 2. Sliding Window */
    {
      id: 'sliding-window',
      title: 'Sliding Window',
      problem: 'Max Sum Subarray of Size k',
      category: 'pointers',
      difficulty: 'easy',
      vizType: 'sliding-window',
      companies: ['Amazon', 'Flipkart', 'Infosys', 'Zoho'],
      time: 'O(n)',
      space: 'O(1)',
      signal: 'Contiguous subarray / substring problems (max sum, longest unique, fixed k).',
      code: {
        python: `win = sum(arr[:k])
best = win
for r in range(k, len(arr)):
    win += arr[r] - arr[r - k]
    best = max(best, win)
return best`,
        java: `int win = 0;
for (int i = 0; i < k; i++) win += arr[i];
int best = win;
for (int r = k; r < arr.length; r++) {
    win += arr[r] - arr[r - k];
    best = Math.max(best, win);
}
return best;`,
        cpp: `int win = 0;
for (int i = 0; i < k; i++) win += arr[i];
int best = win;
for (int r = k; r < n; r++) {
    win += arr[r] - arr[r - k];
    best = max(best, win);
}
return best;`,
        c: `int win = 0;
for (int i = 0; i < k; i++) win += arr[i];
int best = win;
for (int r = k; r < n; r++) {
    win += arr[r] - arr[r - k];
    if (win > best) best = win;
}
return best;`,
        js: `let win = 0;
for (let i = 0; i < k; i++) win += arr[i];
let best = win;
for (let r = k; r < arr.length; r++) {
  win += arr[r] - arr[r - k];
  best = Math.max(best, win);
}
return best;`
      },
      lineMap: {
        python: { init: 1, loop: 3, slide: 4, best: 5, done: 6 },
        java: { init: 2, loop: 4, slide: 5, best: 6, done: 8 },
        cpp: { init: 2, loop: 4, slide: 5, best: 6, done: 8 },
        c: { init: 2, loop: 4, slide: 5, best: 6, done: 8 },
        js: { init: 2, loop: 4, slide: 5, best: 6, done: 8 }
      },
      buildTrace() {
        const arr = [2, 1, 5, 1, 3, 2, 6, 1];
        const k = 3;
        const steps = [];
        let win = arr[0] + arr[1] + arr[2];
        let best = win, bestL = 0;
        steps.push({ role: 'init', arr, k, l: 0, r: k - 1, win, best, bestL, removed: null, added: null, vars: { k, l: 0, r: 2, win, best }, explain: `Initial window [0..2] = ${arr[0]}+${arr[1]}+${arr[2]} = ${win}.` });
        for (let r = k; r < arr.length; r++) {
          const outIdx = r - k;
          const prevWin = win;
          win = win + arr[r] - arr[outIdx];
          const isNewBest = win > best;
          if (isNewBest) { best = win; bestL = r - k + 1; }
          steps.push({
            role: isNewBest ? 'best' : 'slide',
            arr, k, l: r - k + 1, r, win, best, bestL, removed: outIdx, added: r,
            vars: { l: r - k + 1, r, win, best, delta: `+${arr[r]} -${arr[outIdx]}` },
            explain: `Slide → [${r - k + 1}..${r}]: ${prevWin} + ${arr[r]} - ${arr[outIdx]} = ${win}${isNewBest ? ' ★ New MAX!' : ''}`
          });
        }
        steps.push({ role: 'done', arr, k, l: bestL, r: bestL + k - 1, win: best, best, bestL, removed: null, added: null, vars: { best, bestWindow: `[${bestL}..${bestL + k - 1}]` }, explain: `Done in O(n)! Maximum sum subarray of size ${k} is [${bestL}..${bestL + k - 1}] with sum = ${best}.` });
        return steps;
      },
      notes: {
        question: 'Find the maximum sum of any contiguous subarray of fixed size k.',
        whenToUse: ['Problem says "contiguous subarray" or "substring"', 'Window shifts smoothly adding 1 element and removing 1 element', 'Recomputing each window from scratch would take O(n·k)'],
        steps: ['Compute sum of the first k elements.', 'For each new right element r, add arr[r] and subtract arr[r - k].', 'Track best = max(best, win).'],
        mistake: 'Re-summing the whole window inside the loop (degrades O(n) back to O(n·k)!).',
        classicProblems: ['Longest Substring Without Repeating Chars', 'Minimum Window Substring', 'Max Consecutive Ones III', 'Subarray Product < K']
      }
    },

    /* 3. Binary Search */
    {
      id: 'binary-search',
      title: 'Binary Search',
      problem: 'Search Target in Sorted Array',
      category: 'pointers',
      difficulty: 'easy',
      vizType: 'binary-search',
      companies: ['Google', 'Amazon', 'TCS', 'Infosys'],
      time: 'O(log n)',
      space: 'O(1)',
      signal: 'Sorted data or monotonic answer space ("min possible max", "first true").',
      code: {
        python: `lo, hi = 0, len(arr) - 1
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        lo = mid + 1
    else:
        hi = mid - 1`,
        java: `int lo = 0, hi = arr.length - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}`,
        cpp: `int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}`,
        c: `int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}`,
        js: `let lo = 0, hi = arr.length - 1;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (arr[mid] === target) return mid;
  else if (arr[mid] < target) lo = mid + 1;
  else hi = mid - 1;
}`
      },
      lineMap: {
        python: { init: 1, loop: 2, check: 3, found: 5, goRight: 7, goLeft: 9 },
        java: { init: 1, loop: 2, check: 3, found: 4, goRight: 5, goLeft: 6 },
        cpp: { init: 1, loop: 2, check: 3, found: 4, goRight: 5, goLeft: 6 },
        c: { init: 1, loop: 2, check: 3, found: 4, goRight: 5, goLeft: 6 },
        js: { init: 1, loop: 2, check: 3, found: 4, goRight: 5, goLeft: 6 }
      },
      buildTrace() {
        const arr = [3, 8, 12, 17, 23, 29, 34, 41, 56, 63];
        const target = 41;
        const steps = [];
        let lo = 0, hi = arr.length - 1;
        steps.push({ role: 'init', arr, target, lo, hi, mid: null, found: false, vars: { lo, hi, target }, explain: `Search for ${target} across [${lo}..${hi}]. Each step cuts the range in HALF!` });
        while (lo <= hi) {
          const mid = lo + Math.floor((hi - lo) / 2);
          if (arr[mid] === target) {
            steps.push({ role: 'found', arr, target, lo, hi, mid, found: true, vars: { lo, mid, hi, val: arr[mid] }, explain: `arr[${mid}] = ${arr[mid]} == ${target} → FOUND in just O(log n)!` });
            break;
          } else if (arr[mid] < target) {
            steps.push({ role: 'goRight', arr, target, lo, hi, mid, found: false, vars: { lo, mid, hi, val: arr[mid] }, explain: `arr[${mid}] = ${arr[mid]} < ${target} → discard left half [${lo}..${mid}], set lo = ${mid + 1}.` });
            lo = mid + 1;
          } else {
            steps.push({ role: 'goLeft', arr, target, lo, hi, mid, found: false, vars: { lo, mid, hi, val: arr[mid] }, explain: `arr[${mid}] = ${arr[mid]} > ${target} → discard right half [${mid}..${hi}], set hi = ${mid - 1}.` });
            hi = mid - 1;
          }
        }
        return steps;
      },
      notes: {
        question: 'Locate target in a sorted array of n elements in O(log n) time.',
        whenToUse: ['Sorted array lookup', 'Rotated sorted array search', 'Binary Search on Answer (e.g., Koko Eating Bananas, Book Allocation)'],
        steps: ['Compute mid = lo + (hi - lo) / 2 (overflow-safe!).', 'Eliminate the half that cannot contain target.', 'Loop while lo <= hi (closed interval).'],
        mistake: 'Using (lo + hi) / 2 in Java/C++ which can overflow 32-bit int for huge arrays, or infinite loop by setting lo = mid.',
        classicProblems: ['Search in Rotated Sorted Array', 'First & Last Position', 'Koko Eating Bananas', 'Aggressive Cows']
      }
    },

    /* 4. Prefix Sum + Hash Map */
    {
      id: 'prefix-hash',
      title: 'Prefix Sum + Hash Map',
      problem: 'Subarray Sum Equals K',
      category: 'arrays',
      difficulty: 'medium',
      vizType: 'prefix-hash',
      companies: ['Google', 'Amazon', 'Meta', 'Infosys'],
      time: 'O(n)',
      space: 'O(n)',
      signal: 'Count/find subarrays summing to k when NEGATIVE numbers break Sliding Window!',
      code: {
        python: `freq = {0: 1}
prefix = ans = 0
for x in arr:
    prefix += x
    ans += freq.get(prefix - k, 0)
    freq[prefix] = freq.get(prefix, 0) + 1
return ans`,
        java: `Map<Integer, Integer> freq = new HashMap<>();
freq.put(0, 1);
int prefix = 0, ans = 0;
for (int x : arr) {
    prefix += x;
    ans += freq.getOrDefault(prefix - k, 0);
    freq.put(prefix, freq.getOrDefault(prefix, 0) + 1);
}
return ans;`,
        cpp: `unordered_map<int,int> freq{{0, 1}};
int prefix = 0, ans = 0;
for (int x : arr) {
    prefix += x;
    ans += freq[prefix - k];
    freq[prefix]++;
}
return ans;`,
        c: `// Use hash table mapping prefix -> count
// Initialize count[0] = 1
// For each x: prefix += x;
//   ans += get(prefix - k);
//   inc(prefix);`,
        js: `const freq = new Map([[0, 1]]);
let prefix = 0, ans = 0;
for (const x of arr) {
  prefix += x;
  ans += freq.get(prefix - k) || 0;
  freq.set(prefix, (freq.get(prefix) || 0) + 1);
}
return ans;`
      },
      lineMap: {
        python: { init: 1, loop: 3, update: 4, hit: 5, store: 6 },
        java: { init: 2, loop: 4, update: 5, hit: 6, store: 7 },
        cpp: { init: 1, loop: 3, update: 4, hit: 5, store: 6 },
        c: { init: 2, loop: 3, update: 3, hit: 4, store: 5 },
        js: { init: 1, loop: 3, update: 4, hit: 5, store: 6 }
      },
      buildTrace() {
        const arr = [1, 2, -1, 2, 1, -2, 3];
        const k = 3;
        const map = { 0: 1 };
        const prefixes = [];
        let prefix = 0, ans = 0;
        const steps = [{ role: 'init', arr, k, idx: -1, prefix: 0, need: null, hitCount: 0, ans: 0, prefixes: [], map: Object.assign({}, map), vars: { k, prefix: 0, ans: 0 }, explain: `Seed map with {0: 1} so subarrays starting at index 0 are counted.` }];
        for (let i = 0; i < arr.length; i++) {
          prefix += arr[i];
          const need = prefix - k;
          const hit = map[need] || 0;
          ans += hit;
          prefixes.push(prefix);
          map[prefix] = (map[prefix] || 0) + 1;
          steps.push({
            role: hit ? 'hit' : 'store',
            arr, k, idx: i, prefix, need, hitCount: hit, ans,
            prefixes: prefixes.slice(),
            map: Object.assign({}, map),
            vars: { i, x: arr[i], prefix, need, hit, ans },
            explain: hit
              ? `i=${i}: prefix=${prefix}. Need ${prefix}-${k}=${need} → FOUND ${hit}× in map! ans=${ans}.`
              : `i=${i}: prefix=${prefix}. Need ${prefix}-${k}=${need} (not in map). Store freq[${prefix}]=${map[prefix]}.`
          });
        }
        return steps;
      },
      notes: {
        question: 'Count total contiguous subarrays whose sum equals k (array may contain negatives & zeros!).',
        whenToUse: ['Subarray sum equals k with negative numbers', 'Multiple static range-sum queries', 'Subarray sum divisible by k'],
        steps: ['Maintain running prefix sum.', 'A subarray ending at i sums to k iff an earlier prefix equaled (prefix - k).', 'Look up freq[prefix - k] BEFORE storing current prefix.'],
        mistake: 'Forgetting freq[0] = 1 (misses subarrays starting at index 0) or updating freq before checking (breaks when k = 0!).',
        classicProblems: ['Subarray Sum Equals K (LC 560)', 'Contiguous Array (LC 525)', 'Subarray Sums Divisible by K']
      }
    },

    /* 5. Kadane's Algorithm */
    {
      id: 'kadanes',
      title: "Kadane's Algorithm",
      problem: 'Maximum Subarray Sum',
      category: 'dp',
      difficulty: 'easy',
      vizType: 'kadane',
      companies: ['Amazon', 'Microsoft', 'TCS', 'Infosys', 'Zoho'],
      time: 'O(n)',
      space: 'O(1)',
      signal: 'At each element decide: extend the running subarray OR start fresh here?',
      code: {
        python: `curr = best = arr[0]
for i in range(1, len(arr)):
    curr = max(arr[i], curr + arr[i])
    best = max(best, curr)
return best`,
        java: `int curr = arr[0], best = arr[0];
for (int i = 1; i < arr.length; i++) {
    curr = Math.max(arr[i], curr + arr[i]);
    best = Math.max(best, curr);
}
return best;`,
        cpp: `int curr = arr[0], best = arr[0];
for (int i = 1; i < n; i++) {
    curr = max(arr[i], curr + arr[i]);
    best = max(best, curr);
}
return best;`,
        c: `int curr = arr[0], best = arr[0];
for (int i = 1; i < n; i++) {
    curr = (arr[i] > curr + arr[i]) ? arr[i] : curr + arr[i];
    if (curr > best) best = curr;
}
return best;`,
        js: `let curr = arr[0], best = arr[0];
for (let i = 1; i < arr.length; i++) {
  curr = Math.max(arr[i], curr + arr[i]);
  best = Math.max(best, curr);
}
return best;`
      },
      lineMap: {
        python: { init: 1, loop: 2, decide: 3, best: 4, done: 5 },
        java: { init: 1, loop: 2, decide: 3, best: 4, done: 6 },
        cpp: { init: 1, loop: 2, decide: 3, best: 4, done: 6 },
        c: { init: 1, loop: 2, decide: 3, best: 4, done: 6 },
        js: { init: 1, loop: 2, decide: 3, best: 4, done: 6 }
      },
      buildTrace() {
        const arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
        let curr = arr[0], best = arr[0], start = 0, bestL = 0, bestR = 0;
        const steps = [{ role: 'init', arr, idx: 0, start: 0, end: 0, bestL: 0, bestR: 0, curr, best, restarted: false, vars: { i: 0, curr, best }, explain: `Initialize curr = best = arr[0] = ${arr[0]}.` }];
        for (let i = 1; i < arr.length; i++) {
          const restarted = arr[i] > curr + arr[i];
          curr = restarted ? arr[i] : curr + arr[i];
          if (restarted) start = i;
          const isBest = curr > best;
          if (isBest) { best = curr; bestL = start; bestR = i; }
          steps.push({
            role: isBest ? 'best' : 'decide',
            arr, idx: i, start, end: i, bestL, bestR, curr, best, restarted,
            vars: { i, val: arr[i], curr, best, action: restarted ? 'restart' : 'extend' },
            explain: restarted
              ? `i=${i} (${arr[i]}): extending gave negative drag → RESTART subarray here! curr=${curr}.`
              : `i=${i} (${arr[i]}): EXTEND subarray → curr=${curr}${isBest ? ' ★ New BEST=' + best + '!' : ''}`
          });
        }
        steps.push({ role: 'done', arr, idx: arr.length - 1, start: bestL, end: bestR, bestL, bestR, curr: best, best, restarted: false, vars: { best, subarray: `[${bestL}..${bestR}]` }, explain: `Max subarray sum is ${best} at indices [${bestL}..${bestR}] → [4, -1, 2, 1]!` });
        return steps;
      },
      notes: {
        question: 'Find the contiguous subarray with the largest sum (LeetCode 53).',
        whenToUse: ['Max/min contiguous subarray sum or product', 'Whenever a negative running sum hurts future elements'],
        steps: ['At index i, compare starting fresh (arr[i]) vs extending (curr + arr[i]).', 'Update best = max(best, curr).'],
        mistake: 'Initializing best = 0 instead of arr[0] (fails when ALL numbers are negative!).',
        classicProblems: ['Maximum Subarray (LC 53)', 'Maximum Product Subarray', 'Maximum Sum Circular Subarray', 'Best Time to Buy/Sell Stock']
      }
    },

    /* 6. Fast & Slow Pointers */
    {
      id: 'fast-slow',
      title: 'Fast & Slow Pointers',
      problem: "Floyd's Linked List Cycle Detection",
      category: 'pointers',
      difficulty: 'medium',
      vizType: 'linked-cycle',
      companies: ['Amazon', 'Google', 'TCS', 'Wipro', 'Cognizant'],
      time: 'O(n)',
      space: 'O(1)',
      signal: 'Linked list cycle detection, middle node, or happy number in O(1) space.',
      code: {
        python: `slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    if slow == fast:
        return True
return False`,
        java: `ListNode slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
}
return false;`,
        cpp: `ListNode *slow = head, *fast = head;
while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) return true;
}
return false;`,
        c: `struct Node *slow = head, *fast = head;
while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) return 1;
}
return 0;`,
        js: `let slow = head, fast = head;
while (fast && fast.next) {
  slow = slow.next;
  fast = fast.next.next;
  if (slow === fast) return true;
}
return false;`
      },
      lineMap: {
        python: { init: 1, loop: 2, move: 4, check: 5, found: 6 },
        java: { init: 1, loop: 2, move: 4, check: 5, found: 5 },
        cpp: { init: 1, loop: 2, move: 4, check: 5, found: 5 },
        c: { init: 1, loop: 2, move: 4, check: 5, found: 5 },
        js: { init: 1, loop: 2, move: 4, check: 5, found: 5 }
      },
      buildTrace() {
        const nodes = [0, 1, 2, 3, 4, 5];
        const nextOf = [1, 2, 3, 4, 5, 2]; // tail 5 loops back to node 2!
        let slow = 0, fast = 0;
        const steps = [{ role: 'init', nodes, cycleEntry: 2, slow, fast, collided: false, stepNum: 0, vars: { slow: 'N0', fast: 'N0', cycleEntry: 'N2' }, explain: 'Both Tortoise (slow, +1) and Hare (fast, +2) start at head N0. Tail N5 loops back to N2.' }];
        for (let t = 1; t <= 8; t++) {
          slow = nextOf[slow];
          fast = nextOf[nextOf[fast]];
          const collided = slow === fast;
          steps.push({
            role: collided ? 'found' : 'move',
            nodes, cycleEntry: 2, slow, fast, collided, stepNum: t,
            vars: { iter: t, slow: 'N' + slow, fast: 'N' + fast, met: collided },
            explain: collided
              ? `Iter ${t}: slow = fast = N${slow}! CYCLE DETECTED in O(1) extra space!`
              : `Iter ${t}: slow → N${slow} (+1), fast → N${fast} (+2). Gap shrinks by 1 each round inside the loop.`
          });
          if (collided) break;
        }
        return steps;
      },
      notes: {
        question: 'Detect whether a singly linked list contains a cycle using O(1) memory (LeetCode 141).',
        whenToUse: ['Cycle detection without a HashSet', 'Finding the exact middle of a linked list', 'Finding duplicate number in 1..n array'],
        steps: ['Move slow by 1 step and fast by 2 steps.', 'Inside a cycle, fast gains 1 node per iteration so they MUST meet.'],
        mistake: 'Checking while (fast.next != null) without first checking fast != null (NullPointerException!).',
        classicProblems: ['Linked List Cycle (LC 141)', 'Cycle Start II (LC 142)', 'Middle of Linked List', 'Find the Duplicate Number (LC 287)']
      }
    },

    /* 7. Monotonic Stack */
    {
      id: 'monotonic-stack',
      title: 'Monotonic Stack',
      problem: 'Next Greater Element',
      category: 'structures',
      difficulty: 'medium',
      vizType: 'stack-nge',
      companies: ['Amazon', 'Google', 'Flipkart', 'Infosys'],
      time: 'O(n)',
      space: 'O(n)',
      signal: 'Next/previous greater or smaller element, histograms, stock span, temperatures.',
      code: {
        python: `res = [-1] * len(arr)
st = []  # stores indices
for i, val in enumerate(arr):
    while st and arr[st[-1]] < val:
        res[st.pop()] = val
    st.append(i)
return res`,
        java: `int[] res = new int[n];
Arrays.fill(res, -1);
Deque<Integer> st = new ArrayDeque<>();
for (int i = 0; i < n; i++) {
    while (!st.isEmpty() && arr[st.peek()] < arr[i])
        res[st.pop()] = arr[i];
    st.push(i);
}`,
        cpp: `vector<int> res(n, -1);
stack<int> st;
for (int i = 0; i < n; i++) {
    while (!st.empty() && arr[st.top()] < arr[i]) {
        res[st.top()] = arr[i]; st.pop();
    }
    st.push(i);
}`,
        c: `int res[n], st[n], top = -1;
for (int i = 0; i < n; i++) res[i] = -1;
for (int i = 0; i < n; i++) {
    while (top >= 0 && arr[st[top]] < arr[i])
        res[st[top--]] = arr[i];
    st[++top] = i;
}`,
        js: `const res = Array(arr.length).fill(-1);
const st = [];
for (let i = 0; i < arr.length; i++) {
  while (st.length && arr[st[st.length - 1]] < arr[i]) {
    res[st.pop()] = arr[i];
  }
  st.push(i);
}`
      },
      lineMap: {
        python: { init: 1, loop: 3, pop: 5, push: 6, done: 7 },
        java: { init: 1, loop: 4, pop: 6, push: 7, done: 8 },
        cpp: { init: 1, loop: 3, pop: 5, push: 7, done: 8 },
        c: { init: 1, loop: 3, pop: 5, push: 6, done: 6 },
        js: { init: 1, loop: 3, pop: 5, push: 7, done: 7 }
      },
      buildTrace() {
        const arr = [4, 2, 5, 1, 3, 6];
        const res = Array(arr.length).fill(-1);
        const st = [];
        const steps = [{ role: 'init', arr, idx: -1, st: [], res: res.slice(), popped: null, vars: { stack: '[]' }, explain: 'Maintain a decreasing stack of indices waiting for a greater element on their right.' }];
        for (let i = 0; i < arr.length; i++) {
          while (st.length && arr[st[st.length - 1]] < arr[i]) {
            const p = st.pop();
            res[p] = arr[i];
            steps.push({ role: 'pop', arr, idx: i, st: st.slice(), res: res.slice(), popped: p, vars: { i, cur: arr[i], popped: `idx ${p} (${arr[p]})`, ans: arr[i] }, explain: `${arr[i]} > ${arr[p]} → POP idx ${p}, set res[${p}] = ${arr[i]}!` });
          }
          st.push(i);
          steps.push({ role: 'push', arr, idx: i, st: st.slice(), res: res.slice(), popped: null, vars: { i, cur: arr[i], stack: '[' + st.map(x => arr[x]).join(',') + ']' }, explain: `PUSH idx ${i} (val ${arr[i]}) onto monotonic stack.` });
        }
        steps.push({ role: 'done', arr, idx: -1, st: st.slice(), res: res.slice(), popped: null, vars: { result: '[' + res.join(',') + ']' }, explain: `Complete in O(n)! Every index is pushed ONCE and popped at most ONCE.` });
        return steps;
      },
      notes: {
        question: 'For each element in an array, find the first greater element to its right (or -1).',
        whenToUse: ['Nearest greater/smaller to left or right', 'Stock Span & Daily Temperatures', 'Largest Rectangle in Histogram'],
        steps: ['Store indices of unresolved elements in a decreasing stack.', 'When a bigger value arrives, pop every smaller waiting element and record the answer.'],
        mistake: 'Thinking a while loop inside a for loop is O(n²) — amortized cost is O(n) because each element is pushed/popped at most once!',
        classicProblems: ['Daily Temperatures (LC 739)', 'Next Greater Element I/II', 'Largest Rectangle in Histogram (LC 84)', 'Valid Parentheses']
      }
    },

    /* 8. Divide & Conquer (Merge Sort) */
    {
      id: 'merge-sort',
      title: 'Divide & Conquer',
      problem: 'Merge Sort',
      category: 'paradigms',
      difficulty: 'medium',
      vizType: 'merge-sort',
      companies: ['Amazon', 'Microsoft', 'Infosys', 'Zoho'],
      time: 'O(n log n)',
      space: 'O(n)',
      signal: 'Split problem into independent halves, solve recursively, and merge results.',
      code: {
        python: `def merge_sort(arr, l, r):
    if l >= r: return
    mid = (l + r) // 2
    merge_sort(arr, l, mid)
    merge_sort(arr, mid + 1, r)
    merge(arr, l, mid, r)`,
        java: `void mergeSort(int[] arr, int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(arr, l, mid);
    mergeSort(arr, mid + 1, r);
    merge(arr, l, mid, r);
}`,
        cpp: `void mergeSort(vector<int>& arr, int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(arr, l, mid);
    mergeSort(arr, mid + 1, r);
    merge(arr, l, mid, r);
}`,
        c: `void mergeSort(int arr[], int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(arr, l, mid);
    mergeSort(arr, mid + 1, r);
    merge(arr, l, mid, r);
}`,
        js: `function mergeSort(arr, l, r) {
  if (l >= r) return;
  const mid = Math.floor((l + r) / 2);
  mergeSort(arr, l, mid);
  mergeSort(arr, mid + 1, r);
  merge(arr, l, mid, r);
}`
      },
      lineMap: {
        python: { split: 3, left: 4, right: 5, merge: 6, done: 2 },
        java: { split: 3, left: 4, right: 5, merge: 6, done: 2 },
        cpp: { split: 3, left: 4, right: 5, merge: 6, done: 2 },
        c: { split: 3, left: 4, right: 5, merge: 6, done: 2 },
        js: { split: 3, left: 4, right: 5, merge: 6, done: 2 }
      },
      buildTrace() {
        const arr = [38, 27, 43, 3, 9, 82, 10, 19];
        const steps = [{ role: 'split', arr: arr.slice(), l: 0, r: arr.length - 1, mid: null, merged: [], vars: { n: arr.length, phase: 'start' }, explain: 'Unsorted array of 8 elements. Divide recursively into halves until size 1, then merge in sorted order.' }];
        function ms(l, r) {
          if (l >= r) return;
          const mid = Math.floor((l + r) / 2);
          steps.push({ role: 'split', arr: arr.slice(), l, r, mid, merged: [], vars: { l, mid, r, size: r - l + 1 }, explain: `DIVIDE [${l}..${r}] at mid=${mid} → left [${l}..${mid}] & right [${mid + 1}..${r}].` });
          ms(l, mid);
          ms(mid + 1, r);
          // Merge
          const left = arr.slice(l, mid + 1);
          const right = arr.slice(mid + 1, r + 1);
          let i = 0, j = 0, k = l;
          while (i < left.length && j < right.length) {
            arr[k++] = left[i] <= right[j] ? left[i++] : right[j++];
          }
          while (i < left.length) arr[k++] = left[i++];
          while (j < right.length) arr[k++] = right[j++];
          const merged = [];
          for (let x = l; x <= r; x++) merged.push(x);
          steps.push({ role: 'merge', arr: arr.slice(), l, r, mid, merged, vars: { l, mid, r, result: '[' + arr.slice(l, r + 1).join(',') + ']' }, explain: `MERGE [${l}..${mid}] & [${mid + 1}..${r}] → sorted [${arr.slice(l, r + 1).join(', ')}]` });
        }
        ms(0, arr.length - 1);
        steps.push({ role: 'done', arr: arr.slice(), l: 0, r: arr.length - 1, mid: null, merged: arr.map((_, i) => i), vars: { time: 'O(n log n)', stable: true }, explain: 'Sorted! Guaranteed O(n log n) worst-case time (stable sort).' });
        return steps;
      },
      notes: {
        question: 'Sort an array in guaranteed O(n log n) time using Divide & Conquer.',
        whenToUse: ['Guaranteed worst-case O(n log n) needed', 'Counting Inversions in an array', 'Sorting linked lists cleanly'],
        steps: ['Split array at mid until base case (size 1).', 'Merge two sorted halves in linear O(n) time.', 'Recurrence: T(n) = 2T(n/2) + O(n) → O(n log n).'],
        mistake: 'Forgetting the O(n) auxiliary merge buffer space (Merge Sort is NOT in-place).',
        classicProblems: ['Sort an Array (LC 912)', 'Count Inversions', 'Merge k Sorted Lists', 'Reverse Pairs (LC 493)']
      }
    },

    /* 9. Greedy Approach */
    {
      id: 'greedy-intervals',
      title: 'Greedy Approach',
      problem: 'Activity Selection (Intervals)',
      category: 'paradigms',
      difficulty: 'medium',
      vizType: 'greedy-intervals',
      companies: ['Amazon', 'TCS', 'Infosys', 'Microsoft'],
      time: 'O(n log n)',
      space: 'O(1)',
      signal: 'Locally optimal choice (earliest finish time!) leads to globally optimal answer.',
      code: {
        python: `intervals.sort(key=lambda x: x[1])
count, last_end = 0, -1
for s, e in intervals:
    if s >= last_end:
        count += 1
        last_end = e
return count`,
        java: `Arrays.sort(intervals, (a, b) -> a[1] - b[1]);
int count = 0, lastEnd = -1;
for (int[] iv : intervals) {
    if (iv[0] >= lastEnd) {
        count++;
        lastEnd = iv[1];
    }
}`,
        cpp: `sort(iv.begin(), iv.end(), [](auto& a, auto& b){ return a[1] < b[1]; });
int count = 0, lastEnd = -1;
for (auto& x : iv) {
    if (x[0] >= lastEnd) {
        count++; lastEnd = x[1];
    }
}`,
        c: `// Sort intervals by end time ascending
int count = 0, lastEnd = -1;
for (int i = 0; i < n; i++) {
    if (start[i] >= lastEnd) {
        count++; lastEnd = end[i];
    }
}`,
        js: `intervals.sort((a, b) => a[1] - b[1]);
let count = 0, lastEnd = -1;
for (const [s, e] of intervals) {
  if (s >= lastEnd) {
    count++;
    lastEnd = e;
  }
}`
      },
      lineMap: {
        python: { init: 1, check: 4, pick: 5, skip: 4, done: 7 },
        java: { init: 1, check: 4, pick: 5, skip: 4, done: 7 },
        cpp: { init: 1, check: 4, pick: 5, skip: 4, done: 6 },
        c: { init: 2, check: 4, pick: 5, skip: 4, done: 6 },
        js: { init: 1, check: 4, pick: 5, skip: 4, done: 7 }
      },
      buildTrace() {
        const intervals = [
          { name: 'A', s: 1, e: 3 },
          { name: 'B', s: 2, e: 5 },
          { name: 'C', s: 4, e: 6 },
          { name: 'D', s: 3, e: 8 },
          { name: 'E', s: 6, e: 9 },
          { name: 'F', s: 8, e: 10 }
        ]; // already sorted by finish time!
        const picked = [];
        const skipped = [];
        let lastEnd = 0;
        const steps = [{ role: 'init', intervals, cur: -1, lastEnd: 0, picked: [], skipped: [], vars: { sortedBy: 'end time', count: 0 }, explain: 'Sort meetings by EARLIEST finish time first so maximum room time stays free!' }];
        intervals.forEach((iv, idx) => {
          if (iv.s >= lastEnd) {
            picked.push(idx);
            lastEnd = iv.e;
            steps.push({ role: 'pick', intervals, cur: idx, lastEnd, picked: picked.slice(), skipped: skipped.slice(), vars: { meeting: iv.name, start: iv.s, end: iv.e, lastEnd, count: picked.length }, explain: `${iv.name} [${iv.s}..${iv.e}]: starts ≥ ${picked.length === 1 ? 0 : intervals[picked[picked.length - 2]].e} → PICK! lastEnd = ${lastEnd}.` });
          } else {
            skipped.push(idx);
            steps.push({ role: 'skip', intervals, cur: idx, lastEnd, picked: picked.slice(), skipped: skipped.slice(), vars: { meeting: iv.name, start: iv.s, lastEnd, reason: 'overlap' }, explain: `${iv.name} [${iv.s}..${iv.e}]: starts ${iv.s} < lastEnd ${lastEnd} → SKIP (overlaps).` });
          }
        });
        steps.push({ role: 'done', intervals, cur: -1, lastEnd, picked: picked.slice(), skipped: skipped.slice(), vars: { maxMeetings: picked.length, chosen: picked.map(i => intervals[i].name).join(', ') }, explain: `Optimal! Selected ${picked.length} non-overlapping meetings: ${picked.map(i => intervals[i].name).join(', ')}.` });
        return steps;
      },
      notes: {
        question: 'Select the maximum number of non-overlapping meetings/activities in one room.',
        whenToUse: ['Scheduling intervals, deadlines, or jump games', 'Locally best choice never blocks a better global solution'],
        steps: ['Sort intervals by END time ascending (NOT start time, NOT duration!).', 'Pick each interval whose start >= lastEnd.'],
        mistake: 'Sorting by start time or shortest duration (both have easy counterexamples!).',
        classicProblems: ['N Meetings in One Room', 'Non-overlapping Intervals (LC 435)', 'Jump Game (LC 55)', 'Fractional Knapsack']
      }
    },

    /* 10. BFS (Queue) */
    {
      id: 'graph-bfs',
      title: 'BFS (Level-Order Queue)',
      problem: 'Shortest Path Wave Traversal',
      category: 'graphs',
      difficulty: 'medium',
      vizType: 'graph-bfs',
      companies: ['Amazon', 'Google', 'Microsoft', 'TCS Digital'],
      time: 'O(V + E)',
      space: 'O(V)',
      signal: 'Shortest path in unweighted graph / grid OR level-order tree traversal.',
      code: {
        python: `q = deque([start])
visited = {start}
while q:
    node = q.popleft()
    for nei in adj[node]:
        if nei not in visited:
            visited.add(nei)
            q.append(nei)`,
        java: `Queue<Integer> q = new LinkedList<>();
q.add(start); visited[start] = true;
while (!q.isEmpty()) {
    int node = q.poll();
    for (int nei : adj.get(node)) {
        if (!visited[nei]) {
            visited[nei] = true;
            q.add(nei);
        }
    }
}`,
        cpp: `queue<int> q;
q.push(start); vis[start] = true;
while (!q.empty()) {
    int node = q.front(); q.pop();
    for (int nei : adj[node]) {
        if (!vis[nei]) {
            vis[nei] = true;
            q.push(nei);
        }
    }
}`,
        c: `int q[V], head = 0, tail = 0;
q[tail++] = start; vis[start] = 1;
while (head < tail) {
    int node = q[head++];
    for (each nei of node)
        if (!vis[nei]) { vis[nei] = 1; q[tail++] = nei; }
}`,
        js: `const q = [start];
const vis = new Set([start]);
while (q.length) {
  const node = q.shift();
  for (const nei of adj[node]) {
    if (!vis.has(nei)) {
      vis.add(nei);
      q.push(nei);
    }
  }
}`
      },
      lineMap: {
        python: { init: 1, loop: 3, pop: 4, push: 8 },
        java: { init: 2, loop: 3, pop: 4, push: 8 },
        cpp: { init: 2, loop: 3, pop: 4, push: 8 },
        c: { init: 2, loop: 3, pop: 4, push: 6 },
        js: { init: 1, loop: 3, pop: 4, push: 8 }
      },
      buildTrace() {
        const nodes = [
          { id: 0, label: 'A', x: 70, y: 120 },
          { id: 1, label: 'B', x: 185, y: 55 },
          { id: 2, label: 'C', x: 185, y: 185 },
          { id: 3, label: 'D', x: 315, y: 45 },
          { id: 4, label: 'E', x: 315, y: 125 },
          { id: 5, label: 'F', x: 315, y: 205 },
          { id: 6, label: 'G', x: 435, y: 125 }
        ];
        const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [4, 6], [3, 6]];
        const adj = Array.from({ length: 7 }, () => []);
        edges.forEach(([u, v]) => { adj[u].push(v); adj[v].push(u); });

        const q = [0];
        const vis = new Set([0]);
        const dist = { 0: 0 };
        const order = [];
        const steps = [{ role: 'init', nodes, edges, cur: null, q: q.slice(), vis: Array.from(vis), order: [], dist: Object.assign({}, dist), vars: { queue: '[A]', level: 0 }, explain: 'Enqueue start node A (distance 0). BFS expands outward in concentric rings!' }];
        while (q.length) {
          const u = q.shift();
          order.push(u);
          steps.push({ role: 'pop', nodes, edges, cur: u, q: q.slice(), vis: Array.from(vis), order: order.slice(), dist: Object.assign({}, dist), vars: { cur: nodes[u].label, dist: dist[u], queue: '[' + q.map(x => nodes[x].label).join(',') + ']' }, explain: `DEQUEUE ${nodes[u].label} (distance ${dist[u]} from A). Visit its unvisited neighbors.` });
          for (const v of adj[u]) {
            if (!vis.has(v)) {
              vis.add(v);
              dist[v] = dist[u] + 1;
              q.push(v);
              steps.push({ role: 'push', nodes, edges, cur: u, highlightNode: v, q: q.slice(), vis: Array.from(vis), order: order.slice(), dist: Object.assign({}, dist), vars: { added: nodes[v].label, dist: dist[v], queue: '[' + q.map(x => nodes[x].label).join(',') + ']' }, explain: `Discover ${nodes[v].label} at dist ${dist[v]} → mark visited & ENQUEUE.` });
            }
          }
        }
        steps.push({ role: 'pop', nodes, edges, cur: null, q: [], vis: Array.from(vis), order: order.slice(), dist: Object.assign({}, dist), vars: { order: order.map(x => nodes[x].label).join('→') }, explain: `BFS complete! Notice shortest distances: A=0, B/C=1, D/E/F=2, G=3.` });
        return steps;
      },
      notes: {
        question: 'Traverse a graph level-by-level and compute shortest unweighted distances from source A.',
        whenToUse: ['Shortest path in unweighted graph / maze / grid', 'Rotting Oranges (multi-source BFS)', 'Level-order binary tree traversal'],
        steps: ['Use a FIFO Queue.', 'Mark nodes visited IMMEDIATELY when enqueuing (not when popping!).', 'First time BFS reaches a node is guaranteed shortest distance.'],
        mistake: 'Marking visited on pop instead of push — causes duplicate entries and TLE on dense graphs!',
        classicProblems: ['Rotting Oranges (LC 994)', 'Word Ladder', 'Binary Tree Level Order', 'Shortest Path in Binary Matrix']
      }
    },

    /* 11. DFS (Recursion Call Stack) */
    {
      id: 'graph-dfs',
      title: 'DFS (Recursion Stack)',
      problem: 'Depth-First Graph Exploration',
      category: 'graphs',
      difficulty: 'medium',
      vizType: 'graph-dfs',
      companies: ['Amazon', 'Google', 'Infosys', 'Zoho'],
      time: 'O(V + E)',
      space: 'O(V)',
      signal: 'Explore all paths, connected components, flood-fill, islands, or cycle detection.',
      code: {
        python: `def dfs(u):
    vis.add(u)
    order.append(u)
    for v in adj[u]:
        if v not in vis:
            dfs(v)`,
        java: `void dfs(int u) {
    vis[u] = true;
    order.add(u);
    for (int v : adj.get(u)) {
        if (!vis[v]) dfs(v);
    }
}`,
        cpp: `void dfs(int u) {
    vis[u] = true;
    order.push_back(u);
    for (int v : adj[u])
        if (!vis[v]) dfs(v);
}`,
        c: `void dfs(int u) {
    vis[u] = 1;
    printf("%d ", u);
    for (each v of u)
        if (!vis[v]) dfs(v);
}`,
        js: `function dfs(u) {
  vis.add(u);
  order.push(u);
  for (const v of adj[u]) {
    if (!vis.has(v)) dfs(v);
  }
}`
      },
      lineMap: {
        python: { enter: 1, visit: 3, recurse: 6, backtrack: 1 },
        java: { enter: 1, visit: 3, recurse: 5, backtrack: 1 },
        cpp: { enter: 1, visit: 3, recurse: 5, backtrack: 1 },
        c: { enter: 1, visit: 3, recurse: 5, backtrack: 1 },
        js: { enter: 1, visit: 3, recurse: 5, backtrack: 1 }
      },
      buildTrace() {
        const nodes = [
          { id: 0, label: 'A', x: 70, y: 120 },
          { id: 1, label: 'B', x: 185, y: 55 },
          { id: 2, label: 'C', x: 185, y: 185 },
          { id: 3, label: 'D', x: 315, y: 45 },
          { id: 4, label: 'E', x: 315, y: 125 },
          { id: 5, label: 'F', x: 315, y: 205 },
          { id: 6, label: 'G', x: 435, y: 125 }
        ];
        const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [4, 6], [3, 6]];
        const adj = Array.from({ length: 7 }, () => []);
        edges.forEach(([u, v]) => { adj[u].push(v); adj[v].push(u); });

        const vis = new Set();
        const stack = [];
        const order = [];
        const steps = [];

        function dfs(u) {
          vis.add(u);
          stack.push(u);
          order.push(u);
          steps.push({ role: 'visit', nodes, edges, cur: u, stack: stack.slice(), vis: Array.from(vis), order: order.slice(), vars: { node: nodes[u].label, depth: stack.length - 1, callStack: stack.map(x => nodes[x].label).join('→') }, explain: `ENTER dfs(${nodes[u].label}): push frame onto call stack, dive as deep as possible!` });
          for (const v of adj[u]) {
            if (!vis.has(v)) {
              dfs(v);
              steps.push({ role: 'backtrack', nodes, edges, cur: u, stack: stack.slice(), vis: Array.from(vis), order: order.slice(), vars: { returnedTo: nodes[u].label, callStack: stack.map(x => nodes[x].label).join('→') }, explain: `Return to dfs(${nodes[u].label}) and check remaining neighbors.` });
            }
          }
          stack.pop();
        }
        dfs(0);
        steps.push({ role: 'enter', nodes, edges, cur: null, stack: [], vis: Array.from(vis), order: order.slice(), vars: { order: order.map(x => nodes[x].label).join('→') }, explain: `DFS complete! Call stack is empty. Discovery order: ${order.map(x => nodes[x].label).join(' → ')}.` });
        return steps;
      },
      notes: {
        question: 'Explore a graph depth-first using recursion (implicit call stack).',
        whenToUse: ['Number of Islands / Flood Fill', 'All paths from source to target', 'Tree traversals (preorder/inorder/postorder)', 'Detecting cycle in directed graph'],
        steps: ['Mark current node visited and record it.', 'Recursively visit the first unvisited neighbor before checking siblings.', 'Backtrack automatically when recursion unwinds.'],
        mistake: 'Forgetting a visited set in cyclic graphs → infinite recursion / StackOverflowError!',
        classicProblems: ['Number of Islands (LC 200)', 'Flood Fill', 'Course Schedule Cycle', 'Clone Graph']
      }
    },

    /* 12. Backtracking (4×4 N-Queens) */
    {
      id: 'backtracking-queens',
      title: 'Backtracking (N-Queens)',
      problem: 'Place 4 Queens Safely (4×4)',
      category: 'paradigms',
      difficulty: 'hard',
      vizType: 'backtracking-queens',
      companies: ['Amazon', 'Google', 'Microsoft', 'Zoho'],
      time: 'O(N!)',
      space: 'O(N)',
      signal: 'Choose → Explore → UNDO! Generate all valid configs, subsets, permutations, or Sudoku.',
      code: {
        python: `def solve(row):
    if row == N: return True
    for col in range(N):
        if is_safe(row, col):
            board[row][col] = 'Q'    # CHOOSE
            if solve(row + 1):       # EXPLORE
                return True
            board[row][col] = '.'    # UNDO
    return False`,
        java: `boolean solve(int row) {
    if (row == N) return true;
    for (int col = 0; col < N; col++) {
        if (isSafe(row, col)) {
            board[row][col] = 'Q';   // CHOOSE
            if (solve(row + 1)) return true;
            board[row][col] = '.';   // UNDO
        }
    }
    return false;
}`,
        cpp: `bool solve(int row) {
    if (row == N) return true;
    for (int col = 0; col < N; col++) {
        if (isSafe(row, col)) {
            board[row][col] = 'Q';   // CHOOSE
            if (solve(row + 1)) return true;
            board[row][col] = '.';   // UNDO
        }
    }
    return false;
}`,
        c: `int solve(int row) {
    if (row == N) return 1;
    for (int col = 0; col < N; col++) {
        if (isSafe(row, col)) {
            board[row][col] = 'Q';
            if (solve(row + 1)) return 1;
            board[row][col] = '.';
        }
    }
    return 0;
}`,
        js: `function solve(row) {
  if (row === N) return true;
  for (let col = 0; col < N; col++) {
    if (isSafe(row, col)) {
      board[row][col] = 'Q';         // CHOOSE
      if (solve(row + 1)) return true;
      board[row][col] = '.';         // UNDO
    }
  }
  return false;
}`
      },
      lineMap: {
        python: { check: 4, place: 5, conflict: 4, undo: 8, solved: 2 },
        java: { check: 4, place: 5, conflict: 4, undo: 7, solved: 2 },
        cpp: { check: 4, place: 5, conflict: 4, undo: 7, solved: 2 },
        c: { check: 4, place: 5, conflict: 4, undo: 7, solved: 2 },
        js: { check: 4, place: 5, conflict: 4, undo: 7, solved: 2 }
      },
      buildTrace() {
        const N = 4;
        const queens = [-1, -1, -1, -1];
        const steps = [];
        function isSafe(r, c) {
          for (let i = 0; i < r; i++) {
            if (queens[i] === c || Math.abs(i - r) === Math.abs(queens[i] - c)) return false;
          }
          return true;
        }
        function solve(row) {
          if (row === N) {
            steps.push({ role: 'solved', N, queens: queens.slice(), tryR: -1, tryC: -1, action: 'solved', vars: { queens: '[' + queens.join(',') + ']' }, explain: `All ${N} queens placed safely with zero attacks! Backtracking succeeded.` });
            return true;
          }
          for (let col = 0; col < N; col++) {
            if (isSafe(row, col)) {
              queens[row] = col;
              steps.push({ role: 'place', N, queens: queens.slice(), tryR: row, tryC: col, action: 'place', vars: { row, col, step: 'CHOOSE' }, explain: `Row ${row}, Col ${col}: safe! PLACE Queen ♕ and recurse to row ${row + 1}.` });
              if (solve(row + 1)) return true;
              queens[row] = -1;
              steps.push({ role: 'undo', N, queens: queens.slice(), tryR: row, tryC: col, action: 'undo', vars: { row, col, step: 'UNDO' }, explain: `Dead end below (${row}, ${col}) → BACKTRACK & remove Queen ♕!` });
            } else {
              steps.push({ role: 'conflict', N, queens: queens.slice(), tryR: row, tryC: col, action: 'conflict', vars: { row, col, safe: false }, explain: `Row ${row}, Col ${col}: attacked on column or diagonal → prune branch.` });
            }
          }
          return false;
        }
        solve(0);
        return steps;
      },
      notes: {
        question: 'Place N queens on an N×N chessboard so no two queens attack each other (LeetCode 51).',
        whenToUse: ['Return ALL valid combinations/permutations/boards', 'Constraint satisfaction (Sudoku, N-Queens, Word Search)'],
        steps: ['Follow the universal 3-step template: CHOOSE → EXPLORE → UNDO.', 'Prune invalid branches early so dead subtrees are never explored.'],
        mistake: 'Forgetting the UNDO step (restoring board state), which corrupts sibling branches!',
        classicProblems: ['N-Queens (LC 51)', 'Subsets & Permutations', 'Combination Sum', 'Sudoku Solver']
      }
    },

    /* 13. 1D Dynamic Programming (Coin Change) */
    {
      id: 'dp-coin-change',
      title: 'DP 1D (Tabulation)',
      problem: 'Coin Change (Minimum Coins)',
      category: 'dp',
      difficulty: 'medium',
      vizType: 'dp-1d',
      companies: ['Amazon', 'Google', 'Microsoft', 'Infosys'],
      time: 'O(n · amt)',
      space: 'O(amt)',
      signal: 'Overlapping subproblems + optimal substructure (min/max/ways to reach target).',
      code: {
        python: `dp = [INF] * (amount + 1)
dp[0] = 0
for a in range(1, amount + 1):
    for c in coins:
        if a - c >= 0:
            dp[a] = min(dp[a], 1 + dp[a - c])
return dp[amount]`,
        java: `int[] dp = new int[amount + 1];
Arrays.fill(dp, amount + 1);
dp[0] = 0;
for (int a = 1; a <= amount; a++) {
    for (int c : coins) {
        if (a - c >= 0)
            dp[a] = Math.min(dp[a], 1 + dp[a - c]);
    }
}`,
        cpp: `vector<int> dp(amount + 1, amount + 1);
dp[0] = 0;
for (int a = 1; a <= amount; a++) {
    for (int c : coins)
        if (a - c >= 0)
            dp[a] = min(dp[a], 1 + dp[a - c]);
}`,
        c: `int dp[amount + 1]; dp[0] = 0;
for (int a = 1; a <= amount; a++) {
    dp[a] = amount + 1;
    for (int j = 0; j < n; j++)
        if (a >= coins[j] && 1 + dp[a - coins[j]] < dp[a])
            dp[a] = 1 + dp[a - coins[j]];
}`,
        js: `const dp = Array(amount + 1).fill(Infinity);
dp[0] = 0;
for (let a = 1; a <= amount; a++) {
  for (const c of coins) {
    if (a - c >= 0) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
  }
}`
      },
      lineMap: {
        python: { init: 2, loop: 3, relax: 6, done: 7 },
        java: { init: 3, loop: 4, relax: 7, done: 7 },
        cpp: { init: 2, loop: 3, relax: 6, done: 6 },
        c: { init: 1, loop: 2, relax: 6, done: 6 },
        js: { init: 2, loop: 3, relax: 5, done: 5 }
      },
      buildTrace() {
        const coins = [1, 3, 4];
        const amount = 8;
        const INF = 99;
        const dp = Array(amount + 1).fill(INF);
        dp[0] = 0;
        const steps = [{ role: 'init', coins, amount, dp: dp.slice(), cur: 0, src: -1, coin: null, vars: { coins: '[1,3,4]', amount, 'dp[0]': 0 }, explain: `Base case: dp[0] = 0 coins needed to make amount 0. Notice GREEDY fails for amount 6 (4+1+1=3 vs DP's 3+3=2)!` }];
        for (let a = 1; a <= amount; a++) {
          for (const c of coins) {
            if (a - c >= 0) {
              const cand = 1 + dp[a - c];
              const improved = cand < dp[a];
              if (improved) dp[a] = cand;
              steps.push({
                role: 'relax',
                coins, amount, dp: dp.slice(), cur: a, src: a - c, coin: c, improved,
                vars: { a, coin: c, 'from': `dp[${a - c}]`, cand, 'dp[a]': dp[a] },
                explain: improved
                  ? `a=${a}, coin=${c}: 1 + dp[${a - c}] = ${cand} → UPDATE dp[${a}] = ${dp[a]}!`
                  : `a=${a}, coin=${c}: 1 + dp[${a - c}] = ${cand} (not better than ${dp[a]}).`
              });
            }
          }
        }
        steps.push({ role: 'done', coins, amount, dp: dp.slice(), cur: amount, src: -1, coin: null, vars: { answer: dp[amount], proof6: 'dp[6]=2 (3+3!)' }, explain: `Done! dp[${amount}] = ${dp[amount]} coins (4+4). And dp[6] = 2 (3+3), beating Greedy's 3 coins!` });
        return steps;
      },
      notes: {
        question: 'Find the minimum number of coins to sum up to amount (LeetCode 322).',
        whenToUse: ['Greedy fails (coins [1,3,4] target 6 → greedy picks 4+1+1=3, DP picks 3+3=2!)', 'State depends only on remaining amount a'],
        steps: ['Define dp[a] = minimum coins needed to make sum a.', 'Transition: dp[a] = min(dp[a], 1 + dp[a - c]) for every coin c ≤ a.'],
        mistake: 'Trying a Greedy largest-coin-first solution without checking if coin system is canonical!',
        classicProblems: ['Coin Change (LC 322)', 'Climbing Stairs', 'House Robber (LC 198)', 'Longest Increasing Subsequence']
      }
    },

    /* 14. 2D Dynamic Programming (0/1 Knapsack) */
    {
      id: 'dp-knapsack',
      title: 'DP 2D (0/1 Knapsack)',
      problem: 'Maximize Value Under Capacity W',
      category: 'dp',
      difficulty: 'hard',
      vizType: 'dp-2d',
      companies: ['Amazon', 'Google', 'Microsoft', 'TCS Digital'],
      time: 'O(n · W)',
      space: 'O(n · W)',
      signal: 'Two changing parameters (item index i, remaining capacity w) → include OR exclude!',
      code: {
        python: `for i in range(1, n + 1):
    for w in range(W + 1):
        skip = dp[i - 1][w]
        take = val[i-1] + dp[i - 1][w - wt[i-1]] if wt[i-1] <= w else 0
        dp[i][w] = max(skip, take)`,
        java: `for (int i = 1; i <= n; i++) {
    for (int w = 0; w <= W; w++) {
        int skip = dp[i - 1][w];
        int take = (wt[i-1] <= w) ? val[i-1] + dp[i-1][w - wt[i-1]] : 0;
        dp[i][w] = Math.max(skip, take);
    }
}`,
        cpp: `for (int i = 1; i <= n; i++) {
    for (int w = 0; w <= W; w++) {
        int skip = dp[i - 1][w];
        int take = (wt[i-1] <= w) ? val[i-1] + dp[i-1][w - wt[i-1]] : 0;
        dp[i][w] = max(skip, take);
    }
}`,
        c: `for (int i = 1; i <= n; i++) {
    for (int w = 0; w <= W; w++) {
        int skip = dp[i - 1][w];
        int take = (wt[i-1] <= w) ? val[i-1] + dp[i-1][w - wt[i-1]] : 0;
        dp[i][w] = skip > take ? skip : take;
    }
}`,
        js: `for (let i = 1; i <= n; i++) {
  for (let w = 0; w <= W; w++) {
    const skip = dp[i - 1][w];
    const take = wt[i-1] <= w ? val[i-1] + dp[i-1][w - wt[i-1]] : 0;
    dp[i][w] = Math.max(skip, take);
  }
}`
      },
      lineMap: {
        python: { init: 1, skip: 3, take: 4, set: 5 },
        java: { init: 1, skip: 3, take: 4, set: 5 },
        cpp: { init: 1, skip: 3, take: 4, set: 5 },
        c: { init: 1, skip: 3, take: 4, set: 5 },
        js: { init: 1, skip: 3, take: 4, set: 5 }
      },
      buildTrace() {
        const items = [
          { name: 'I1', wt: 1, val: 1 },
          { name: 'I2', wt: 2, val: 6 },
          { name: 'I3', wt: 3, val: 10 },
          { name: 'I4', wt: 4, val: 12 }
        ];
        const W = 5;
        const n = items.length;
        const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
        const clone = () => dp.map(r => r.slice());
        const steps = [{ role: 'init', items, W, dp: clone(), r: 0, c: 0, srcSkip: null, srcTake: null, vars: { n, W }, explain: 'Row 0 initialized to 0 (no items = value 0). Each cell chooses MAX(skip item, take item).' }];
        for (let i = 1; i <= n; i++) {
          const it = items[i - 1];
          for (let w = 0; w <= W; w++) {
            const skip = dp[i - 1][w];
            const canTake = it.wt <= w;
            const take = canTake ? it.val + dp[i - 1][w - it.wt] : 0;
            dp[i][w] = Math.max(skip, take);
            steps.push({
              role: take > skip ? 'take' : 'set',
              items, W, dp: clone(), r: i, c: w,
              srcSkip: [i - 1, w],
              srcTake: canTake ? [i - 1, w - it.wt] : null,
              vars: { item: `${it.name}(w=${it.wt},v=${it.val})`, cap: w, skip, take, best: dp[i][w] },
              explain: canTake
                ? `dp[${i}][${w}]: max(skip=${skip}, take=${it.val}+dp[${i - 1}][${w - it.wt}]=${take}) = ${dp[i][w]}`
                : `dp[${i}][${w}]: ${it.name} too heavy (wt ${it.wt} > ${w}) → copy skip=${skip}`
            });
          }
        }
        return steps;
      },
      notes: {
        question: 'Given items with weight & value and knapsack capacity W, maximize value (each item used 0 or 1 time).',
        whenToUse: ['Include/exclude decisions across two parameters (index, capacity)', 'Subset Sum, Partition Equal Subset Sum, Target Sum'],
        steps: ['Define dp[i][w] = best value using first i items within weight w.', 'Compare skipping (dp[i-1][w]) vs taking (val + dp[i-1][w - wt]).'],
        mistake: 'Forgetting to optimize to 1D safely: if compressing to 1D array, iterate capacity w RIGHT → LEFT so items aren\'t reused!',
        classicProblems: ['0/1 Knapsack', 'Partition Equal Subset Sum (LC 416)', 'Target Sum (LC 494)', 'Longest Common Subsequence']
      }
    },

    /* 15. Linked List Reversal (prev, curr, next) */
    {
      id: 'linked-reverse',
      title: 'Linked List Reversal',
      problem: 'Reverse List In-Place (3 Pointers)',
      category: 'pointers',
      difficulty: 'easy',
      vizType: 'linked-reverse',
      companies: ['Amazon', 'Microsoft', 'TCS', 'Infosys', 'Wipro'],
      time: 'O(n)',
      space: 'O(1)',
      signal: 'Rewire next pointers in-place using prev, curr, and saved next.',
      code: {
        python: `prev, curr = None, head
while curr:
    nxt = curr.next
    curr.next = prev
    prev = curr
    curr = nxt
return prev`,
        java: `ListNode prev = null, curr = head;
while (curr != null) {
    ListNode nxt = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nxt;
}
return prev;`,
        cpp: `ListNode *prev = nullptr, *curr = head;
while (curr) {
    ListNode *nxt = curr->next;
    curr->next = prev;
    prev = curr;
    curr = nxt;
}
return prev;`,
        c: `struct Node *prev = NULL, *curr = head;
while (curr) {
    struct Node *nxt = curr->next;
    curr->next = prev;
    prev = curr;
    curr = nxt;
}
return prev;`,
        js: `let prev = null, curr = head;
while (curr) {
  const nxt = curr.next;
  curr.next = prev;
  prev = curr;
  curr = nxt;
}
return prev;`
      },
      lineMap: {
        python: { init: 1, save: 3, flip: 4, advance: 6, done: 7 },
        java: { init: 1, save: 3, flip: 4, advance: 6, done: 8 },
        cpp: { init: 1, save: 3, flip: 4, advance: 6, done: 8 },
        c: { init: 1, save: 3, flip: 4, advance: 6, done: 8 },
        js: { init: 1, save: 3, flip: 4, advance: 6, done: 8 }
      },
      buildTrace() {
        const vals = [1, 2, 3, 4, 5];
        const nextArr = [1, 2, 3, 4, -1];
        let prev = -1, curr = 0;
        const steps = [{ role: 'init', vals, nextArr: nextArr.slice(), prev, curr, nxt: -1, flipped: -1, vars: { prev: 'null', curr: 'N0', nxt: '—' }, explain: 'Initialize prev = null, curr = head (N0). We will flip one arrow at a time!' }];
        while (curr !== -1) {
          const nxt = nextArr[curr];
          steps.push({ role: 'save', vals, nextArr: nextArr.slice(), prev, curr, nxt, flipped: -1, vars: { prev: prev === -1 ? 'null' : 'N' + prev, curr: 'N' + curr, nxt: nxt === -1 ? 'null' : 'N' + nxt }, explain: `Save nxt = ${nxt === -1 ? 'null' : 'N' + nxt} so we do NOT lose the rest of the list!` });
          nextArr[curr] = prev;
          steps.push({ role: 'flip', vals, nextArr: nextArr.slice(), prev, curr, nxt, flipped: curr, vars: { prev: prev === -1 ? 'null' : 'N' + prev, curr: 'N' + curr, flipped: `N${curr}→${prev === -1 ? 'null' : 'N' + prev}` }, explain: `Flip arrow: N${curr}.next = ${prev === -1 ? 'null' : 'N' + prev}.` });
          prev = curr;
          curr = nxt;
          steps.push({ role: 'advance', vals, nextArr: nextArr.slice(), prev, curr, nxt, flipped: -1, vars: { prev: 'N' + prev, curr: curr === -1 ? 'null' : 'N' + curr }, explain: `Slide forward: prev = N${prev}, curr = ${curr === -1 ? 'null' : 'N' + curr}.` });
        }
        steps.push({ role: 'done', vals, nextArr: nextArr.slice(), prev, curr: -1, nxt: -1, flipped: -1, vars: { newHead: 'N' + prev, reversed: '5→4→3→2→1→null' }, explain: `Reversed in O(n) time & O(1) space! New head is prev = N${prev} (value 5).` });
        return steps;
      },
      notes: {
        question: 'Reverse a singly linked list iteratively in O(n) time and O(1) extra space (LeetCode 206).',
        whenToUse: ['Reversing full or partial linked list', 'Palindrome Linked List check', 'Reverse Nodes in k-Group'],
        steps: ['Save nxt = curr.next BEFORE changing curr.next.', 'Reverse pointer: curr.next = prev.', 'Advance both: prev = curr; curr = nxt.'],
        mistake: 'Reversing curr.next = prev before saving nxt — permanently drops the remaining list!',
        classicProblems: ['Reverse Linked List (LC 206)', 'Reverse Linked List II (LC 92)', 'Palindrome Linked List (LC 234)', 'Reverse Nodes in k-Group']
      }
    },

    /* 16. Dijkstra's Shortest Path */
    {
      id: 'dijkstra',
      title: "Dijkstra's Algorithm",
      problem: 'Weighted Graph Shortest Path',
      category: 'graphs',
      difficulty: 'hard',
      vizType: 'dijkstra',
      companies: ['Google', 'Amazon', 'Microsoft', 'Flipkart'],
      time: 'O((V+E) log V)',
      space: 'O(V)',
      signal: 'Shortest path in a graph with NON-NEGATIVE edge weights (use Min-Heap PQ).',
      code: {
        python: `dist = {v: INF for v in nodes}; dist[src] = 0
pq = [(0, src)]  # min-heap (distance, node)
while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]: continue
    for v, w in adj[u]:
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
            heapq.heappush(pq, (dist[v], v))`,
        java: `int[] dist = new int[V]; Arrays.fill(dist, INF); dist[src] = 0;
PriorityQueue<int[]> pq = new PriorityQueue<>((a,b) -> a[0]-b[0]);
pq.add(new int[]{0, src});
while (!pq.isEmpty()) {
    int[] cur = pq.poll(); int d = cur[0], u = cur[1];
    if (d > dist[u]) continue;
    for (int[] e : adj.get(u))
        if (d + e[1] < dist[e[0]]) {
            dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]});
        }
}`,
        cpp: `vector<int> dist(V, INF); dist[src] = 0;
priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
pq.push({0, src});
while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u])
        if (d + w < dist[v]) {
            dist[v] = d + w; pq.push({dist[v], v});
        }
}`,
        c: `// Maintain dist[V] initialized to INF, dist[src]=0
// Repeat V times: pick unvisited u with min dist[u]
// Relax every neighbor (v, w):
//   if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;`,
        js: `const dist = Array(V).fill(Infinity); dist[src] = 0;
const pq = [[0, src]];
while (pq.length) {
  pq.sort((a, b) => a[0] - b[0]);
  const [d, u] = pq.shift();
  if (d > dist[u]) continue;
  for (const [v, w] of adj[u])
    if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }
}`
      },
      lineMap: {
        python: { init: 2, pop: 4, relax: 8, skip: 5, done: 9 },
        java: { init: 3, pop: 5, relax: 9, skip: 6, done: 10 },
        cpp: { init: 3, pop: 5, relax: 9, skip: 6, done: 10 },
        c: { init: 1, pop: 2, relax: 4, skip: 2, done: 4 },
        js: { init: 2, pop: 5, relax: 8, skip: 6, done: 8 }
      },
      buildTrace() {
        const nodes = [
          { id: 0, label: 'A', x: 65, y: 125 },
          { id: 1, label: 'B', x: 190, y: 50 },
          { id: 2, label: 'C', x: 190, y: 200 },
          { id: 3, label: 'D', x: 335, y: 55 },
          { id: 4, label: 'E', x: 335, y: 195 },
          { id: 5, label: 'F', x: 445, y: 125 }
        ];
        const edges = [
          [0, 1, 4], [0, 2, 2], [2, 1, 1],
          [1, 3, 5], [2, 4, 8], [2, 3, 6],
          [3, 4, 2], [3, 5, 3], [4, 5, 1]
        ];
        const adj = Array.from({ length: 6 }, () => []);
        edges.forEach(([u, v, w]) => { adj[u].push([v, w]); adj[v].push([u, w]); });
        const INF = 999;
        const dist = [0, INF, INF, INF, INF, INF];
        const settled = new Set();
        const pq = [[0, 0]];
        const snap = () => pq.slice().sort((a, b) => a[0] - b[0]).map(([d, u]) => `${nodes[u].label}:${d}`);
        const steps = [{ role: 'init', nodes, edges, dist: dist.slice(), settled: [], cur: null, activeEdge: null, pq: snap(), vars: { src: 'A', pq: '[A:0]' }, explain: 'Initialize dist[A]=0, all others=∞. Push (0, A) into Min-Heap.' }];

        while (pq.length) {
          pq.sort((a, b) => a[0] - b[0]);
          const [d, u] = pq.shift();
          if (d > dist[u]) {
            steps.push({ role: 'skip', nodes, edges, dist: dist.slice(), settled: Array.from(settled), cur: u, activeEdge: null, pq: snap(), vars: { stale: `${nodes[u].label}:${d}`, best: dist[u] }, explain: `Skip stale entry (${nodes[u].label}, ${d}) since dist[${nodes[u].label}] = ${dist[u]} is already shorter.` });
            continue;
          }
          settled.add(u);
          steps.push({ role: 'pop', nodes, edges, dist: dist.slice(), settled: Array.from(settled), cur: u, activeEdge: null, pq: snap(), vars: { popped: nodes[u].label, dist: d, settled: settled.size }, explain: `Pop closest node ${nodes[u].label} (dist = ${d}). Its shortest distance is now FINAL!` });
          for (const [v, w] of adj[u]) {
            if (settled.has(v)) continue;
            if (d + w < dist[v]) {
              const old = dist[v];
              dist[v] = d + w;
              pq.push([dist[v], v]);
              steps.push({ role: 'relax', nodes, edges, dist: dist.slice(), settled: Array.from(settled), cur: u, activeEdge: [u, v], pq: snap(), vars: { edge: `${nodes[u].label}→${nodes[v].label} (w=${w})`, old: old >= INF ? '∞' : old, new: dist[v] }, explain: `RELAX ${nodes[u].label}→${nodes[v].label}: ${d} + ${w} = ${dist[v]} < ${old >= INF ? '∞' : old} → update & push!` });
            }
          }
        }
        steps.push({ role: 'done', nodes, edges, dist: dist.slice(), settled: Array.from(settled), cur: null, activeEdge: null, pq: [], vars: { distA_to_F: dist[5] }, explain: `All shortest distances locked! A→F = ${dist[5]} (e.g. A→C→D→F = 2 + 6 + 3 = 11).` });
        return steps;
      },
      notes: {
        question: 'Find the shortest path from source A to every node in a non-negatively weighted graph.',
        whenToUse: ['Positive edge weights (road maps, network latency)', 'Grid min-cost path problems'],
        steps: ['Always pop the node with smallest tentative distance from the Min-Heap.', 'Relax all outgoing edges: if dist[u] + w < dist[v], update and push.', 'Skip stale heap entries where d > dist[u].'],
        mistake: 'Using Dijkstra on graphs with NEGATIVE edge weights (use Bellman-Ford instead!).',
        classicProblems: ['Network Delay Time (LC 743)', 'Path With Minimum Effort', 'Cheapest Flights Within K Stops']
      }
    },

    /* 17. Topological Sort (Kahn's BFS) */
    {
      id: 'topo-sort',
      title: "Topological Sort (Kahn's)",
      problem: 'Course Schedule Ordering (DAG)',
      category: 'graphs',
      difficulty: 'medium',
      vizType: 'topo-sort',
      companies: ['Amazon', 'Google', 'Microsoft', 'Infosys'],
      time: 'O(V + E)',
      space: 'O(V + E)',
      signal: 'Task dependencies, prerequisites, build order — Directed Acyclic Graph (DAG).',
      code: {
        python: `indeg = [0] * V
for u in range(V):
    for v in adj[u]: indeg[v] += 1
q = deque([u for u in range(V) if indeg[u] == 0])
order = []
while q:
    u = q.popleft(); order.append(u)
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0: q.append(v)`,
        java: `int[] indeg = new int[V];
for (int u = 0; u < V; u++) for (int v : adj.get(u)) indeg[v]++;
Queue<Integer> q = new LinkedList<>();
for (int i = 0; i < V; i++) if (indeg[i] == 0) q.add(i);
while (!q.isEmpty()) {
    int u = q.poll(); order.add(u);
    for (int v : adj.get(u))
        if (--indeg[v] == 0) q.add(v);
}`,
        cpp: `vector<int> indeg(V, 0);
for (int u = 0; u < V; u++) for (int v : adj[u]) indeg[v]++;
queue<int> q;
for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);
while (!q.empty()) {
    int u = q.front(); q.pop(); order.push_back(u);
    for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
}`,
        c: `// Compute indeg[] for all directed edges u -> v
// Push every node with indeg == 0 to queue
// Pop u -> output u; decrement indeg[v] for neighbors
// If indeg[v] hits 0, enqueue v!`,
        js: `const indeg = Array(V).fill(0);
for (let u = 0; u < V; u++) for (const v of adj[u]) indeg[v]++;
const q = [];
for (let i = 0; i < V; i++) if (indeg[i] === 0) q.push(i);
while (q.length) {
  const u = q.shift(); order.push(u);
  for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
}`
      },
      lineMap: {
        python: { init: 4, pop: 7, dec: 9, enqueue: 10, done: 7 },
        java: { init: 4, pop: 6, dec: 8, enqueue: 8, done: 6 },
        cpp: { init: 4, pop: 6, dec: 7, enqueue: 7, done: 6 },
        c: { init: 2, pop: 3, dec: 3, enqueue: 4, done: 3 },
        js: { init: 4, pop: 6, dec: 7, enqueue: 7, done: 6 }
      },
      buildTrace() {
        const nodes = [
          { id: 0, label: 'C0', x: 75, y: 70 },
          { id: 1, label: 'C1', x: 75, y: 180 },
          { id: 2, label: 'C2', x: 210, y: 125 },
          { id: 3, label: 'C3', x: 340, y: 65 },
          { id: 4, label: 'C4', x: 340, y: 185 },
          { id: 5, label: 'C5', x: 455, y: 125 }
        ];
        const edges = [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]];
        const adj = Array.from({ length: 6 }, () => []);
        const indeg = Array(6).fill(0);
        edges.forEach(([u, v]) => { adj[u].push(v); indeg[v]++; });
        const q = [];
        for (let i = 0; i < 6; i++) if (indeg[i] === 0) q.push(i);
        const order = [];
        const steps = [{ role: 'init', nodes, edges, indeg: indeg.slice(), q: q.slice(), order: [], cur: null, vars: { zeroIndeg: q.map(x => nodes[x].label).join(',') }, explain: 'Courses C0 & C1 have 0 prerequisites (in-degree 0) → enqueue them first!' }];
        while (q.length) {
          const u = q.shift();
          order.push(u);
          steps.push({ role: 'pop', nodes, edges, indeg: indeg.slice(), q: q.slice(), order: order.slice(), cur: u, vars: { take: nodes[u].label, orderLen: order.length }, explain: `Complete ${nodes[u].label} and add it to the valid course schedule.` });
          for (const v of adj[u]) {
            indeg[v]--;
            const unlocked = indeg[v] === 0;
            if (unlocked) q.push(v);
            steps.push({ role: unlocked ? 'enqueue' : 'dec', nodes, edges, indeg: indeg.slice(), q: q.slice(), order: order.slice(), cur: u, unlocked: unlocked ? v : -1, vars: { course: nodes[v].label, indeg: indeg[v], ready: unlocked }, explain: `Decrement indeg[${nodes[v].label}] → ${indeg[v]}${unlocked ? ' (0 prereqs left → ENQUEUE!)' : ''}.` });
          }
        }
        steps.push({ role: 'done', nodes, edges, indeg: indeg.slice(), q: [], order: order.slice(), cur: null, vars: { validOrder: order.map(x => nodes[x].label).join('→') }, explain: `Valid DAG order found! Notice: if order.length < V, the graph contains a CYCLE!` });
        return steps;
      },
      notes: {
        question: 'Find a valid ordering of courses such that every prerequisite comes before its dependent course (LeetCode 210).',
        whenToUse: ['Task scheduling with dependencies', 'Detecting cycles in directed graphs (order.length < V)'],
        steps: ['Compute in-degree (prerequisite count) of every node.', 'Enqueue all nodes with in-degree 0.', 'Pop u, reduce in-degree of neighbors; enqueue any neighbor that reaches 0.'],
        mistake: 'Forgetting to check order.length == V at the end to detect impossible circular dependencies!',
        classicProblems: ['Course Schedule I & II (LC 207, 210)', 'Alien Dictionary', 'Parallel Courses']
      }
    },

    /* 18. Union-Find (DSU) */
    {
      id: 'union-find',
      title: 'Union-Find (DSU)',
      problem: 'Dynamic Connected Components',
      category: 'graphs',
      difficulty: 'medium',
      vizType: 'union-find',
      companies: ['Google', 'Amazon', 'Meta', 'Microsoft'],
      time: 'O(α(n)) ≈ O(1)',
      space: 'O(n)',
      signal: 'Dynamically merge groups & answer "Are X and Y connected?" almost instantly.',
      code: {
        python: `def find(x):
    if parent[x] != x:
        parent[x] = find(parent[x])  # path compression
    return parent[x]

def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb: return False        # already connected / cycle!
    if rank[ra] < rank[rb]: ra, rb = rb, ra
    parent[rb] = ra
    if rank[ra] == rank[rb]: rank[ra] += 1`,
        java: `int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]);
    return parent[x];
}
boolean union(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;
    if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }
    parent[rb] = ra;
    if (rank[ra] == rank[rb]) rank[ra]++;
    return true;
}`,
        cpp: `int find(int x) {
    return parent[x] == x ? x : parent[x] = find(parent[x]);
}
bool unite(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;
    if (rank[ra] < rank[rb]) swap(ra, rb);
    parent[rb] = ra;
    if (rank[ra] == rank[rb]) rank[ra]++;
    return true;
}`,
        c: `int find(int x) {
    if (parent[x] != x) parent[x] = find(parent[x]);
    return parent[x];
}
int unite(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return 0;
    parent[rb] = ra;
    return 1;
}`,
        js: `function find(x) {
  if (parent[x] !== x) parent[x] = find(parent[x]);
  return parent[x];
}
function union(a, b) {
  let ra = find(a), rb = find(b);
  if (ra === rb) return false;
  if (rank[ra] < rank[rb]) [ra, rb] = [rb, ra];
  parent[rb] = ra;
  if (rank[ra] === rank[rb]) rank[ra]++;
  return true;
}`
      },
      lineMap: {
        python: { init: 1, merge: 10, cycle: 8, done: 11 },
        java: { init: 1, merge: 9, cycle: 7, done: 11 },
        cpp: { init: 1, merge: 8, cycle: 6, done: 10 },
        c: { init: 1, merge: 8, cycle: 7, done: 9 },
        js: { init: 1, merge: 9, cycle: 7, done: 11 }
      },
      buildTrace() {
        const n = 6;
        const parent = [0, 1, 2, 3, 4, 5];
        const rank = [0, 0, 0, 0, 0, 0];
        const ops = [[0, 1], [2, 3], [1, 2], [4, 5], [0, 3], [3, 4]];
        const findRaw = x => {
          let r = x;
          while (parent[r] !== r) r = parent[r];
          return r;
        };
        const groups = () => parent.map((_, i) => findRaw(i));
        const find = x => {
          if (parent[x] !== x) parent[x] = find(parent[x]);
          return parent[x];
        };
        const steps = [{ role: 'init', n, parent: parent.slice(), rank: rank.slice(), groups: groups(), edge: null, isCycle: false, components: n, vars: { components: n }, explain: 'Initially 6 isolated nodes — every node is its own parent (6 components).' }];
        let comps = n;
        for (const [a, b] of ops) {
          let ra = find(a), rb = find(b);
          if (ra === rb) {
            steps.push({ role: 'cycle', n, parent: parent.slice(), rank: rank.slice(), groups: groups(), edge: [a, b], isCycle: true, components: comps, vars: { union: `(${a}, ${b})`, root: ra, cycle: true }, explain: `union(${a}, ${b}): both share root ${ra}! Edge creates a CYCLE — skip.` });
          } else {
            if (rank[ra] < rank[rb]) { const t = ra; ra = rb; rb = t; }
            parent[rb] = ra;
            if (rank[ra] === rank[rb]) rank[ra]++;
            comps--;
            steps.push({ role: 'merge', n, parent: parent.slice(), rank: rank.slice(), groups: groups(), edge: [a, b], isCycle: false, components: comps, vars: { union: `(${a}, ${b})`, newRoot: ra, components: comps }, explain: `union(${a}, ${b}): merge root ${rb} under higher-rank root ${ra} → ${comps} component(s) left!` });
          }
        }
        steps.push({ role: 'done', n, parent: parent.slice(), rank: rank.slice(), groups: groups(), edge: null, isCycle: false, components: comps, vars: { finalComponents: comps }, explain: `All ${n} nodes unified into 1 connected component in near-constant O(α(n)) per op!` });
        return steps;
      },
      notes: {
        question: 'Track connected components and detect cycles as edges arrive one by one.',
        whenToUse: ['Kruskal\'s Minimum Spanning Tree', 'Accounts Merge / Friend Circles / Redundant Connection', 'Dynamic connectivity queries'],
        steps: ['find(x) compresses paths directly to the root.', 'union(a, b) attaches the shorter-rank tree beneath the taller-rank tree.', 'If find(a) == find(b), adding edge (a, b) creates a cycle!'],
        mistake: 'Omitting path compression or union-by-rank (degrades tree height to O(n) worst case!).',
        classicProblems: ['Redundant Connection (LC 684)', 'Number of Provinces', 'Accounts Merge (LC 721)', "Kruskal's MST"]
      }
    },

    /* 19. Heap / Top-K Elements (Binary Min-Heap Tree) */
    {
      id: 'min-heap-topk',
      title: 'Heap / Top-K Elements',
      problem: 'Find K Largest (Min-Heap of Size k)',
      category: 'structures',
      difficulty: 'medium',
      vizType: 'min-heap-topk',
      companies: ['Amazon', 'Google', 'Meta', 'Flipkart'],
      time: 'O(n log k)',
      space: 'O(k)',
      signal: 'Top-K / K-th largest / merge K sorted / running median!',
      code: {
        python: `heap = []
for x in nums:
    heapq.heappush(heap, x)
    if len(heap) > k:
        heapq.heappop(heap)  # evict smallest!
return heap[0]               # K-th largest`,
        java: `PriorityQueue<Integer> pq = new PriorityQueue<>(); // min-heap
for (int x : nums) {
    pq.add(x);
    if (pq.size() > k) pq.poll(); // remove smallest
}
return pq.peek();`,
        cpp: `priority_queue<int, vector<int>, greater<int>> pq;
for (int x : nums) {
    pq.push(x);
    if (pq.size() > k) pq.pop();
}
return pq.top();`,
        c: `// Binary min-heap stored in array h[]
// parent(i) = (i-1)/2, left = 2*i+1, right = 2*i+2
// Push x -> siftUp; if size > k -> pop root & siftDown`,
        js: `// Keep a Min-Heap of at most k elements:
for (const x of nums) {
  minHeap.push(x);
  if (minHeap.size > k) minHeap.pop();
}
return minHeap.peek();`
      },
      lineMap: {
        python: { push: 3, pop: 5, done: 6 },
        java: { push: 3, pop: 4, done: 6 },
        cpp: { push: 3, pop: 4, done: 6 },
        c: { push: 3, pop: 3, done: 3 },
        js: { push: 3, pop: 4, done: 6 }
      },
      buildTrace() {
        const nums = [7, 2, 10, 4, 15, 3, 9];
        const k = 3;
        const h = [];
        const pushH = v => {
          h.push(v);
          let i = h.length - 1;
          while (i > 0) {
            const p = Math.floor((i - 1) / 2);
            if (h[p] <= h[i]) break;
            [h[p], h[i]] = [h[i], h[p]];
            i = p;
          }
        };
        const popH = () => {
          const out = h[0];
          const last = h.pop();
          if (h.length) {
            h[0] = last;
            let i = 0;
            while (true) {
              const l = 2 * i + 1, r = 2 * i + 2;
              let s = i;
              if (l < h.length && h[l] < h[s]) s = l;
              if (r < h.length && h[r] < h[s]) s = r;
              if (s === i) break;
              [h[i], h[s]] = [h[s], h[i]];
              i = s;
            }
          }
          return out;
        };
        const steps = [{ role: 'push', nums, k, idx: -1, heap: [], evicted: null, vars: { k, heapSize: 0 }, explain: `Maintain a Min-Heap of size k=${k}. Surprisingly, keeping the k LARGEST elements uses a MIN-heap!` }];
        nums.forEach((x, idx) => {
          pushH(x);
          steps.push({ role: 'push', nums, k, idx, heap: h.slice(), evicted: null, vars: { pushed: x, size: h.length, minRoot: h[0] }, explain: `PUSH ${x} and sift-up → heap root (smallest) = ${h[0]}.` });
          if (h.length > k) {
            const ev = popH();
            steps.push({ role: 'pop', nums, k, idx, heap: h.slice(), evicted: ev, vars: { evicted: ev, size: h.length, minRoot: h[0] }, explain: `Size > ${k} → POP smallest (${ev})! Heap keeps top ${k}: [${h.join(', ')}].` });
          }
        });
        steps.push({ role: 'done', nums, k, idx: -1, heap: h.slice(), evicted: null, vars: { kthLargest: h[0], topK: '[' + h.slice().sort((a, b) => b - a).join(',') + ']' }, explain: `Done in O(n log k)! Top 3 largest are [${h.slice().sort((a, b) => b - a).join(', ')}]; root = ${h[0]} (3rd largest).` });
        return steps;
      },
      notes: {
        question: 'Find the k largest elements (or the k-th largest) in an unsorted array without fully sorting (LeetCode 215).',
        whenToUse: ['Streaming top-K elements', 'K-th smallest (use Max-Heap) or K-th largest (use Min-Heap)', 'Merge K sorted lists'],
        steps: ['Use a MIN-heap of size k so the weakest member sits at root h[0].', 'Whenever size exceeds k, evict root h[0] in O(log k).'],
        mistake: 'Picking a Max-Heap for K-largest (forces O(n) memory instead of O(k)!).',
        classicProblems: ['Kth Largest Element (LC 215)', 'Top K Frequent Elements (LC 347)', 'Find Median from Data Stream', 'Merge K Sorted Lists']
      }
    },

    /* 20. Bit Manipulation (Brian Kernighan + XOR) */
    {
      id: 'bit-manipulation',
      title: 'Bit Manipulation',
      problem: 'Count Set Bits: n & (n - 1)',
      category: 'paradigms',
      difficulty: 'easy',
      vizType: 'bit-manipulation',
      companies: ['Amazon', 'Microsoft', 'Zoho', 'TCS Digital'],
      time: 'O(set bits)',
      space: 'O(1)',
      signal: 'XOR cancels duplicates (a^a=0); n&(n-1) clears the lowest set 1-bit instantly!',
      code: {
        python: `count = 0
while n > 0:
    n = n & (n - 1)  # clears lowest 1-bit!
    count += 1
return count`,
        java: `int count = 0;
while (n > 0) {
    n = n & (n - 1); // clears lowest 1-bit!
    count++;
}
return count;`,
        cpp: `int count = 0;
while (n > 0) {
    n = n & (n - 1);
    count++;
}
return count;`,
        c: `int count = 0;
while (n > 0) {
    n = n & (n - 1);
    count++;
}
return count;`,
        js: `let count = 0;
while (n > 0) {
  n = n & (n - 1); // clears lowest 1-bit!
  count++;
}
return count;`
      },
      lineMap: {
        python: { init: 1, clear: 3, done: 5 },
        java: { init: 1, clear: 3, done: 6 },
        cpp: { init: 1, clear: 3, done: 6 },
        c: { init: 1, clear: 3, done: 6 },
        js: { init: 1, clear: 3, done: 6 }
      },
      buildTrace() {
        let n = 44; // 00101100 (3 set bits)
        const startN = n;
        let count = 0;
        const steps = [{ role: 'init', startN, n, prev: n, minus1: n - 1, clearedBit: -1, count: 0, vars: { n, binary: n.toString(2).padStart(8, '0'), count: 0 }, explain: `Start with n = ${n} (${n.toString(2).padStart(8, '0')}). Each loop clears the RIGHTMOST 1-bit using n & (n - 1)!` }];
        while (n > 0) {
          const prev = n;
          const minus1 = n - 1;
          const nextN = prev & minus1;
          const clearedVal = prev ^ nextN;
          const clearedBit = Math.round(Math.log2(clearedVal));
          n = nextN;
          count++;
          steps.push({
            role: 'clear',
            startN, n, prev, minus1, clearedBit, count,
            vars: { 'n-1': minus1, result: n, bitCleared: `2^${clearedBit} (${clearedVal})`, count },
            explain: `${prev} & ${minus1} = ${n} → CLEARED bit ${clearedBit} (value ${clearedVal})! count = ${count}.`
          });
        }
        steps.push({ role: 'done', startN, n: 0, prev: 0, minus1: 0, clearedBit: -1, count, vars: { totalSetBits: count, isPowerOf2: (startN & (startN - 1)) === 0 }, explain: `Done in just ${count} iterations (instead of 8)! Bonus: (x > 0 && (x & (x-1)) == 0) checks Power of 2 in O(1)!` });
        return steps;
      },
      notes: {
        question: 'Count the number of 1-bits in an integer faster than checking all 32 bits (Brian Kernighan\'s algorithm, LC 191).',
        whenToUse: ['Find unique element with XOR (a ^ a = 0, a ^ 0 = a)', 'Power of 2 check: n > 0 && (n & (n - 1)) == 0', 'Subsets using bitmasks (0..2ⁿ-1)'],
        steps: ['Subtracting 1 flips the rightmost 1-bit to 0 and all trailing 0s to 1s.', 'ANDing n & (n - 1) leaves higher bits untouched and clears that lowest 1-bit!'],
        mistake: 'Forgetting n > 0 when checking Power of 2 (0 & -1 == 0 would falsely return true!).',
        classicProblems: ['Number of 1 Bits (LC 191)', 'Single Number (LC 136)', 'Power of Two (LC 231)', 'Counting Bits (LC 338)']
      }
    },

    /* 21. Quick Sort (Lomuto Partitioning) */
    {
      id: 'quick-sort',
      title: 'Quick Sort (Partition)',
      problem: 'In-Place Lomuto Partition Sort',
      category: 'paradigms',
      difficulty: 'medium',
      vizType: 'quick-sort',
      companies: ['Amazon', 'Microsoft', 'Infosys', 'Zoho'],
      time: 'O(n log n) avg',
      space: 'O(log n)',
      signal: 'Pick pivot, place all smaller elements left & larger right, recurse in-place!',
      code: {
        python: `def partition(arr, lo, hi):
    pivot = arr[hi]
    i = lo - 1
    for j in range(lo, hi):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[hi] = arr[hi], arr[i + 1]
    return i + 1`,
        java: `int partition(int[] arr, int lo, int hi) {
    int pivot = arr[hi], i = lo - 1;
    for (int j = lo; j < hi; j++) {
        if (arr[j] <= pivot) {
            i++; swap(arr, i, j);
        }
    }
    swap(arr, i + 1, hi);
    return i + 1;
}`,
        cpp: `int partition(vector<int>& a, int lo, int hi) {
    int pivot = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++)
        if (a[j] <= pivot) swap(a[++i], a[j]);
    swap(a[i + 1], a[hi]);
    return i + 1;
}`,
        c: `int partition(int a[], int lo, int hi) {
    int pivot = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++)
        if (a[j] <= pivot) { i++; swap(&a[i], &a[j]); }
    swap(&a[i + 1], &a[hi]);
    return i + 1;
}`,
        js: `function partition(arr, lo, hi) {
  const pivot = arr[hi];
  let i = lo - 1;
  for (let j = lo; j < hi; j++) {
    if (arr[j] <= pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }
  }
  [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
  return i + 1;
}`
      },
      lineMap: {
        python: { pivot: 2, scan: 4, swap: 7, place: 8, done: 9 },
        java: { pivot: 2, scan: 3, swap: 5, place: 8, done: 9 },
        cpp: { pivot: 2, scan: 3, swap: 4, place: 5, done: 6 },
        c: { pivot: 2, scan: 3, swap: 4, place: 5, done: 6 },
        js: { pivot: 2, scan: 4, swap: 5, place: 7, done: 8 }
      },
      buildTrace() {
        const arr = [29, 10, 14, 37, 13, 25, 18];
        const locked = new Set();
        const steps = [{ role: 'pivot', arr: arr.slice(), lo: 0, hi: arr.length - 1, pivotIdx: arr.length - 1, i: -1, j: -1, locked: [], vars: { n: arr.length, pivot: arr[arr.length - 1] }, explain: 'Quick Sort partitions in-place: values ≤ pivot move left of i; pivot drops into its FINAL sorted index!' }];
        function qs(lo, hi) {
          if (lo > hi) return;
          if (lo === hi) { locked.add(lo); return; }
          const pivot = arr[hi];
          let i = lo - 1;
          steps.push({ role: 'pivot', arr: arr.slice(), lo, hi, pivotIdx: hi, i, j: lo, locked: Array.from(locked), vars: { lo, hi, pivot }, explain: `Partition [${lo}..${hi}] using pivot = ${pivot} (at index ${hi}).` });
          for (let j = lo; j < hi; j++) {
            if (arr[j] <= pivot) {
              i++;
              [arr[i], arr[j]] = [arr[j], arr[i]];
              steps.push({ role: 'swap', arr: arr.slice(), lo, hi, pivotIdx: hi, i, j, locked: Array.from(locked), vars: { j, val: arr[i], pivot, swap: `${i}↔${j}` }, explain: `${arr[i]} ≤ ${pivot} → advance i=${i}, swap arr[${i}] ↔ arr[${j}].` });
            } else {
              steps.push({ role: 'scan', arr: arr.slice(), lo, hi, pivotIdx: hi, i, j, locked: Array.from(locked), vars: { j, val: arr[j], pivot }, explain: `${arr[j]} > ${pivot} → stays on right side.` });
            }
          }
          [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
          const p = i + 1;
          locked.add(p);
          steps.push({ role: 'place', arr: arr.slice(), lo, hi, pivotIdx: p, i: p, j: -1, locked: Array.from(locked), vars: { pivot, finalIdx: p }, explain: `Pivot ${pivot} LOCKED into its permanent sorted index ${p}!` });
          qs(lo, p - 1);
          qs(p + 1, hi);
        }
        qs(0, arr.length - 1);
        steps.push({ role: 'done', arr: arr.slice(), lo: 0, hi: arr.length - 1, pivotIdx: -1, i: -1, j: -1, locked: arr.map((_, x) => x), vars: { sorted: '[' + arr.join(',') + ']' }, explain: 'Sorted in-place with O(log n) stack space! (Use random pivot to avoid O(n²) worst case.)' });
        return steps;
      },
      notes: {
        question: 'Sort an array in-place using Quick Sort partitioning (also powers QuickSelect O(n) avg!).',
        whenToUse: ['Fast in-place sorting (often faster than Merge Sort due to cache locality)', 'QuickSelect for K-th smallest/largest in O(n) average'],
        steps: ['Choose a pivot (randomize in interviews to avoid sorted-input O(n²)).', 'Partition smaller elements to the left, larger to the right.', 'Recurse on left & right subarrays around the locked pivot.'],
        mistake: 'Picking the last element on already-sorted input → degrades Quick Sort to O(n²)!',
        classicProblems: ['Quick Sort', 'Kth Largest via QuickSelect (LC 215)', 'Sort Colors (Dutch Flag 3-way partition)']
      }
    },

    /* 22. Trie (Prefix Tree) */
    {
      id: 'trie-prefix',
      title: 'Trie (Prefix Tree)',
      problem: 'Autocomplete Insert & Prefix Search',
      category: 'structures',
      difficulty: 'medium',
      vizType: 'trie-prefix',
      companies: ['Google', 'Amazon', 'Microsoft', 'Flipkart'],
      time: 'O(L) per op',
      space: 'O(total chars)',
      signal: 'Fast prefix lookup, autocomplete, dictionary matching, or word search.',
      code: {
        python: `def insert(word):
    node = root
    for ch in word:
        if ch not in node.children:
            node.children[ch] = TrieNode()
        node = node.children[ch]
    node.is_end = True

def starts_with(prefix):
    node = root
    for ch in prefix:
        if ch not in node.children: return False
        node = node.children[ch]
    return True`,
        java: `void insert(String word) {
    TrieNode node = root;
    for (char ch : word.toCharArray()) {
        node.children.putIfAbsent(ch, new TrieNode());
        node = node.children.get(ch);
    }
    node.isEnd = true;
}
boolean startsWith(String prefix) {
    TrieNode node = root;
    for (char ch : prefix.toCharArray()) {
        if (!node.children.containsKey(ch)) return false;
        node = node.children.get(ch);
    }
    return true;
}`,
        cpp: `void insert(string word) {
    TrieNode* node = root;
    for (char ch : word) {
        if (!node->next[ch - 'a']) node->next[ch - 'a'] = new TrieNode();
        node = node->next[ch - 'a'];
    }
    node->isEnd = true;
}`,
        c: `// Each TrieNode holds children[26] and int isEnd;
// Walk ch - 'a' for each letter in word, allocate if NULL,
// mark node->isEnd = 1 at the final letter.`,
        js: `function insert(word) {
  let node = root;
  for (const ch of word) {
    if (!node.children[ch]) node.children[ch] = { children: {}, end: false };
    node = node.children[ch];
  }
  node.end = true;
}`
      },
      lineMap: {
        python: { insert: 5, end: 7, search: 13, found: 14 },
        java: { insert: 4, end: 7, search: 13, found: 15 },
        cpp: { insert: 4, end: 7, search: 4, found: 7 },
        c: { insert: 2, end: 3, search: 2, found: 3 },
        js: { insert: 4, end: 7, search: 4, found: 7 }
      },
      buildTrace() {
        // Pre-laid-out crisp tree coordinates for words: CAT, CAR, CART, DOG
        const catalog = [
          { id: 'r', ch: '∅', x: 250, y: 34, p: null, end: false },
          { id: 'C', ch: 'C', x: 155, y: 96, p: 'r', end: false },
          { id: 'CA', ch: 'A', x: 155, y: 158, p: 'C', end: false },
          { id: 'CAT', ch: 'T', x: 95, y: 220, p: 'CA', end: true },
          { id: 'CAR', ch: 'R', x: 215, y: 220, p: 'CA', end: true },
          { id: 'CART', ch: 'T', x: 215, y: 282, p: 'CAR', end: true },
          { id: 'D', ch: 'D', x: 350, y: 96, p: 'r', end: false },
          { id: 'DO', ch: 'O', x: 350, y: 158, p: 'D', end: false },
          { id: 'DOG', ch: 'G', x: 350, y: 220, p: 'DO', end: true }
        ];
        const steps = [];
        const present = ['r'];
        const endNodes = [];
        const addWord = word => {
          let path = '';
          for (const ch of word) {
            path += ch;
            const existed = present.includes(path);
            if (!existed) present.push(path);
            steps.push({
              role: 'insert', catalog, present: present.slice(), endNodes: endNodes.slice(),
              active: path, mode: 'insert', word,
              vars: { op: 'INSERT', word, char: ch, shared: existed },
              explain: existed
                ? `Insert "${word}": reuse shared prefix node '${path}' (saves memory!).`
                : `Insert "${word}": create new child node '${ch}' under '${path.slice(0, -1) || 'root'}'.`
            });
          }
          endNodes.push(path);
          steps.push({
            role: 'end', catalog, present: present.slice(), endNodes: endNodes.slice(),
            active: path, mode: 'end', word,
            vars: { op: 'END', word, isEnd: true },
            explain: `Mark '${path}' with isEnd = true ★ ("${word}" is now a complete word).`
          });
        };
        steps.push({ role: 'insert', catalog, present: ['r'], endNodes: [], active: 'r', mode: 'init', word: '', vars: { root: '∅' }, explain: 'Empty Trie root. Words sharing prefixes ("CA" in CAT/CAR/CART) share the exact same nodes!' });
        addWord('CAT');
        addWord('CAR');
        addWord('CART');
        addWord('DOG');
        steps.push({ role: 'search', catalog, present: present.slice(), endNodes: endNodes.slice(), active: 'CA', mode: 'search', word: 'CA', vars: { query: 'startsWith("CA")', found: true }, explain: 'Prefix search "CA": follow root → C → A in just 2 steps (O(L), independent of dictionary size!).' });
        steps.push({ role: 'found', catalog, present: present.slice(), endNodes: endNodes.slice(), active: 'CA', mode: 'search', word: 'CA', vars: { matches: 'CAT, CAR, CART' }, explain: 'Autocomplete returns every word in the subtree under "CA": CAT, CAR, CART!' });
        return steps;
      },
      notes: {
        question: 'Design a Trie supporting insert(word), search(word), and startsWith(prefix) in O(L) time (LeetCode 208).',
        whenToUse: ['Autocomplete / spell-checker', 'Prefix counting across thousands of strings', 'Word Search II on a board (DFS + Trie)'],
        steps: ['Start at root; step down child[ch] creating nodes on demand.', 'Set isEnd = true ONLY at the final character of an inserted word.', 'Distinguish search() (must have isEnd == true) from startsWith() (path just exists).'],
        mistake: 'Confusing search("CA") (FALSE — not a full word!) with startsWith("CA") (TRUE!).',
        classicProblems: ['Implement Trie (LC 208)', 'Word Search II (LC 212)', 'Design Add & Search Words', 'Longest Common Prefix']
      }
    }
  ];

  global.PATTERN_LAB_DSA = DSA_APPROACHES;
})(window);
