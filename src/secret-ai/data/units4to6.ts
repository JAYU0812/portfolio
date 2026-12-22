import type { UnitMeta } from './types';

export const UNIT_4: UnitMeta = {
  unitNumber: 4,
  title: 'Unit 4: Problem Solving & Search Techniques',
  subtitle: 'Problem Characteristics, Hill Climbing & 8-Puzzle A* Tree',
  accentColor: 'amber',
  topics: [
    {
      id: 'u4-q1',
      number: 1,
      shortTitle: 'Problem Characteristics & AI Selection',
      question:
        'How do problem characteristics help in the selection of an AI technique? Explain these characteristics with possible examples.',
      tags: ['Problem Characteristics', 'AI Selection', 'Rich & Knight'],
      simpleMeaning:
        'Just like a doctor checks symptoms before prescribing medicine, an AI engineer checks 7 traits of a problem (like decomposability, undoability, predictability) before choosing BFS, A*, or Backtracking.',
      keyPoints: [
        { label: '1. Decomposable?', text: 'Symbolic integration splits into parts; 8-puzzle does not.' },
        { label: '2. Recoverable Steps?', text: '8-puzzle is recoverable (can undo); Chess is irrecoverable.' },
        { label: '3. Predictable Universe?', text: '8-puzzle is certain; Bridge/Card games are uncertain.' },
        { label: '4. Good vs Optimal?', text: 'Any path vs shortest path (determines Hill Climbing vs A*).' },
      ],
      examWriteup: [
        '1. Why Analyze Characteristics? No single AI algorithm works best for every problem. Evaluating 7 standard characteristics (Rich & Knight) tells us whether to use A*, AO*, Hill Climbing, Minimax, or Planning.',
        '2. (1) Is the problem decomposable? Yes (Symbolic Integration → use AO* / Problem Reduction); No (8-Puzzle → use State-Space search).',
        '3. (2) Can solution steps be ignored or undone? Ignorable (Theorem proving), Recoverable (8-Puzzle → Backtracking), Irrecoverable (Chess → Lookahead/Planning).',
        '4. (3) Is the universe predictable? Certain (8-Puzzle) vs Uncertain (Bridge/Medical Diagnosis → Probability/Bayes).',
        '5. (4) Is a good solution absolute or relative? Any valid answer (Water Jug → DFS/BFS) vs Best optimal answer (TSP → A* / Branch & Bound).',
        '6. (5) State vs Path solution, (6) Role of Knowledge, and (7) Does it require human interaction?',
      ],
      examTip: 'List all 7 characteristics with 1 concrete example and the matching AI technique.',
      visualizerKey: 'u4-characteristics',
    },
    {
      id: 'u4-q2',
      number: 2,
      shortTitle: 'Hill Climbing & Its 3 Problems',
      question:
        'Explain the method of Hill Climbing. Also explain the problems associated with hill climbing and possible solutions.',
      tags: ['Hill Climbing', 'Local Maximum', 'Plateau', 'Ridge'],
      simpleMeaning:
        'Hill Climbing moves greedily to whichever neighbor looks better, without keeping a search tree. That makes it fast, but it can get trapped on a Local Max, Plateau, or Ridge.',
      keyPoints: [
        { label: 'Local Maximum', text: 'Higher than neighbors, lower than global peak → Random Restart.' },
        { label: 'Plateau', text: 'Flat region with equal heuristic → Big Jump / Random Walk.' },
        { label: 'Ridge', text: 'Sloping crest where single-axis steps go down → Multi-step / Diagonal move.' },
      ],
      examWriteup: [
        '1. Hill Climbing Method: A greedy heuristic local search that starts at an initial state and repeatedly moves to a neighbor with a better heuristic value until no better neighbor exists.',
        '2. Problem 1 — Local Maximum: A peak higher than all immediate neighbors, but lower than the global maximum. Solution: Backtrack to an earlier node or run Random-Restart Hill Climbing.',
        '3. Problem 2 — Plateau: A flat region where all neighbors have the exact same heuristic score. Solution: Take a big random jump (multiple steps) to escape the flat area.',
        '4. Problem 3 — Ridge: A narrow sloping crest where moving in any single direction goes downhill. Solution: Apply two or more rules simultaneously (diagonal step) to climb along the crest.',
      ],
      examTip: 'Draw the 3 terrain shapes cleanly; examiners award full marks for clear diagrams + fixes.',
      visualizerKey: 'u4-hillproblems',
    },
    {
      id: 'u4-q3',
      number: 3,
      shortTitle: 'A* 3-Iteration Tree (8-Puzzle)',
      question:
        'Draw the search tree for initial three iterations of A* algorithm for the 8-puzzle problem (Initial: [_ 1 2 / 3 4 5 / 6 7 8] → Goal: [1 2 3 / 8 _ 4 / 7 6 5]).',
      tags: ['A* Tree', '8-Puzzle', 'Manhattan Distance'],
      simpleMeaning:
        'We expand the 8-puzzle board for 3 iterations of A*. At each move we calculate g(n) = depth, h(n) = misplaced tiles, and f(n) = g(n) + h(n), always expanding the board with the smallest f(n).',
      keyPoints: [
        { label: 'Iteration 0 (Root)', text: '[_ 1 2 / 3 4 5 / 6 7 8]: g=0, h=6, f=6.' },
        { label: 'Iteration 1', text: 'Move Right [1 _ 2 / ...] gives lowest f; Move Down gives higher f.' },
        { label: 'Iteration 2 & 3', text: 'Continue expanding lowest f(n) node in OPEN list.' },
      ],
      examWriteup: [
        '1. Evaluation Formula: f(n) = g(n) + h(n), where g(n) = depth (moves from start) and h(n) = number of misplaced tiles compared to Goal [1 2 3 / 8 _ 4 / 7 6 5].',
        '2. Iteration 0 (Root): Initial board [_ 1 2 / 3 4 5 / 6 7 8] has g = 0, h = 6 (tiles 1,2,4,5,6,8 misplaced), f = 6.',
        '3. Iteration 1 (Expand Root): Two moves possible: (a) Blank Right → [1 _ 2 / 3 4 5 / 6 7 8]: g=1, h=5, f=6. (b) Blank Down → [3 1 2 / _ 4 5 / 6 7 8]: g=1, h=7, f=8. Pick Blank Right (f=6).',
        '4. Iteration 2 (Expand [1 _ 2 / ...]): Blank Right → [1 2 _ / 3 4 5 / 6 7 8] (g=2, h=4, f=6); Blank Down → [1 4 2 / 3 _ 5 / 6 7 8] (g=2, h=6, f=8). Pick [1 2 _ / ...] (f=6).',
        '5. Iteration 3: Expand [1 2 _ / 3 4 5 / 6 7 8] by moving Blank Down → [1 2 5 / 3 4 _ / 6 7 8] (g=3, h=5, f=8) and compare all open nodes.',
      ],
      examTip: 'Always write g(n), h(n), and f(n) = g(n) + h(n) beside every board node in your tree.',
      visualizerKey: 'u4-astar3',
    },
  ],
};

