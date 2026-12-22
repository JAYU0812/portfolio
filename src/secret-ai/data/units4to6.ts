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
        "Ans. Problem Characteristics for Selecting an AI Technique",
        "No single AI search algorithm works best for every problem. Analyzing 7 core problem characteristics helps an engineer choose the right AI technique:",
        "•  1. Is the Problem Decomposable? Can the problem be split into independent smaller sub-problems? Example: Symbolic math integration can be split into separate integrals; Blocks World has interacting subgoals so it cannot be split blindly.",
        "•  2. Can Solution Steps Be Ignored or Undone? Three types: (a) Ignorable (theorem proving—wrong steps can be ignored); (b) Recoverable (8-Puzzle—wrong moves can be undone via backtracking); (c) Irrecoverable (Chess—moves cannot be taken back, requiring look-ahead planning).",
        "•  3. Is the Universe Predictable? In certain worlds (8-Puzzle), every move has one fixed outcome; in uncertain worlds (Card games like Bridge/Poker), probabilities must be used.",
        "•  4. Is a Good Solution Absolute or Relative? In Any-Path problems (finding any valid proof), stop at the first answer; in Best-Path problems (Travelling Salesman / GPS shortest route), keep searching for the lowest-cost solution (using A*).",
        "•  5. Is the Solution a State or a Path? In Water Jug, we must report the sequence of pouring steps (path); in N-Queens or Natural Language Parsing, only the final configuration (state) matters.",
        "•  6. What is the Role of Knowledge? Chess needs little world knowledge (just rules), whereas medical diagnosis or newspaper understanding requires huge domain knowledge.",
        "•  7. Does the Task Require Interaction with a Person? Solitary problems (solving a math equation) need no user input; Conversational problems (medical advisor) interact step-by-step with humans."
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
        "Ans. 1. Hill Climbing Method",
        "Hill Climbing is a heuristic local search method that continuously moves in the direction of increasing value (better heuristic score) to find a peak (solution). It is like climbing a mountain in thick fog—you only look at the ground right around your feet and step uphill.",
        "•  Simple Hill Climbing: Checks neighbors one by one and moves to the very first neighbor that is better than the current state.",
        "•  Steepest-Ascent Hill Climbing: Evaluates all neighbors of the current state and moves to the single best one.",
        "2. Problems in Hill Climbing & Possible Solutions",
        "Problem | Detailed Explanation | Possible Solutions\n1. Local Maximum | The search reaches a small peak that is higher than all its immediate neighbors, but lower than the true highest peak (Global Maximum). | Backtrack to an earlier node and try a different path, or use Random-Restart Hill Climbing.\n2. Plateau | A flat region of the search space where all neighboring states have the exact same score—so the algorithm cannot tell which direction goes uphill. | Make a big random jump to a completely new region of the search space.\n3. Ridge | A narrow sloping crest where moving one step North/South/East/West goes downhill, even though moving diagonally goes uphill. | Apply multiple rules together (diagonal moves) or use Simulated Annealing."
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
        "Ans. A* Search Tree (Initial 3 Iterations)",
        "We use f(n) = g(n) + h(n), where g(n) = depth (moves from start) and h(n) = number of misplaced tiles (1–8) compared to Goal [1 2 3 / 8 _ 4 / 7 6 5]:",
        "•  Initial State (S0): Board [_ 1 2 / 3 4 5 / 6 7 8]. Comparing all 8 tiles with Goal shows all 8 tiles are out of place → g = 0, h = 8, f(S0) = 0 + 8 = 8.",
        "•  Iteration 1 (Expand S0): Blank can move Right or Down:• Move Right (S1): [1 _ 2 / 3 4 5 / 6 7 8] → Tile 1 is now in place → g = 1, h = 7, f = 8• Move Down (S2): [3 1 2 / _ 4 5 / 6 7 8] → 8 tiles misplaced → g = 1, h = 8, f = 9Since f(S1) = 8 < f(S2) = 9, we select S1 next.",
        "•  Iteration 2 (Expand S1): Blank can move Right or Down (avoiding going back to S0):• Move Right (S3): [1 2 _ / 3 4 5 / 6 7 8] → Tiles 1 & 2 are in place → g = 2, h = 6, f = 8• Move Down (S4): [1 4 2 / 3 _ 5 / 6 7 8] → Only tile 1 in place → g = 2, h = 7, f = 9Since f(S3) = 8 is lowest, we select S3 next.",
        "•  Iteration 3 (Expand S3): Blank moves Down:• Move Down (S5): [1 2 5 / 3 4 _ / 6 7 8] → Tiles 1 & 2 in place → g = 3, h = 6, f = 9.",
        "[_ 1 2 / 3 4 5 / 6 7 8]  (g=0, h=8, f=8)",
        "/                 \\",
        "Right (f=8)                   Down (f=9)",
        "[1 _ 2 / 3 4 5 / 6 7 8]     [3 1 2 / _ 4 5 / 6 7 8]",
        "/             \\",
        "Right (f=8)      Down (f=9)",
        "[1 2 _ / 3 4 5 / 6 7 8]  [1 4 2 / 3 _ 5 / 6 7 8]",
        "|",
        "Down (f=9)",
        "[1 2 5 / 3 4 _ / 6 7 8]"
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
        "Ans. 1. Forward Reasoning (Data-Driven)",
        "Forward Reasoning starts from known initial facts and repeatedly applies matching IF–THEN rules to derive new facts until the goal is reached.",
        "•  Example: Facts: 'Patient has fever' AND 'Patient has cough'. Rule: IF fever AND cough THEN flu. Result: System infers 'Patient has flu'."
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
        "Backward Reasoning starts from the target goal (hypothesis) and works backward through rules to check whether the required supporting facts are true in the knowledge base.",
        "•  Example: Goal: 'Does patient have flu?' → System checks rule IF fever AND cough THEN flu → Asks/checks if fever and cough are true → Both confirmed → Goal proved!"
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
        "Point | Forward Reasoning | Backward Reasoning\nStarting Point | Starts from available facts (Data-Driven). | Starts from the goal (Goal-Driven).\nDirection | Bottom-up (Facts → Conclusion). | Top-down (Goal → Facts).\nBest Used When | Many possible goals, few starting facts. | Specific goal to verify (e.g., Prolog, Diagnosis).",
        "2. What is Non-Monotonic Reasoning? Explain its different subtypes in brief.",
        "Ans. Non-Monotonic Reasoning & Subtypes",
        "In normal (monotonic) logic, adding new facts never cancels old conclusions. In Non-Monotonic Reasoning, adding new information can invalidate or change previously drawn conclusions—just like real-life human common sense.",
        "Example: Initially we conclude 'Tweety can fly' because Tweety is a bird. When we later learn 'Tweety is a penguin', we retract 'Tweety can fly'.",
        "Subtypes of Non-Monotonic Reasoning:",
        "•  1. Default Reasoning: Assumes standard default facts unless told otherwise (e.g., birds fly unless known to be flightless).",
        "•  2. Abductive Reasoning: Guesses the most likely explanation/cause from an observed effect (e.g., wet lawn → probably rained).",
        "•  3. Circumscription: Minimizes abnormal exceptions—assumes everything is normal unless explicitly stated abnormal.",
        "•  4. Truth Maintenance System (TMS): Tracks dependencies between beliefs and automatically removes outdated conclusions when contradictions occur.",
        "3. Define 'Certainty Factor'. How does it help in dealing with uncertainty in a rule-based system?",
        "Ans. Certainty Factor (CF) in Rule-Based Systems",
        "Certainty Factor (CF) is a numerical confidence score between -1 (definitely false) and +1 (definitely true), where 0 means completely unknown. It was introduced in the famous MYCIN medical expert system:",
        "CF = MB(H, E) − MD(H, E)   (Measure of Belief minus Measure of Disbelief)",
        "•  How It Deals with Uncertainty: In real life, rules are rarely 100% true. A rule like IF sore throat AND fever THEN strep throat (CF = 0.7) lets the system express partial belief.",
        "•  Combining Evidence: When multiple rules point to the same conclusion, their CFs are combined mathematically to give a single final confidence percentage—helping doctors or users rank the most likely diagnosis."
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
        "Ans. 1. Steps of Unification",
        "Unification finds variable substitutions to make two predicate expressions identical:",
        "•  Step 1: If both terms are identical constants or variables → succeed with empty substitution.",
        "•  Step 2: If one term is a variable X (not appearing inside the other term) → bind X to the other term.",
        "•  Step 3: If both are compound predicates → check that predicate names and number of arguments match, then recursively unify each pair of arguments left-to-right.",
        "2. Steps to Convert Predicate Logic WFFs to Clause Form (CNF)",
        "•  1. Eliminate Implications (→, ↔): Replace A → B with ~A v B.",
        "•  2. Move Negations (~) Inward: Apply De Morgan's laws (~(A ^ B) = ~A v ~B) so ~ sits only directly on predicates.",
        "•  3. Standardize Variables: Rename variables so each quantifier uses a unique variable name.",
        "•  4. Move Quantifiers Left & Eliminate ∃ (Skolemization): Replace existentially quantified variables (∃) with Skolem constants/functions.",
        "•  5. Drop Universal Quantifiers (∀): All remaining variables are assumed universally quantified.",
        "•  6. Convert to CNF & Split Clauses: Distribute OR (v) over AND (^), then break each AND part into separate clauses."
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
        "Ans. Step-by-Step Resolution Proof",
        "Axiom Clauses:",
        "1. ~Loves(Mary, x) v FootballStar(x)       2. ~Student(x) v Pass(x) v ~Play(x)",
        "3. Student(John)                           4. ~Student(x) v Study(x) v ~Pass(x)",
        "5. Play(x) v ~FootballStar(x)",
        "Negated Goal:  ~Study(John)  AND  Loves(Mary, John)",
        "•  Loves(Mary, John) + (1) → FootballStar(John) + (5) → Play(John)",
        "•  Play(John) + (2) + Student(John) (3) → Pass(John)",
        "•  ~Study(John) + Student(John) (3) + (4) → ~Pass(John)",
        "•  Pass(John) + ~Pass(John) → NIL (Contradiction!) → Hence Proved."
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
        "Ans. Min-Max Search Procedure",
        "Min-Max is a recursive search algorithm used in two-player deterministic games (like Chess and Tic-Tac-Toe). It assumes both players play optimally: MAX tries to maximize the score, while MIN tries to minimize it.",
        "•  Procedure: (1) Build the game tree down to terminal nodes; (2) Assign utility scores to leaves; (3) Propagate values bottom-up—MAX picks the maximum child, MIN picks the minimum child; (4) At the root, MAX chooses the move with the highest backed-up value.",
        "•  Example: Root A (MAX) has children B (MIN) and C (MIN). If B has leaves (3, 5), MIN chooses 3. If C has leaves (2, 9), MIN chooses 2. At Root A, MAX picks max(3, 2) = 3 (Move B)."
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
        "Ans. Perceptron Learning Algorithm",
        "A Perceptron is a single-layer artificial neuron used for binary classification. It takes inputs x₁, x₂, ..., xₙ, multiplies them by weights w₁, w₂, ..., wₙ, adds a bias b, and applies a step function.",
        "•  Step 1 (Initialize): Start with small random weights w and bias b, and choose a learning rate η (e.g., 0.1).",
        "•  Step 2 (Predict): For each training example, compute ŷ = 1 if (Σ wᵢxᵢ + b ≥ 0) else 0.",
        "•  Step 3 (Update Weights on Error): If prediction ŷ ≠ true target y, adjust weights: w_new = w_old + η · (y - ŷ) · x and b_new = b_old + η · (y - ŷ).",
        "•  Step 4 (Repeat): Repeat across all examples until the perceptron makes zero mistakes (converges)."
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
        "Ans. 1. Semantic Net & Partitioned Semantic Net",
        "Semantic Net: Represents knowledge as a graph of nodes (objects/concepts) and labeled arrows (relationships), supporting property inheritance. Example: Tweety —(is-a)→ Bird —(has)→ Wings.",
        "Partitioned Semantic Net: Divides a semantic net into enclosed boxes (spaces) to represent quantified statements like 'Every dog bites a mailman' (grouping variables inside a 'GS' general statement space).",
        "2. Frame (With Example)",
        "Frame: A structured record (like a class/object) that stores an object's attributes as Slots and Values:",
        "Frame: Student_Aryan",
        "is-a:       B.Tech_Student",
        "Branch:     Information Technology",
        "Semester:   7",
        "City:       Ahmedabad"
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
        "Ans. Hill Climbing: Simple vs Steepest-Ascent",
        "Hill Climbing is a greedy local search algorithm that keeps moving to neighboring states with better heuristic scores until no better neighbor exists.",
        "•  Simple Hill Climbing: Examines neighbors one by one and immediately moves to the first neighbor that improves upon the current state (fast per step).",
        "•  Steepest-Ascent Hill Climbing: Examines all neighbors of the current state first, and then moves to the single best neighbor with the highest score (takes better steps)."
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
        "Ans. Issues in Knowledge Representation",
        "•  1. Important Attributes: Identifying universal attributes like 'is-a' and 'has-part' that apply across domains.",
        "•  2. Relationships Among Attributes: Handling inverse links (parent/child) and single-value constraints.",
        "•  3. Granularity: Choosing the right level of detail—neither too vague nor overwhelmingly detailed.",
        "•  4. Representing Sets & Exceptions: Storing general group properties while allowing exceptions (e.g., penguins).",
        "•  5. Retrieving Right Knowledge: Efficiently finding relevant facts from a large knowledge base."
],
      examTip: 'Use concrete examples for each of the 5 issues.',
      visualizerKey: 'u5-krissues',
    },
    {
      id: 'u5-q11',
      number: 11,
      shortTitle: 'Dempster-Shafer Theory & Fuzzy Logic',
      question: 'Explain Dempster-Shafer Theory and Fuzzy Logic (College Syllabus Unit 5).',
      tags: ['Syllabus', 'Dempster-Shafer', 'Fuzzy Logic'],
      simpleMeaning:
        'Fuzzy Logic replaces strict True/False (1 or 0) with smooth degrees like 0.7 Warm. Dempster-Shafer Theory tracks an uncertainty interval [Belief, Plausibility] so AI can say "I don’t know yet" instead of guessing a single probability.',
      keyPoints: [
        { label: 'Fuzzy Membership μ', text: 'Maps values to [0, 1] (e.g., 24°C is 0.8 Warm and 0.2 Hot).' },
        { label: 'Dempster-Shafer', text: 'Uses [Bel(A), Pl(A)] where Pl(A) − Bel(A) = Ignorance.' },
        { label: 'Rule of Combination', text: 'Combines belief masses m1 and m2 from independent sources.' },
      ],
      examWriteup: [
        '1. Fuzzy Logic (Lotfi Zadeh): Classical logic is crisp (True=1, False=0). Fuzzy logic handles vague real-world terms ("Warm", "Tall", "Fast") using a membership function μ(x) ∈ [0, 1].',
        '2. Fuzzy System Steps: Fuzzification (crisp input → fuzzy sets) → Fuzzy IF-THEN Rules → Defuzzification (back to crisp output, e.g., AC fan speed).',
        '3. Dempster-Shafer Theory (DST): Generalizes Bayes’ Theorem by assigning probability mass m(A) to sets of hypotheses rather than singletons, producing an interval [Belief(A), Plausibility(A)].',
        '4. Belief vs Plausibility: Bel(A) = minimum direct support for A; Pl(A) = maximum possible support (1 − Bel(¬A)); Ignorance = Pl(A) − Bel(A). Independent evidence is merged via Dempster’s Rule of Combination.',
      ],
      examTip: 'Draw a Cold/Warm/Hot triangle graph for Fuzzy Logic and the [Bel, Pl] interval bar for Dempster-Shafer.',
      visualizerKey: 'u5-fuzzy',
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
        "Ans. 1. Simple Meaning of Game Playing in AI",
        "Game playing in AI means teaching a computer to play strategy games (like Chess, Tic-Tac-Toe, Checkers, or Go) by thinking ahead and choosing the best possible move to win against an opponent."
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
        "•  Normal AI Search: In normal problems (like finding the shortest road on Google Maps), nobody is trying to block you.",
        "•  Game Playing (Adversarial Search): In games, there is an opponent actively trying to make you lose! So the AI cannot just plan its own moves—it must constantly ask: “If I play here, what is the smartest counter-move my opponent will play?”"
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
        "•  1. Initial State: How the game starts (e.g., an empty 3×3 Tic-Tac-Toe board).",
        "•  2. Legal Moves (Rules): Which moves are allowed on each turn.",
        "•  3. Terminal (End) State: When the game finishes (Win, Loss, or Draw).",
        "•  4. Utility (Score): A number telling the AI whether an ending is good or bad (e.g., +1 for Win, 0 for Draw, -1 for Loss).",
        "Exam summary: Game playing in AI uses look-ahead search (such as Minimax and Alpha-Beta Pruning) on a game tree to pick the winning move while anticipating an opponent's best replies.",
        "2. Give examples of games that can be modeled using AI techniques.",
        "Ans. Classification & Examples of AI Games",
        "AI games are grouped into categories based on two simple questions: (1) Is there luck/dice involved? and (2) Can both players see the whole board?",
        "Type of Game | Simple Explanation | Examples\nDeterministic, Perfect Information | No luck/dice; both players see the entire board at all times. | Chess, Checkers, Tic-Tac-Toe, Go, Connect Four\nChance-Based (Stochastic), Perfect Info | Involves dice or luck, while the whole board is still visible to everyone. | Ludo, Backgammon, Monopoly\nImperfect Information (Hidden Info) | Some information is hidden from players (like opponents' cards). | Poker, Bridge, Uno, Scrabble\nReal-Time & Video Games | Fast-paced continuous worlds needing quick decisions and learning. | Pac-Man, Atari Games, StarCraft II, Dota 2",
        "Famous AI Game Milestones:",
        "•  Chess (Deep Blue, 1997): IBM's Deep Blue defeated World Chess Champion Garry Kasparov using Alpha-Beta Pruning.",
        "•  Go (AlphaGo, 2016): Google DeepMind's AlphaGo defeated champion Lee Sedol using Monte Carlo Tree Search and deep neural networks.",
        "3. Describe the structure of a game tree and explain its significance.",
        "Ans. 1. Structure of a Game Tree",
        "A game tree is a branching diagram that shows every possible move and counter-move in a game, from the starting board all the way down to the final endings.",
        "•  Root Node (Top): The starting or current board position (usually MAX's turn).",
        "•  Internal Nodes (Middle): Intermediate board positions. Levels alternate between MAX (AI's turn) and MIN (Opponent's turn).",
        "•  Branches / Edges (Lines): Legal moves that take the game from one board position to the next.",
        "•  Leaf / Terminal Nodes (Bottom): Game endings (Win, Loss, or Draw), each given a utility score.",
        "•  Ply: One ply means one move by one player (one level in the tree).",
        "[Start Board]          <-- Root Node (MAX's Turn)",
        "/     |     \\",
        "[Move 1] [Move 2] [Move 3] <-- Level 1 (MIN's Turn)",
        "/   \\     ...",
        "[Win] [Draw]                <-- Leaf / Terminal Nodes (Scores)",
        "2. Significance (Why a Game Tree is Useful)",
        "•  1. Thinking Ahead: Lets the AI see all future consequences of a move before actually playing it.",
        "•  2. Modeling the Opponent: Explicitly includes the opponent's (MIN's) turns so the AI never falls into an obvious trap.",
        "•  3. Base for Algorithms: Search methods like Minimax and Alpha-Beta Pruning run directly on the game tree.",
        "•  4. Measuring Difficulty: Shows how hard a game is using branching factor (b) and depth (d), where total nodes ≈ b^d."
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
        "Ans. Single-Agent vs Multi-Agent Search Problems",
        "In AI, search problems depend on how many decision-makers (agents) are acting in the environment:",
        "Point | Single-Agent Search | Multi-Agent Search\nNumber of Players | Only ONE agent solves the problem alone. | TWO or more agents act in the same world.\nEnvironment | Calm and predictable; nothing changes unless the agent moves. | Competitive or cooperative; other agents change the world too.\nMain Goal | Find the shortest/cheapest path to the goal. | Win or maximize score while blocking/reacting to opponents.\nUncertainty | No opponent surprises; outcomes are known. | High uncertainty because opponent's next move must be predicted.\nAlgorithms Used | BFS, DFS, A*, Hill Climbing | Minimax, Alpha-Beta Pruning, Expectiminimax\nExamples | 8-Puzzle, Water Jug, Maze, GPS Route. | Chess, Tic-Tac-Toe, Checkers, Poker.",
        "Easy way to remember: Single-Agent = You vs. Puzzle  |  Multi-Agent = You vs. Opponent."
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
        "Ans. 1. What is the Minimax Algorithm?",
        "Minimax is a classic decision-making algorithm used in two-player games (like Tic-Tac-Toe and Chess). It assumes both players play their very best: MAX (the AI) tries to get the highest score, while MIN (the opponent) tries to force the lowest score.",
        "2. How Minimax Works (Step-by-Step)",
        "•  Step 1 – Build the Game Tree: Expand possible moves down to the end states (or a fixed depth limit).",
        "•  Step 2 – Score the Endings: Assign a utility score to every bottom leaf node (e.g., +1 Win, 0 Draw, -1 Loss).",
        "•  Step 3 – Pass Scores Upward (Bottom-Up): Work backward from the bottom to the top:",
        "o  At MIN's turn, pick the smallest (minimum) score among its children.",
        "o  At MAX's turn, pick the largest (maximum) score among its children.",
        "•  Step 4 – Make the Best Move: At the top root node, MAX chooses the move leading to the child with the highest backed-up score.",
        "Complexity: Time = O(b^m)  |  Space = O(b·m) (b = choices per turn, m = max depth)."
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
        "Ans. Meaning of Maximizer (MAX Player)",
        "In Minimax, the maximizer (MAX) refers to our AI player (usually the first player) whose goal is to get the highest possible score.",
        "•  Always Picks the Highest Value: At every MAX node in the tree, it looks at all possible moves and selects MAX(child_1, child_2, ..., child_k).",
        "•  Higher Score = Better for AI: For example, +1 means MAX wins, 0 means Draw, and -1 means MAX loses.",
        "•  Tracks Alpha (α): In Alpha-Beta Pruning, the maximizer maintains alpha (α), which is the best (highest) guaranteed score MAX has already found."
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
        "Ans. Purpose of the Minimax Procedure",
        "The main purpose of Minimax is to find the safest and smartest move for the AI by minimizing the worst-case damage the opponent can cause.",
        "•  1. Best Guaranteed Outcome: Even if the opponent plays perfectly and tries to hurt us as much as possible, Minimax guarantees the best possible result.",
        "•  2. Passes Future Scores Back to Present: Brings final end-game scores from the bottom of the tree all the way back to the current board so the AI knows which move to play right now.",
        "•  3. Solves Finite Games: Guarantees finding a winning or drawing strategy in simple games like Tic-Tac-Toe."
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
        "Ans. Concept of Utility Values",
        "A utility value (also called a payoff score) is simply a number given to each game ending to tell the AI how good or bad that ending is from MAX's point of view.",
        "Standard Utility Scores (Zero-Sum Games):",
        "•  +1 (or +10): MAX wins (best outcome).",
        "•  0: Game ends in a Draw / Tie (neutral outcome).",
        "•  -1 (or -10): MIN wins / MAX loses (worst outcome).",
        "Why Utility Values Matter: Computers cannot compare words like 'Good' or 'Bad' easily—numbers let Minimax use MAX() and MIN() mathematically. For huge games like Chess where the end is too far away, a heuristic evaluation function estimates the utility score of middle-game boards (e.g., by counting chess pieces)."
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
        "Ans. 1. What is Alpha-Beta Pruning?",
        "Alpha-Beta Pruning is a speed-up trick for Minimax that skips (cuts off) useless branches of the game tree that cannot change the final move—giving the exact same optimal answer as Minimax while checking far fewer nodes.",
        "2. Alpha (α) and Beta (β) Bounds",
        "•  α (Alpha): The best (highest) score MAX has found so far along the path (starts at -∞).",
        "•  β (Beta): The best (lowest) score MIN has found so far along the path (starts at +∞).",
        "3. When Does Pruning Happen? (α ≥ β)",
        "•  Beta Cutoff (at MIN node): If MIN finds a value ≤ α, MAX will never choose this path anyway because MAX already has a better option (α) elsewhere—so stop checking!",
        "•  Alpha Cutoff (at MAX node): If MAX finds a value ≥ β, MIN will never let the game come here because MIN already has a lower option (β)—so stop checking!",
        "Speed Benefit: In the best case, time drops from O(b^m) to O(b^(m/2)), letting the AI look twice as deep in the same time."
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
        "Ans. Why It Is Called “Pruning”",
        "In gardening, pruning means trimming or cutting off unwanted branches of a tree so the tree stays healthy and neat.",
        "•  Same Idea in AI: Our search space is shaped like a game tree with roots and branches.",
        "•  Cutting Useless Subtrees: Whenever α ≥ β, the algorithm stops exploring the remaining child branches of a node because they can never beat the best move already found.",
        "•  Result: Those skipped branches are metaphorically “pruned” (cut away), saving huge amounts of time and memory."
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
        "Ans. Main Goal of Alpha-Beta Pruning",
        "The main goal of Alpha-Beta Pruning is to make Minimax much faster by evaluating far fewer game tree nodes, while still guaranteeing the exact same best move as standard Minimax.",
        "•  1. Avoid Wasted Work: Never wastes time checking moves that are already provably worse.",
        "•  2. Look Deeper in Less Time: By cutting the effective branching factor in half in the best case, an AI (like a Chess engine) can search twice as many moves ahead.",
        "•  3. Zero Loss in Accuracy: Unlike rough guesses, Alpha-Beta Pruning is 100% exact—it never sacrifices correctness for speed."
],
      examTip: 'Mention the complexity improvement from O(b^d) to O(b^(d/2)) in best move ordering.',
      visualizerKey: 'u1-alphabeta',
    },
    {
      id: 'u6-q12',
      number: 12,
      shortTitle: 'Iterative Deepening & Minimax Refinements',
      question: 'Explain Iterative Deepening and Refinements in Game Playing (College Syllabus Unit 6).',
      tags: ['Syllabus', 'Iterative Deepening', 'Horizon Effect'],
      simpleMeaning:
        'Iterative Deepening searches depth 1, then 2, then 3 so if the chess clock runs out, the AI already has a solid move ready! Refinements like Quiescence Search stop the AI from quitting right in the middle of a piece capture.',
      keyPoints: [
        { label: 'Iterative Deepening', text: 'Run Alpha-Beta at depth 1, 2, 3... using prior best moves to order nodes.' },
        { label: 'Quiescence Search', text: 'Keep searching past cutoff on noisy/capture moves to avoid the Horizon Effect.' },
        { label: 'Book Moves & Secondary Search', text: 'Pre-stored opening/endgame tables + deeper check on chosen move.' },
      ],
      examWriteup: [
        '1. Iterative Deepening (Anytime Search): Instead of guessing a fixed depth d, run Alpha-Beta at depth 1, then 2, then 3, until time expires. Bonus: move ordering from depth d−1 makes Alpha-Beta prune much faster at depth d.',
        '2. Waiting for Quiescence (Horizon Effect): Stopping at a fixed depth during a capture exchange gives a false score. Quiescence search continues expanding capture/check moves until the board is "quiet".',
        '3. Secondary Search: After choosing the best move, search that specific line a couple of plies deeper to double-check for hidden traps.',
        '4. Book Moves: Store precomputed grandmaster opening and endgame moves in a lookup table to save search time.',
      ],
      examTip: 'Always define the "Horizon Effect" and how Quiescence Search fixes it.',
      visualizerKey: 'u6-refinements',
    },
  ],
};
