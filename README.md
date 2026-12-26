# PatternLab

An interactive, zero-dependency web studio to learn and visualize **50 Star & Code Patterns** and **22 DSA Problem-Solving Approaches** for placement interviews (TCS, Infosys, Wipro, Accenture, Cognizant, Zoho, Amazon, Google, Microsoft).

Works completely offline — just open `index.html` in any browser!

## Features

- **50 Pattern Visualizations** (`16` Basic · `17` Intermediate · `17` Hard)
  - Stars, Numbers, Alphabets, Hollow shapes, and Matrix patterns (Pyramid, Diamond, Butterfly, Pascal's Triangle, Concentric Square, Spiral Matrix, Diagonal Matrix, Snake Matrix, Number Crown, Zig-Zag Wave, Swastika, Zoho String X-Pattern with live custom word input, Heart, and more)
  - Step-by-step cell execution with synchronized highlighting in **Python, Java, C++, C, and JavaScript**
  - Live loop variable watcher, cell inspector, row-formula breakdown table, interview notes, and **Recall Mode** (blur code to test memory)
- **22 DSA Problem-Solving Approaches**
  - Two Pointers, Sliding Window, Binary Search, Prefix Sum + Hash Map, Kadane's Algorithm, Fast & Slow Pointers, Linked List Reversal, Monotonic Stack, Heap / Top-K Elements (Min-Heap tree), Trie (Prefix Tree), BFS, DFS, Dijkstra's Shortest Path, Topological Sort (Kahn's), Union-Find (DSU), Divide & Conquer (Merge Sort), Quick Sort, Greedy Intervals, Backtracking (4×4 N-Queens), Bit Manipulation, DP 1D (Coin Change), and DP 2D (0/1 Knapsack)
  - Custom SVG & DOM visualizers with synchronized 5-language code and "When to Spot It" interview signals
- **Formula Lab** — Experiment with linear equations (`spaces(i) = a·i + b`, `chars(i) = c·i + d`) and live generated code
- **Cheat-Sheet & Big-O Lab** — Interactive clue-to-approach finder, log-scale Big-O race chart with 1s TLE indicator, and 8 core formula cards
- **Interview Quiz** — 28 pattern & DSA placement questions with instant explanations, score, streak, and accuracy tracking
- **Command Palette (`Ctrl + K` / `Cmd + K`)** — Instant jump to any pattern, DSA approach, mode, or theme
- **Dark Observatory & Paper Light themes** with local progress tracking (`localStorage`)

## Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/balamurugank-22/PatternLab.git
   ```
2. Open `index.html` directly in your browser (no build step required), or serve it with:
   ```bash
   python -m http.server 8000
   ```

## Keyboard Shortcuts

- `Ctrl + K` / `Cmd + K` — Open Command Palette
- `Space` — Play / Pause animation
- `←` / `→` — Step backward / forward
- `R` — Reset current trace
- `L` — Cycle code language