export const UNIT_5: UnitMeta = {
  unitNumber: 5,
  title: 'Unit 5: Reasoning & Knowledge Representation',
  subtitle: 'Forward/Backward, Non-Monotonic, CF, Unification, Resolution, Nets',
  accentColor: 'indigo',
  topics: [
    {
      id: 'u5-q1',
      number: 1,
      shortTitle: 'Forward vs Backward Reasoning',
      question: 'Explain Forward and Backward Reasoning in detail with suitable examples of each.',
      tags: ['Forward Reasoning', 'Backward Reasoning', 'Inference'],
      simpleMeaning:
        'Forward Reasoning starts with known facts and pushes forward until it hits a goal (Data-Driven). Backward Reasoning starts with a goal and works backward to check if supporting facts exist (Goal-Driven).',
      keyPoints: [
        { label: 'Forward (Data-Driven)', text: 'Facts → Rules → Conclusion. Best when there are many possible goals.' },
        { label: 'Backward (Goal-Driven)', text: 'Goal → Subgoals → Facts. Best for diagnosis & Prolog queries.' },
      ],
      examWriteup: [
        '1. Forward Reasoning (Data-Driven): Starts from available facts/data, matches IF-parts of rules, adds new conclusions, and repeats until the goal is reached. Example: Sensor readings (High Temp + Smoke) → Fire Alert.',
        '2. Backward Reasoning (Goal-Driven): Starts from the goal/hypothesis, finds rules whose THEN-part matches the goal, and works backward to verify their IF-conditions against facts. Example: Medical diagnosis ("Does patient have Flu?" → check Fever & Cough) and Prolog queries.',
        '3. Comparison: Forward goes Facts → Goal (good when many goals, few start facts); Backward goes Goal → Facts (good when few goals, many facts).',
      ],
      examTip: 'Compare direction, trigger, best use-case, and give 1 medical/weather example.',
      visualizerKey: 'u5-reasoning',
    },
    {
      id: 'u5-q2',
      number: 2,
      shortTitle: 'Non-Monotonic Reasoning',
      question: 'What is Non-Monotonic Reasoning? Explain its different subtypes in brief.',
      tags: ['Non-Monotonic', 'Default Logic', 'TMS'],
      simpleMeaning:
        'In everyday life, new facts can cancel old conclusions ("Birds fly" → oops, Tweety is a penguin → Tweety does NOT fly). Non-monotonic systems allow beliefs to shrink when new evidence arrives.',
      keyPoints: [
        { label: 'Default Logic', text: 'Assume normal rules unless an exception blocks them.' },
        { label: 'Circumscription', text: 'Assume abnormal predicates are minimized (normal by default).' },
        { label: 'TMS', text: 'Truth Maintenance System tracks dependencies to retract invalidated beliefs.' },
      ],
      examWriteup: [
        '1. Definition: In classical (monotonic) logic, adding new facts never invalidates old conclusions. In Non-Monotonic Reasoning, adding new information CAN cause previously drawn conclusions to be retracted/invalidated (e.g., "Tweety is a bird → Tweety flies", then learning "Tweety is a penguin" retracts "flies").',
        '2. Subtype 1 — Default Logic (Reiter): Uses default rules of the form (A : B) / C ("If A is true and B is consistent, conclude C").',
        '3. Subtype 2 — Circumscription (McCarthy): Minimizes abnormal predicates (assumes objects are normal unless explicitly proven abnormal).',
        '4. Subtype 3 — Truth Maintenance System (TMS): Maintains dependency links between facts and beliefs so outdated conclusions are automatically retracted when assumptions change.',
      ],
      examTip: 'Use the Tweety-Penguin example and mention Default Logic, Circumscription, and TMS.',
      visualizerKey: 'u5-nonmonotonic',
    },
    {
      id: 'u5-q3',
      number: 3,
      shortTitle: 'Certainty Factor (CF)',
      question: 'Define "Certainty Factor". How does it help in dealing with uncertainty in a rule-based system?',
      tags: ['Certainty Factor', 'MYCIN', 'Uncertainty'],
      simpleMeaning:
        'Certainty Factor (CF) is a score from -1 (definitely false) to +1 (definitely true) used in expert systems like MYCIN to measure confidence when facts are uncertain.',
      keyPoints: [
        { label: 'Formula', text: 'CF(H, E) = MB(H, E) − MD(H, E).' },
        { label: 'MB & MD', text: 'MB = Measure of Belief (0..1), MD = Measure of Disbelief (0..1).' },
      ],
      examWriteup: [
        '1. Definition: Certainty Factor (CF) is a numerical value between -1.0 (definitely false) and +1.0 (definitely true) representing the degree of belief in a hypothesis H given evidence E (introduced in the MYCIN medical expert system).',
        '2. Formula: CF(H, E) = MB(H, E) − MD(H, E), where MB = Measure of Belief (0 to 1) and MD = Measure of Disbelief (0 to 1).',
        '3. How It Helps Rule-Based Systems: Allows rules to carry confidence weights (e.g., IF Fever AND Sore_Throat THEN Strep_Throat with CF = 0.7) and combines multiple uncertain rules cleanly without needing full joint probability tables.',
      ],
      examTip: 'State the range [-1, +1] and mention the MYCIN medical expert system.',
      visualizerKey: 'u5-cf',
    },
    {
      id: 'u5-q4',
      number: 4,
      shortTitle: 'Unification & Clause Form (CNF)',
      question: 'Explain the steps of Unification in predicate logic and the steps of converting predicate logic WFFs to clause form.',
      tags: ['Unification', 'CNF', 'Skolemization'],
      simpleMeaning:
        'Unification finds variable substitutions (like x = John) so two logic expressions match. Converting to CNF strips arrows (→) and quantifiers (∀, ∃) into clean OR clauses for Resolution.',
      keyPoints: [
        { label: 'MGU', text: 'Most General Unifier θ makes two predicates identical.' },
        { label: 'CNF Pipeline', text: 'Eliminate →, move ¬ inward, standardize variables, Skolemize ∃, drop ∀, distribute ∧ over ∨.' },
      ],
      examWriteup: [
        'Part A — Unification: Unification finds a substitution θ (Most General Unifier, MGU) that makes two predicate expressions identical. Steps: (1) Check predicate names & arity match. (2) Compare arguments left-to-right. (3) If a variable matches a term (and occurs-check passes), record substitution {var/term} and apply to remaining terms. Example: Loves(x, Apple) & Loves(John, y) → θ = {x/John, y/Apple}.',
        'Part B — Converting FOL WFFs to Clause Form (CNF):',
        '1. Eliminate implications (A → B becomes ¬A ∨ B).',
        '2. Move negation (¬) inward using De Morgan’s laws & quantifier flips.',
        '3. Standardize variables apart so each quantifier uses unique names.',
        '4. Skolemize: eliminate existential quantifiers (∃) using Skolem constants/functions.',
        '5. Drop universal quantifiers (∀), distribute ∨ over ∧, and split ∧ into separate clauses.',
      ],
      examTip: 'Remember Skolemization: replace ∃ with a Skolem constant or function.',
      visualizerKey: 'u5-unifycnf',
    },
    {
      id: 'u5-q5',
      number: 5,
      shortTitle: 'Resolution Proof (Mary & John)',
      question: 'Prove using Resolution: "If John does not study, then Mary does not love John" from the given axioms.',
      tags: ['Resolution', 'Refutation', 'Predicate Logic'],
      simpleMeaning:
        'Negate the goal and cancel matching positive/negative literals pairwise until only the empty clause □ remains.',
      keyPoints: [
        { label: 'Negated Goal', text: '¬Study(John) and Loves(Mary, John).' },
        { label: 'Refutation', text: 'Chain cancellations down to □ (contradiction).' },
      ],
      examWriteup: [
        '1. Given Clauses: (1) ¬Loves(Mary, x) ∨ FootballStar(x), (2) ¬Student(x) ∨ Pass(x) ∨ ¬Play(x), (3) Student(John), (4) ¬Student(x) ∨ Study(x) ∨ ¬Pass(x), (5) Play(x) ∨ ¬FootballStar(x).',
        '2. Negated Goal: (6) ¬Study(John) and (7) Loves(Mary, John).',
        '3. Refutation Steps: (7)+(1) → FootballStar(John) → +(5) → Play(John) → +(2)+(3) → Pass(John) → +(4)+(3) → Study(John).',
        '4. Contradiction: Study(John) + (6) ¬Study(John) → □ (Empty Clause). Proved!',
      ],
      examTip: 'Write the substitution θ next to each resolution step.',
      visualizerKey: 'u5-resolution',
    },
    {
      id: 'u5-q6',
      number: 6,
      shortTitle: 'Min-Max Search Procedure',
      question: 'Explain Min-Max search procedure with an example.',
      tags: ['Minimax', 'Game Playing', 'MAX & MIN'],
      simpleMeaning:
        'MAX wants the highest score; MIN wants the lowest score. Values bubble up from leaves: MIN picks the minimum, MAX picks the maximum.',
      keyPoints: [
        { label: 'Bottom-Up', text: 'Evaluate leaves, propagate MIN then MAX up to root.' },
      ],
      examWriteup: [
        '1. Definition: Min-Max is a recursive decision algorithm for two-player games (MAX wants maximum score; MIN wants minimum score).',
        '2. Procedure: (a) Generate game tree down to terminal/cutoff depth. (b) Apply utility function to leaf nodes. (c) Back up values bottom-up: MIN nodes take min(children), MAX nodes take max(children). (d) At root, MAX picks the move leading to the highest backed-up value.',
        '3. Example: Root A(MAX) → B(MIN) [leaves 3, 5] and C(MIN) [leaves 2, 9]. B = min(3,5) = 3; C = min(2,9) = 2; Root A = max(3,2) = 3 → MAX chooses move B.',
      ],
      examTip: 'Draw a 3-level tree with numbers and show backed-up values clearly.',
      visualizerKey: 'u5-minmax',
    },
    {
      id: 'u5-q7',
      number: 7,
      shortTitle: 'Perceptron Learning Algorithm',
      question: 'Discuss the Perceptron Learning Algorithm.',
      tags: ['Perceptron', 'Weights', 'Supervised Learning'],
      simpleMeaning:
        'A Perceptron adjusts weights whenever it makes a mistake: w_new = w_old + η·(target − predicted)·x until a straight line separates the classes.',
      keyPoints: [
        { label: 'Update Rule', text: 'Δw = η · (t − y) · x.' },
        { label: 'Limitation', text: 'Works only on linearly separable data (fails on XOR).' },
      ],
      examWriteup: [
        '1. Definition: A Perceptron is the simplest single-layer neural network for binary linear classification, computing y = step(w₁x₁ + w₂x₂ + ... + b).',
        '2. Learning Algorithm Steps: (a) Initialize weights w and bias b to small random values (or 0) and choose learning rate η. (b) For each training sample (x, target t): compute predicted output y. (c) Update weights: w_new = w_old + η · (t − y) · x, and b_new = b_old + η · (t − y). (d) Repeat epochs until all samples are classified with zero error.',
        '3. Convergence & Limitation: Guaranteed to converge if data is linearly separable (AND, OR); fails on non-linearly separable problems like XOR.',
      ],
      examTip: 'Write the weight update formula and show 1 iteration.',
      visualizerKey: 'u5-perceptron',
    },
    {
      id: 'u5-q8',
      number: 8,
      shortTitle: 'Semantic Net, Partitioned Net & Frame',
      question: 'Explain Semantic Net (including Partitioned Semantic Net) and Frame with examples.',
      tags: ['Semantic Net', 'Partitioned Net', 'Frames'],
      simpleMeaning:
        'Semantic Nets are concept graphs with inheritance arrows (is-a). Partitioned Nets add scoped boxes for quantifiers. Frames are structured tables of Slots and Fillers.',
      keyPoints: [
        { label: 'Semantic Net', text: 'Nodes = objects, Edges = relations (is-a, has-part).' },
        { label: 'Frame', text: 'Slots (attributes) + Fillers (values) + attached procedures.' },
      ],
      examWriteup: [
        '1. Semantic Net: A directed graph where nodes represent objects/concepts and labeled edges represent relationships (e.g., Tweety —is-a→ Bird —has-part→ Wings). Supports automatic property inheritance.',
        '2. Partitioned Semantic Net: Extends Semantic Nets by grouping nodes and arcs into enclosed spaces (partitions) to represent logical quantifiers like ∀ (Every dog has a tail) and ∃ cleanly.',
        '3. Frame Representation: A record-like structure storing an object’s knowledge in Slots (attributes) and Fillers (values, defaults, or procedural attachments like if-needed). Example: Frame Student_Aryan with slots {is-a: BTech_Student, Branch: IT, Semester: 7}.',
      ],
      examTip: 'Draw a Tweety-Bird Semantic Net and a Student Frame table.',
      visualizerKey: 'u5-semframe',
    },
    {
      id: 'u5-q9',
      number: 9,
      shortTitle: 'Simple vs Steepest-Ascent Hill Climbing',
      question: 'What is Hill Climbing? Explain Simple Hill Climbing and Steepest-Ascent Hill Climbing.',
      tags: ['Hill Climbing', 'Steepest-Ascent', 'Local Search'],
      simpleMeaning:
        'Simple Hill Climbing picks the FIRST neighbor that improves the score. Steepest-Ascent checks ALL neighbors first and picks the best upward move.',
      keyPoints: [
        { label: 'Simple', text: 'Faster per step, takes first better neighbor.' },
        { label: 'Steepest-Ascent', text: 'Evaluates all neighbors, picks steepest slope.' },
      ],
      examWriteup: [
        '1. Hill Climbing: A local heuristic search that iteratively moves from the current state to a better neighboring state without maintaining a search tree.',
        '2. Simple Hill Climbing: Evaluates neighbors one-by-one and immediately moves to the FIRST neighbor that is better than the current state. Fast per step, but may take a suboptimal uphill path.',
        '3. Steepest-Ascent Hill Climbing (Gradient Search): Evaluates ALL neighbors of the current state, selects the single neighbor with the highest improvement, and moves there. More thorough per step, though slightly slower.',
      ],
      examTip: 'Write the short 4-line algorithm for both variants.',
      visualizerKey: 'u5-hillclimb',
    },
    {
      id: 'u5-q10',
      number: 10,
      shortTitle: 'Issues in Knowledge Representation',
      question: 'Explain the different issues in Knowledge Representation.',
      tags: ['KR Issues', 'Granularity', 'Exceptions'],
      simpleMeaning:
        'Choosing what attributes matter, how facts relate, right level of detail, handling exceptions, and retrieving facts efficiently.',
      keyPoints: [
        { label: '5 Issues', text: 'Attributes, Relationships, Granularity, Sets/Exceptions, Retrieval.' },
      ],
      examWriteup: [
        '1. Important Attributes: Deciding which properties are relevant for reasoning (e.g., Car speed vs color).',
        '2. Relationships Among Attributes: Capturing hierarchical & inverse links (is-a, part-of).',
        '3. Choosing Granularity: Selecting the right level of detail—neither too vague nor overly atomic.',
        '4. Representing Sets & Exceptions: Handling general rules with real-world exceptions (All birds fly except penguins).',
        '5. Finding the Right Knowledge: Indexing facts efficiently so relevant knowledge is retrieved quickly.',
      ],
      examTip: 'Use concrete examples for each of the 5 issues.',
      visualizerKey: 'u5-krissues',
    },
  ],
};

export const UNIT_6: UnitMeta = {
  unitNumber: 6,
  title: 'Unit 6: Game Playing',
  subtitle: 'Adversarial Search, Game Trees, Minimax & Alpha-Beta Pruning',
  accentColor: 'rose',
  topics: [
    {
      id: 'u6-q1',
      number: 1,
      shortTitle: 'What is Game Playing in AI?',
      question: 'What is game playing in Artificial Intelligence?',
      tags: ['Game Playing', 'Adversarial Search'],
      simpleMeaning:
        'Game playing is designing AI agents that compete against an intelligent opponent who actively tries to beat them (adversarial search).',
      keyPoints: [
        { label: 'Adversarial', text: 'Unlike puzzles, another agent is working against your goal.' },
        { label: '4 Parts', text: 'Initial state, Legal moves, Terminal test, Utility function.' },
      ],
      examWriteup: [
        '1. Definition: Game playing in AI is a branch of Adversarial Search where an AI agent competes against one or more intelligent opponents whose goals directly conflict with its own.',
        '2. Why Games Are Special: Unlike single-agent puzzles, every move you make is countered by an opponent trying to minimize your score, and games often have huge branching factors requiring time-bounded heuristics.',
        '3. Four Formal Components: (1) Initial State (starting board), (2) Legal Moves / Operators, (3) Terminal Test (checks if game ended), and (4) Utility / Payoff Function (numeric score at end, e.g. +1, 0, -1).',
      ],
      examTip: 'Mention the 4 formal components of a game.',
      visualizerKey: 'u6-arena',
    },
    {
      id: 'u6-q2',
      number: 2,
      shortTitle: 'Examples of AI Games',
      question: 'Give examples of games that can be modeled using AI techniques.',
      tags: ['AI Games', 'Deterministic', 'Stochastic'],
      simpleMeaning:
        'AI models deterministic board games (Chess, Tic-Tac-Toe, Checkers, Go), chance games (Backgammon, Ludo), and imperfect-info games (Poker).',
      keyPoints: [
        { label: 'Deterministic + Perfect Info', text: 'Chess, Tic-Tac-Toe, Checkers, Go.' },
        { label: 'Chance / Imperfect Info', text: 'Backgammon (dice), Poker (hidden cards).' },
      ],
      examWriteup: [
        '1. Deterministic, Perfect-Information Games: Both players see the entire board and no randomness exists—e.g., Tic-Tac-Toe, Chess, Checkers, Go (solved/played using Minimax & Alpha-Beta).',
        '2. Stochastic (Chance) Games: Include dice or random events—e.g., Backgammon, Monopoly, Ludo (modeled using Expectiminimax).',
        '3. Imperfect-Information Games: Players have hidden information—e.g., Poker, Bridge, Scrabble.',
      ],
      examTip: 'Classify examples into Perfect-Info vs Chance/Hidden-Info games.',
      visualizerKey: 'u6-arena',
    },
    {
      id: 'u6-q3',
      number: 3,
      shortTitle: 'Game Tree Structure & Significance',
      question: 'Describe the structure of a game tree and explain its significance.',
      tags: ['Game Tree', 'Ply', 'Root & Leaves'],
      simpleMeaning:
        'A game tree maps every possible board state (nodes) and move (edges) alternating between MAX and MIN turns down to final win/loss/draw leaves.',
      keyPoints: [
        { label: 'Root', text: 'Current board position.' },
        { label: 'Plies (Levels)', text: 'Alternating turns: MAX moves → MIN moves → MAX...' },
        { label: 'Significance', text: 'Lets AI look ahead and evaluate future consequences before moving.' },
      ],
      examWriteup: [
        '1. Structure of a Game Tree: A directed tree where: (a) Root Node = Current game state, (b) Edges = Legal moves, (c) Alternating Levels (Plies) = MAX’s turn followed by MIN’s turn, and (d) Leaf Nodes = Terminal states (Win, Loss, Draw) carrying utility scores.',
        '2. Significance: Allows the AI to look ahead multiple turns, anticipate opponent counter-moves, evaluate future outcomes, and systematically compute the safest optimal move using Minimax.',
      ],
      examTip: 'Define "ply" (1 turn by 1 player) and label Root, Branches, and Terminal Leaves.',
      visualizerKey: 'u6-gametree',
    },
    {
      id: 'u6-q4',
      number: 4,
      shortTitle: 'Single-Agent vs Multi-Agent Search',
      question: 'Differentiate between single-agent and multi-agent search problems.',
      tags: ['Single-Agent', 'Multi-Agent', 'Comparison'],
      simpleMeaning:
        'Single-agent search (like 8-puzzle or maze) has no opponent—only you make moves. Multi-agent search (like Chess) has another player reacting to every move you make.',
      keyPoints: [
        { label: 'Single-Agent', text: 'Static world, uses BFS/DFS/A*, seeks shortest path.' },
        { label: 'Multi-Agent', text: 'Dynamic/competitive, uses Minimax/Alpha-Beta, seeks best strategy.' },
      ],
      examWriteup: [
        '1. Number of Decision Makers: Single-agent has 1 problem solver (8-Puzzle, Maze); Multi-agent has 2+ agents interacting (Chess, Tic-Tac-Toe).',
        '2. Environment Nature: Single-agent environment is static/predictable; Multi-agent is dynamic and adversarial (opponent tries to foil your plan).',
        '3. Algorithms Used: Single-agent uses BFS, DFS, A*; Multi-agent uses Minimax and Alpha-Beta Pruning.',
        '4. Goal: Single-agent seeks a path from Start to Goal; Multi-agent seeks a winning strategy maximizing worst-case payoff.',
      ],
      examTip: 'Present a clean 4-point comparison table.',
      visualizerKey: 'u6-arena',
    },
    {
      id: 'u6-q5',
      number: 5,
      shortTitle: 'What is the Minimax Algorithm?',
      question: 'What is the Minimax algorithm?',
      tags: ['Minimax', 'Backtracking', 'Optimal Strategy'],
      simpleMeaning:
        'Minimax is a recursive depth-first algorithm that computes the best move by assuming MAX maximizes the score and MIN minimizes it.',
      keyPoints: [
        { label: 'Recursive DFS', text: 'Explores down to terminal/cutoff depth, backs up values.' },
        { label: 'Optimality', text: 'Optimal against an optimal opponent.' },
      ],
      examWriteup: [
        '1. Definition: Minimax is a recursive depth-first search algorithm used in two-player zero-sum games to determine the optimal move for the Maximizer (MAX), assuming the opponent (MIN) plays optimally to minimize MAX’s score.',
        '2. Working Rule: At terminal leaves, return utility(state). At MAX nodes, return max(child values). At MIN nodes, return min(child values).',
        '3. Complexity: Time O(b^m) and Space O(b·m), where b = branching factor and m = max depth.',
      ],
      examTip: 'Include the two core equations: MAX picks max(children), MIN picks min(children).',
      visualizerKey: 'u5-minmax',
    },
    {
      id: 'u6-q6',
      number: 6,
      shortTitle: 'Role of the Maximizer',
      question: 'What does the term "maximizer" refer to in the Minimax algorithm?',
      tags: ['Maximizer', 'MAX Player'],
      simpleMeaning:
        'The Maximizer (MAX) is our AI player—at its turn, it always picks the child branch with the HIGHEST utility score.',
      keyPoints: [
        { label: 'Goal', text: 'Maximize final utility (e.g., +1 win over 0 draw or -1 loss).' },
      ],
      examWriteup: [
        '1. Definition: In Minimax, the "Maximizer" (MAX) represents the player (usually the AI agent itself) whose objective is to obtain the HIGHEST possible utility score.',
        '2. Decision Rule: Whenever it is MAX’s turn at a node in the game tree, MAX evaluates all child moves and selects the one with the maximum backed-up value (Value(MAX) = max(children)).',
      ],
      examTip: 'Contrast Maximizer (picks highest) with Minimizer (picks lowest).',
      visualizerKey: 'u5-minmax',
    },
    {
      id: 'u6-q7',
      number: 7,
      shortTitle: 'Purpose of the Minimax Procedure',
      question: 'What is the purpose of the Minimax procedure?',
      tags: ['Minimax Purpose', 'Worst-Case'],
      simpleMeaning:
        'Its purpose is to choose the safest, strongest move that guarantees the highest possible minimum score (minimizing your worst-case loss).',
      keyPoints: [
        { label: 'Decision Making', text: 'Selects optimal first move at root by looking ahead.' },
        { label: 'Worst-Case Safety', text: 'Protects against the strongest counter-move.' },
      ],
      examWriteup: [
        '1. Core Purpose: To find the optimal next move for MAX by looking ahead in the game tree and maximizing the minimum guaranteed payoff (minimizing worst-case loss).',
        '2. Strategic Value: Ensures that even if the opponent makes the smartest possible counter-moves, MAX still achieves the best achievable outcome.',
      ],
      examTip: 'Use the phrase "maximize the minimum guaranteed payoff".',
      visualizerKey: 'u5-minmax',
    },
    {
      id: 'u6-q8',
      number: 8,
      shortTitle: 'Utility Values in Minimax',
      question: 'Explain the concept of utility values in Minimax.',
      tags: ['Utility Function', 'Terminal Score'],
      simpleMeaning:
        'Utility values are numbers assigned to game endings (like +1 for Win, 0 for Draw, -1 for Loss) so the computer can mathematically compare outcomes.',
      keyPoints: [
        { label: 'Terminal Utility', text: 'Exact win/draw/loss score at game end.' },
        { label: 'Heuristic Eval', text: 'Estimated score at cutoff depth when full tree is too huge.' },
      ],
      examWriteup: [
        '1. Definition: A utility value is a numeric score assigned to a terminal (or cutoff) game state indicating how favorable that outcome is for MAX.',
        '2. Example (Tic-Tac-Toe): +1 if MAX (X) wins, 0 if Draw, -1 if MIN (O) wins.',
        '3. Cutoff Heuristic: In large games like Chess where we cannot search to the end, an evaluation function estimates the utility at a cutoff depth (e.g., piece count advantage).',
      ],
      examTip: 'Give the +1 / 0 / -1 Tic-Tac-Toe utility example.',
      visualizerKey: 'u6-gametree',
    },
    {
      id: 'u6-q9',
      number: 9,
      shortTitle: 'What is Alpha-Beta Pruning?',
      question: 'What is alpha-beta pruning?',
      tags: ['Alpha-Beta', 'Pruning', 'Optimization'],
      simpleMeaning:
        'Alpha-Beta Pruning is a smart upgrade to Minimax that tracks best scores found so far (α for MAX, β for MIN) and skips branches whenever α ≥ β.',
      keyPoints: [
        { label: 'α (Alpha)', text: 'Best value MAX can guarantee so far.' },
        { label: 'β (Beta)', text: 'Best value MIN can guarantee so far.' },
        { label: 'Cutoff Condition', text: 'Prune remaining siblings when α ≥ β.' },
      ],
      examWriteup: [
        '1. Definition: Alpha-Beta Pruning is an optimization of the Minimax algorithm that eliminates branches of the game tree that cannot possibly influence the final decision.',
        '2. Two Bounds: α (Alpha) = best highest-value choice found so far for MAX (starts at -∞); β (Beta) = best lowest-value choice found so far for MIN (starts at +∞).',
        '3. Pruning Rule: Whenever α ≥ β at any node during depth-first traversal, stop exploring that node’s remaining children.',
      ],
      examTip: 'Show both α and β definitions clearly.',
      visualizerKey: 'u1-alphabeta',
    },
    {
      id: 'u6-q10',
      number: 10,
      shortTitle: 'Why is it Called "Pruning"?',
      question: 'Why is it called “pruning”?',
      tags: ['Pruning', 'Tree Trimming'],
      simpleMeaning:
        'Just like a gardener trims dead branches from a tree, the algorithm cuts off useless subtrees from the game tree without even visiting them.',
      keyPoints: [
        { label: 'Tree Analogy', text: 'Cuts away irrelevant branches so search stays fast and lean.' },
      ],
      examWriteup: [
        '1. Tree-Trimming Analogy: In gardening, "pruning" means cutting off unnecessary branches from a tree. Similarly, Alpha-Beta "prunes" (cuts away) subtrees of the game tree that are mathematically proven to be worse than a move already found.',
        '2. Effect: Those cut-off nodes are never generated or evaluated, saving huge computation time.',
      ],
      examTip: 'Keep it crisp: cutting away branches that cannot affect the final root decision.',
      visualizerKey: 'u1-alphabeta',
    },
    {
      id: 'u6-q11',
      number: 11,
      shortTitle: 'Main Goal of Alpha-Beta Pruning',
      question: 'What is the main goal of alpha-beta pruning?',
      tags: ['Alpha-Beta Goal', 'Search Speedup'],
      simpleMeaning:
        'The main goal is to get the EXACT same optimal move as Minimax while searching far fewer nodes—allowing the AI to look twice as deep in the same time!',
      keyPoints: [
        { label: 'Exactness', text: 'Final move is 100% identical to full Minimax.' },
        { label: 'Speedup', text: 'Reduces effective branching from O(b^d) toward O(b^(d/2)).' },
      ],
      examWriteup: [
        '1. Main Goal: To compute the EXACT same optimal move as standard Minimax while dramatically reducing the number of tree nodes evaluated.',
        '2. Complexity Gain: With good move ordering, time complexity drops from O(b^d) to O(b^(d/2)), allowing the AI to search twice as deep within the same time limit.',
      ],
      examTip: 'Mention the complexity improvement from O(b^d) to O(b^(d/2)) in best move ordering.',
      visualizerKey: 'u1-alphabeta',
    },
  ],
};
