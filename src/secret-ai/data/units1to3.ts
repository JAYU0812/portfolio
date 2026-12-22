import type { UnitMeta } from './types';

export const UNIT_1: UnitMeta = {
  unitNumber: 1,
  title: 'Unit 1: Introduction to AI',
  subtitle: 'State Space, Search, Game Trees & AI Domains',
  accentColor: 'indigo',
  topics: [
    {
      id: 'u1-q1',
      number: 1,
      shortTitle: 'State Space & Water Jug Problem',
      question:
        'What do you mean by state space representation of a problem? Illustrate how you can represent the water jug problem (4-liter and 3-liter jugs, target: 2 liters in 4L jug).',
      tags: ['State Space', 'Water Jug', 'Production Rules'],
      simpleMeaning:
        'State Space is the map of all possible situations a problem can be in. In the Water Jug problem, each state is just (x, y) showing how much water is in the 4L jug and 3L jug, and rules let us fill, empty, or pour until we hit (2, 0).',
      keyPoints: [
        { label: 'State (x, y)', text: 'x = water in 4L jug (0..4), y = water in 3L jug (0..3).' },
        { label: 'Start & Goal', text: 'Initial state = (0, 0); Goal state = (2, y) where y is any amount.' },
        { label: 'Operators', text: 'Fill 4L, Fill 3L, Empty 4L, Empty 3L, Pour 3L→4L, Pour 4L→3L.' },
        { label: 'Solution Path', text: '(0,0) → (0,3) → (3,0) → (3,3) → (4,2) → (0,2) → (2,0).' },
      ],
      examWriteup: [
        "Ans. 1. State Space Representation",
        "State space representation is a way to describe an AI problem as a map of all possible situations (states) and the legal rules/actions to move from one situation to another until we reach our goal. It has four parts:",
        "•  1. State Space: All possible situations of the problem.",
        "•  2. Initial State: Where we start.",
        "•  3. Goal State: Where we want to end up.",
        "•  4. Operators (Rules): Legal moves that change one state into another."
],
      examTip: 'Always write the state tuple definition, start/goal states, production rules table, and the 6-step trace to (2, 0).',
      visualizerKey: 'u1-waterjug',
    },
    {
      id: 'u1-q2',
      number: 2,
      shortTitle: 'Plateau Problem & Knowledge Types',
      question:
        '(1) What is the plateau problem in hill climbing and how can it be solved? (2) Differentiate between declarative and procedural knowledge.',
      tags: ['Hill Climbing', 'Plateau', 'Knowledge Types'],
      simpleMeaning:
        'A Plateau is a flat area on a hill where every neighbor has the exact same score, so Hill Climbing does not know which way to step. Declarative knowledge is "knowing WHAT" (facts), while Procedural knowledge is "knowing HOW" (steps/code).',
      keyPoints: [
        { label: 'Plateau Cause', text: 'Evaluation function gives identical values across a flat region.' },
        { label: 'Plateau Fix', text: 'Take a big jump (multiple random steps) to land on a different slope.' },
        { label: 'Declarative', text: 'Static facts/rules (e.g., "Paris is capital of France"); easy to update.' },
        { label: 'Procedural', text: 'Executable steps/algorithms (e.g., how to sort); fast to run, harder to modify.' },
      ],
      examWriteup: [
        "We have a 4-liter jug and a 3-liter jug with no measuring marks, and a water tap. Let (x, y) represent the water inside them, where x = water in 4L jug (0 ≤ x ≤ 4) and y = water in 3L jug (0 ≤ y ≤ 3).Initial State: (0, 0)  |  Goal State: (2, n) where n can be any valid amount (0–3) in the 3L jug.",
        "No. | Current State | Next State | Action / Rule\n1 | (x, y), x < 4 | (4, y) | Fill 4-L jug completely\n2 | (x, y), y < 3 | (x, 3) | Fill 3-L jug completely\n3 | (x, y), x > 0 | (0, y) | Empty 4-L jug\n4 | (x, y), y > 0 | (x, 0) | Empty 3-L jug\n5 | x + y ≥ 4, y > 0 | (4, y - (4 - x)) | Pour from 3-L into 4-L until 4-L is full\n6 | x + y ≤ 4, y > 0 | (x + y, 0) | Pour all water from 3-L into 4-L",
        "Solution Path: (0, 0) → (0, 3) [Fill 3L] → (3, 0) [Pour 3L→4L] → (3, 3) [Fill 3L] → (4, 2) [Pour 3L→4L until 4L full; 2L left in 3L] → (0, 2) [Empty 4L] → (2, 0) [Pour 2L from 3L→4L]. Goal (2, 0) achieved!",
        "2. Answer the following: (1) What is the plateau problem in hill climbing and how can it be solved? (2) Differentiate between declarative and procedural knowledge. (3) What is admissibility of an algorithm? Is A* admissible? When?",
        "Ans. (1) Plateau Problem in Hill Climbing & Solutions",
        "A plateau is a flat region in the search space where all neighboring states have the exact same score. Because every step looks equally good, Hill Climbing cannot tell which direction goes uphill and gets stuck.",
        "•  Solutions: (1) Backtrack to an earlier promising node; (2) Make a big random jump to a new area; or (3) Use Simulated Annealing (allowing occasional downhill moves).",
        "(2) Declarative vs Procedural Knowledge",
        "Declarative Knowledge (WHAT) | Procedural Knowledge (HOW)\nStates facts about what is true or false. | Describes step-by-step how to do something.\nDoes not include instructions on how to use it. | Control instructions are built inside the knowledge.\nExample: 'A car has four tyres.' | Example: 'How to drive a car.'",
        "(3) Admissibility & Is A* Admissible?",
        "An algorithm is admissible if it is guaranteed to always find the shortest (lowest-cost) optimal path to the goal. Yes, A* is admissible when its heuristic h(n) never overestimates the true remaining cost to the goal (i.e., 0 ≤ h(n) ≤ h*(n))."
],
      examTip: 'Draw a flat-topped hill diagram for Plateau and a 4-row comparison table for Declarative vs Procedural.',
      visualizerKey: 'u1-plateau',
    },
    {
      id: 'u1-q3',
      number: 3,
      shortTitle: 'Minimax & Alpha-Beta Pruning',
      question:
        'Applying Minimax search to a game tree, show the backed-up values, the move chosen by MAX, and which nodes are pruned by Alpha-Beta pruning.',
      tags: ['Minimax', 'Alpha-Beta', 'Game Tree'],
      simpleMeaning:
        'Minimax finds the best move assuming the opponent plays smartly. Alpha-Beta pruning speeds it up by cutting off branches that cannot possibly beat a move already found.',
      keyPoints: [
        { label: 'Alpha (α)', text: 'Best (highest) value MAX can guarantee so far (starts at -∞).' },
        { label: 'Beta (β)', text: 'Best (lowest) value MIN can guarantee so far (starts at +∞).' },
        { label: 'Pruning Rule', text: 'Stop exploring a branch whenever α ≥ β.' },
        { label: 'Benefit', text: 'Gives the exact same result as Minimax while visiting far fewer nodes.' },
      ],
      examWriteup: [
        "Ans. Minimax & Alpha-Beta Pruning on Fig. 1 Game Tree",
        "Tree structure: Root A (MAX) → B (MIN) [D=3, E=5] and C (MIN) [F (MIN) → (I(MAX) → K=0, L=7) and J=5; G (MAX) → M=7, N=8; H=4].",
        "1. Minimax Backed-Up Values (Bottom-Up):",
        "•  Node I (MAX): max(0, 7) = 7",
        "•  Node F (MIN): min(I=7, J=5) = 5",
        "•  Node G (MAX): max(M=7, N=8) = 8",
        "•  Node B (MIN): min(D=3, E=5) = 3",
        "•  Node C (MIN): min(F=5, G=8, H=4) = 4",
        "•  Root A (MAX): max(B=3, C=4) = 4 → MAX chooses move C.",
        "2. Alpha-Beta Pruning (Left to Right):",
        "•  Explore B: Visit D=3, E=5 → B = min(3, 5) = 3 → At Root A: α = 3.",
        "•  Explore C → F: Visit I (K=0, L=7 → I=7) and J=5 → F = min(7, 5) = 5 → At C: β = 5.",
        "•  Explore G: Visit M = 7. Now at MAX node G, 7 ≥ β (5) — C already guarantees ≤ 5, so C will never pick G! Node N (= 8) is PRUNED (not visited).",
        "•  Explore H: Visit H = 4 → C = min(5, 7, 4) = 4 → A = max(3, 4) = 4 → MAX still chooses C."
],
      examTip: 'Show α and β values at each node during left-to-right DFS and clearly mark pruned edges with a cut.',
      visualizerKey: 'u1-alphabeta',
    },
    {
      id: 'u1-q4',
      number: 4,
      shortTitle: 'Task Domains of AI',
      question: 'Define and discuss different task domains of Artificial Intelligence.',
      tags: ['AI Domains', 'Mundane', 'Formal', 'Expert'],
      simpleMeaning:
        'AI tasks fall into three buckets: Mundane (everyday skills like seeing/speaking), Formal (games & math), and Expert (specialized jobs like medical diagnosis).',
      keyPoints: [
        { label: 'Mundane Tasks', text: 'Perception (Vision, Speech), NLP, Commonsense reasoning, Robotics.' },
        { label: 'Formal Tasks', text: 'Games (Chess, Checkers), Mathematics (Logic, Geometry, Calculus).' },
        { label: 'Expert Tasks', text: 'Engineering design, Medical diagnosis, Financial analysis, Scientific discovery.' },
        { label: 'AI Paradox', text: 'Mundane tasks are actually harder for computers than Formal/Expert tasks.' },
      ],
      examWriteup: [
        "Ans. Task Domains of Artificial Intelligence",
        "Task Domain | Simple Meaning | Examples\n1. Mundane Tasks | Everyday human skills learned naturally from birth (hardest for computers because they need huge common sense). | Vision, Speech, Natural Language (NLP), Planning, Robotics.\n2. Formal Tasks | Tasks with clear, strict mathematical or game rules. | Chess, Checkers, Go, Geometry, Logic, Integration.\n3. Expert Tasks | Specialized professional jobs requiring expert training. | Medical Diagnosis, Engineering Design, Financial Analysis."
],
      examTip: 'Group your answer under the 3 clear headings (Mundane, Formal, Expert) with 3–4 bullet examples each.',
      visualizerKey: 'u1-domains',
    },
    {
      id: 'u1-q5',
      number: 5,
      shortTitle: 'AI Definition & Problem Characteristics',
      question: 'Define AI and explain the characteristics of an AI problem.',
      tags: ['AI Basics', 'Characteristics', 'Heuristics'],
      simpleMeaning:
        'AI is building machines that perform tasks requiring human intelligence. Before picking an AI method, we check 7 traits of the problem—like whether it splits into subproblems or if steps can be undone.',
      keyPoints: [
        { label: 'Decomposable?', text: 'Can the problem be broken into independent smaller subproblems?' },
        { label: 'Recoverable?', text: 'Can we undo a wrong step (e.g., 8-puzzle) or not (e.g., Chess)?' },
        { label: 'Predictable?', text: 'Do actions have guaranteed outcomes or uncertain outcomes?' },
        { label: 'Good Solution?', text: 'Do we need ANY valid path or the absolute BEST path?' },
      ],
      examWriteup: [
        "Ans. 1. Definition of Artificial Intelligence",
        "Artificial Intelligence (AI) is the science and engineering of making intelligent machines and computer programs that can do tasks which, at the moment, humans do better (such as reasoning, learning, seeing, and problem solving).",
        "2. Characteristics of AI Problems",
        "•  1. Huge Search Space: AI problems have millions of possible paths (e.g., Chess), so smart search is needed instead of checking everything.",
        "•  2. Require Knowledge: Intelligence needs large amounts of real-world knowledge that is often messy and constantly changing.",
        "•  3. Knowledge Representation Matters: Facts must be stored cleanly so the AI can generalize across similar situations.",
        "•  4. No Single Method Solves Everything: Different AI problems require different strategies (search, logic, probability, or neural networks).",
        "•  5. Different Solution Types: Some problems need the step-by-step path (Water Jug), while others only need the final state (N-Queens).",
        "•  6. Human Interaction May Be Needed: Solitary problems (puzzles) vs. Conversational problems (medical chatbots)."
],
      examTip: 'List Rich & Knight’s 7 problem characteristics with one quick example per characteristic.',
      visualizerKey: 'u4-characteristics',
    },
  ],
};

export const UNIT_2: UnitMeta = {
  unitNumber: 2,
  title: 'Unit 2: Problem Solving & Reasoning',
  subtitle: 'AND-OR Graphs, Goal Stack, CSP & Bayesian Networks',
  accentColor: 'emerald',
  topics: [
    {
      id: 'u2-q1',
      number: 1,
      shortTitle: 'Non-Optimal Minimax & AND-OR Graphs',
      question:
        '(1) "Minimax is not good when opponent is not playing optimally." Justify with example. (2) Explain AND-OR graphs.',
      tags: ['Minimax', 'AND-OR Graph', 'Problem Reduction'],
      simpleMeaning:
        'Minimax assumes the opponent is a genius; if the opponent makes silly mistakes, Minimax may miss an even bigger trap/win. AND-OR graphs model problems where some steps give choices (OR) and others require solving ALL parts together (AND).',
      keyPoints: [
        { label: 'Minimax Weakness', text: 'Assumes worst-case opponent; plays overly defensive against weak players.' },
        { label: 'OR Node', text: 'Solve ANY ONE child branch to succeed (alternative choices).' },
        { label: 'AND Node', text: 'Must solve ALL connected child branches (marked with a curved arc).' },
        { label: 'Use Case', text: 'Used in AO* search for problem decomposition & theorem proving.' },
      ],
      examWriteup: [
        "Ans. (1) Why Minimax Is Not Good Against a Non-Optimal Opponent",
        "Minimax always assumes the opponent is a genius who will play their absolute best (worst-case for us) move. Because of this overly cautious assumption, Minimax may miss an easy, higher-scoring win against a human or beginner who makes mistakes.",
        "•  Simple Example: Suppose Move A gives MAX a safe +2, while Move B gives MAX +10 if MIN makes a mistake, or +1 if MIN plays perfectly. Minimax always picks Move A (+2) and refuses Move B, even if we know the opponent is a beginner who almost always makes that mistake!",
        "(2) AND–OR Graphs",
        "An AND–OR graph represents problems that can be solved by breaking them into OR choices (pick any one option) and AND sub-problems (must solve all of them together, marked by an arc across the branches). Example: To get a TV, Steal TV (OR) Buy TV; to Buy TV, you must Earn Money AND Go to Store.",
        "(3) Semantic Net: 'Sita gave the pearl garland to Hanuman'",
        "[Event_1] --(instance-of)--> [Give]",
        "|--(agent)---------> [Sita]",
        "|--(recipient)-----> [Hanuman]",
        "|--(object)--------> [Garland_1] --(made-of)--> [Pearl]"
],
      examTip: 'Draw a simple AND-OR graph showing the curved arc across AND branches.',
      visualizerKey: 'u2-andor',
    },
    {
      id: 'u2-q2',
      number: 2,
      shortTitle: 'Goal Stack Planning',
      question: 'Explain Goal Stack Planning using a suitable example.',
      tags: ['Planning', 'Goal Stack', 'Blocks World'],
      simpleMeaning:
        'Goal Stack Planning uses a LIFO stack to break a big goal into smaller subgoals, checks what preconditions are needed, and pops actions into the final plan.',
      keyPoints: [
        { label: 'Single Stack', text: 'Holds compound goals, individual subgoals, and operators.' },
        { label: 'STRIPS Operators', text: 'Each action has Preconditions, Add List, and Delete List.' },
        { label: 'Top of Stack', text: 'If top is a satisfied goal → pop it. If unsatisfied → push action + preconditions.' },
        { label: 'Linear Nature', text: 'Solves one subgoal completely before moving to the next.' },
      ],
      examWriteup: [
        "Ans. Goal Stack Planning (STRIPS)",
        "Goal Stack Planning is a classic linear planning method that uses a single LIFO stack to hold goals, subgoals, and actions, solving them one by one from top to bottom.",
        "•  How It Works:",
        "(1) Push the compound goal and its subgoals onto the stack;",
        "(2) If top subgoal is already true in current state, pop it;",
        "(3) If false, push an action that achieves it along with that action's preconditions;",
        "(4) When an action reaches the top, execute it and update the current world state.",
        "•  Example (Blocks World):",
        "Initial: ON(B, A), ONTABLE(A), ONTABLE(C).",
        "Goal: ON(A, B) ∧ ON(B, C).",
        "To satisfy ON(B, C), the planner pushes STACK(B, C) and its preconditions HOLDING(B), CLEAR(C) → executes UNSTACK(B, A) → STACK(B, C) → PICKUP(A) → STACK(A, B)."
],
      examTip: 'Walk through a 2-block example (e.g., ON(A, B)) showing stack push/pop at each step.',
      visualizerKey: 'u2-goalstack',
    },
    {
      id: 'u2-q3',
      number: 3,
      shortTitle: 'Abduction, Prolog Chaining & Uncertainty',
      question:
        '(1) Explain Abductive Reasoning. (2) Justify that Prolog uses backward chaining. (3) Describe any one certainty/uncertainty method.',
      tags: ['Abduction', 'Backward Chaining', 'Uncertainty'],
      simpleMeaning:
        'Abductive reasoning guesses the most likely cause from an observation (Grass is wet → maybe it rained). Prolog starts from your Goal query and works backward to facts. Certainty Factors measure rule confidence from -1 to +1.',
      keyPoints: [
        { label: 'Abduction', text: 'Given "A → B" and observing B, infer A as a plausible explanation.' },
        { label: 'Prolog Chaining', text: 'Starts from query ?- mortal(socrates) and matches rule heads backward.' },
        { label: 'Uncertainty', text: 'Handled via Certainty Factors (CF = MB - MD), Fuzzy Logic, or Bayes.' },
      ],
      examWriteup: [
        "Ans. (1) Abductive Reasoning (With Example)",
        "Abductive Reasoning means guessing the most likely cause from an observed result (working backward from effect to possible cause, even though it isn't 100% certain). Example: Rule: 'If it rains, the grass gets wet.' Observation: 'The grass is wet.' Abduction guesses: 'It probably rained' (though a sprinkler could also be the cause).",
        "(2) How Prolog Uses Backward Chaining (With Example)",
        "Prolog starts from the user's query (goal) and works backward through matching rules until it reaches known facts:",
        "Fact: human(socrates).     Rule: mortal(X) :- human(X).",
        "Query: ?- mortal(socrates).",
        "Prolog starts at the goal mortal(socrates) → looks up the rule and creates subgoal human(socrates) → matches the fact human(socrates) → answers true!",
        "(3) Conflict Resolution in Rule-Based Systems",
        "When multiple IF–THEN rules match the current facts at the same time (a conflict set), conflict resolution decides which rule fires first. Specificity (Most Specific Rule First): If Rule 1 says 'IF bird THEN flies' and Rule 2 says 'IF bird AND penguin THEN does not fly', the system picks Rule 2 because it has more specific conditions."
],
      examTip: 'Contrast Deduction (A, A→B ⊢ B) vs Abduction (B, A→B ⊢ maybe A) clearly.',
      visualizerKey: 'u2-reasoning3',
    },
    {
      id: 'u2-q4',
      number: 4,
      shortTitle: 'CSP & Constraint Propagation',
      question:
        'What do you mean by Constraint Satisfaction Problems (CSP)? Explain Constraint Propagation algorithm using a suitable example.',
      tags: ['CSP', 'Map Coloring', 'Constraint Propagation'],
      simpleMeaning:
        'A CSP assigns values to variables without breaking rules—like coloring a map so no two touching states share a color. Constraint Propagation shrinks choices early by removing impossible colors from neighbors.',
      keyPoints: [
        { label: '3 Components', text: 'Variables (X), Domains (D), and Constraints (C).' },
        { label: 'Propagation', text: 'When one variable is assigned, remove conflicting values from neighbors.' },
        { label: 'Arc Consistency', text: 'Ensures every value in X’s domain has a valid partner in Y’s domain.' },
        { label: 'Benefit', text: 'Detects dead-ends early and slashes backtracking search.' },
      ],
      examWriteup: [
        "Ans. 1. Constraint Satisfaction Problems (CSP)",
        "A Constraint Satisfaction Problem (CSP) is a problem where we must assign values to a set of Variables (X) from their allowed Domains (D) without breaking any Constraints / Rules (C). Examples: Sudoku, Map Coloring, N-Queens.",
        "2. Constraint Propagation Algorithm (With Map Coloring Example)",
        "Constraint Propagation shrinks the allowed choices (domains) of neighboring variables before/during search so invalid paths are removed early (e.g., Arc Consistency / AC-3).",
        "•  Example (Map Coloring): Suppose Regions A, B, C are neighbors and can be colored {Red, Green, Blue}, with the rule that neighbors cannot have the same color. If we color A = Red, constraint propagation immediately deletes Red from B and C's domains, leaving only {Green, Blue} for both—dramatically shrinking the search!"
],
      examTip: 'Use a 3-region Map Coloring example (WA, NT, SA with Red/Green/Blue) to show domain shrinking.',
      visualizerKey: 'u2-csp',
    },
    {
      id: 'u2-q5',
      number: 5,
      shortTitle: 'Bayesian Networks',
      question: 'Explain Bayesian Networks with an example.',
      tags: ['Bayesian Network', 'DAG', 'Probability'],
      simpleMeaning:
        'A Bayesian Network is a cause-and-effect arrow diagram where each node has a probability table. When you observe new evidence (like John calling), probabilities across the network update.',
      keyPoints: [
        { label: 'DAG Structure', text: 'Directed Acyclic Graph: nodes = random variables, edges = causal links.' },
        { label: 'CPT', text: 'Conditional Probability Table at each node: P(Node | Parents).' },
        { label: 'Independence', text: 'Each node is conditionally independent of non-descendants given its parents.' },
        { label: 'Example', text: 'Burglary & Earthquake → Alarm → JohnCalls & MaryCalls.' },
      ],
      examWriteup: [
        "Ans. Bayesian Networks (With Example)",
        "A Bayesian Network (Belief Network) is a directed acyclic graph (DAG) that represents uncertain knowledge using probabilities: Nodes represent variables, Arrows show cause-and-effect, and each node has a Conditional Probability Table (CPT).",
        "[Burglary]       [Earthquake]",
        "\\               /",
        "v             v",
        "[Alarm]  --->  [JohnCalls]",
        "•  Example: An Alarm can be triggered by a Burglary or an Earthquake, and if the Alarm rings, John might call you. Using the CPTs and Bayes' theorem, if John calls, we can calculate the exact probability that a Burglary actually happened!"
],
      examTip: 'Draw the classic 5-node Burglary-Alarm DAG with a small CPT table.',
      visualizerKey: 'u2-bayes',
    },
  ],
};

export const UNIT_3: UnitMeta = {
  unitNumber: 3,
  title: 'Unit 3: Knowledge Representation & Search',
  subtitle: 'BFS/DFS, A*, AO*, Cryptarithmetic & Resolution',
  accentColor: 'violet',
  topics: [
    {
      id: 'u3-q1',
      number: 1,
      shortTitle: 'Issues in Knowledge Representation',
      question: 'Explain the different issues in Knowledge Representation.',
      tags: ['KR Issues', 'Granularity', 'Inheritance'],
      simpleMeaning:
        'Before storing knowledge in AI, we must decide what details matter, how detailed facts should be, how to handle exceptions (like penguins), and how to find facts quickly.',
      keyPoints: [
        { label: 'Important Attributes', text: 'Pick properties relevant to the task, ignore noise.' },
        { label: 'Relationships', text: 'Capture links like is-a and part-of for inheritance.' },
        { label: 'Granularity', text: 'Choose right level of detail (not too vague, not too tiny).' },
        { label: 'Sets & Exceptions', text: 'Handle general rules plus exceptions (Birds fly vs Penguins).' },
      ],
      examWriteup: [
        "Ans. 1. What is Knowledge Representation (KR)?",
        "Knowledge Representation (KR) is the way an AI system stores real-world facts, rules, and relationships in computer memory so it can reason and solve problems intelligently. When designing a KR system, several important issues arise:",
        "•  1. Important Attributes: Deciding which properties of an object are essential to store. Some attributes like 'is-a' (type) and 'has-part' are universally useful across almost all domains (e.g., for a Car: wheels, engine, fuel type).",
        "•  2. Relationships Among Attributes: Properties of objects often depend on each other (such as inverse relationships like 'Parent of' ↔ 'Child of', or single-valued constraints like a person having only one height at a time).",
        "•  3. Choosing the Granularity (Level of Detail): How detailed should the stored facts be? If facts are too high-level, the system misses important details; if too low-level/detailed, reasoning becomes slow and requires too much memory. Example: Saying 'John hit Bill' vs. breaking it down into muscle movements.",
        "•  4. Representing Sets of Objects & Exceptions: It is much easier to store general rules for a whole set (e.g., 'All birds can fly') rather than repeating it for every bird—while still handling exceptions (e.g., 'Penguins are birds that cannot fly').",
        "•  5. Finding the Right Structure / Knowledge: When the knowledge base is huge, the system must quickly find and retrieve only the relevant facts needed to solve the current problem without getting lost."
],
      examTip: 'Cover all 5 standard Rich & Knight KR issues with 1 real example each.',
      visualizerKey: 'u5-krissues',
    },
    {
      id: 'u3-q2',
      number: 2,
      shortTitle: 'Cryptarithmetic: DONALD + GERALD = ROBERT',
      question: 'Solve the Cryptarithmetic problem: DONALD + GERALD = ROBERT.',
      tags: ['Cryptarithmetic', 'CSP', 'Backtracking'],
      simpleMeaning:
        'Each letter stands for a unique digit 0–9. By checking column sums and carries from right to left (D+D=T, etc.), we deduce the exact digit for every letter.',
      keyPoints: [
        { label: 'Given Hint/Rule', text: 'D=5 makes T=0 (5+5=10, carry 1) and O+E=O forces E=9.' },
        { label: 'Unique Mapping', text: 'D=5, O=2, N=6, A=4, L=8, G=1, E=9, R=7, B=3, T=0.' },
        { label: 'Verification', text: '526485 + 197485 = 723970.' },
      ],
      examWriteup: [
        "Ans. Step-by-Step Solution: DONALD + GERALD = ROBERT",
        "Rules: Each letter represents a unique digit from 0 to 9, and the leftmost letters (D, G, R) cannot be 0. Let C1–C5 be the carries from right to left:",
        "•  Column 1 (Units): D + D = T. Taking D = 5 gives 5 + 5 = 10 → T = 0, C1 = 1.",
        "•  Column 5 (Ten-Thousands): O + E + C4 = O. This means E + C4 = 10 (or 9 + 1 = 10). Since E cannot be 0 (T is 0), E = 9, C4 = 1, C5 = 1.",
        "•  Column 6 (Hundred-Thousands): 5 + G + C5 = R → 5 + G + 1 = R → G + 6 = R. Also from Column 2: L + L + 1 = R (meaning R is odd and > 6) → R = 7 and G = 1.",
        "•  Column 2 (Tens): L + L + 1 = 17 → 2L = 16 → L = 8, C2 = 1.",
        "•  Column 3 (Hundreds): A + A + C2 = E → 2A + 1 = 9 → 2A = 8 → A = 4, C3 = 0.",
        "•  Column 4 (Thousands): N + R + C3 = 10 + B (since C4 = 1) → N + 7 = 10 + B. Testing remaining digits {2, 3, 6} gives N = 6, B = 3, leaving O = 2.",
        "D O N A L D      5 2 6 4 8 5",
        "+ G E R A L D    + 1 9 7 4 8 5",
        "-------------    -------------",
        "R O B E R T      7 2 3 9 7 0"
],
      examTip: 'Show column-by-column equations (C1..C5 carries) clearly so every deduction is traceable.',
      visualizerKey: 'u3-crypt',
    },
    {
      id: 'u3-q3',
      number: 3,
      shortTitle: 'DFS, BFS & Depth-Limited Search',
      question:
        'Explain Depth-First Search (DFS) and Breadth-First Search (BFS) with examples. Why is Depth-Limited Search necessary in DFS?',
      tags: ['BFS', 'DFS', 'Depth-Limited Search'],
      simpleMeaning:
        'BFS explores level-by-level using a Queue (great for shortest paths). DFS dives deep down one branch using a Stack. Depth-Limited Search (DLS) stops DFS from falling into an infinite loop on deep/cyclic graphs.',
      keyPoints: [
        { label: 'BFS (Queue FIFO)', text: 'Complete & finds shallowest goal, but uses high memory O(b^d).' },
        { label: 'DFS (Stack LIFO)', text: 'Low memory O(b·m), but can get stuck in infinite branches.' },
        { label: 'Why DLS?', text: 'Sets a max depth limit L so DFS never loops forever.' },
      ],
      examWriteup: [
        "Ans. 1. Depth-First Search (DFS)",
        "DFS explores a search tree by going as deep as possible down one path before turning back (backtracking) to try other branches. It uses a Stack (LIFO) data structure.",
        "•  Algorithm Steps: (1) Push Start node onto Stack; (2) Pop top node; (3) If it is the Goal, stop; (4) Otherwise push all unvisited neighbors onto Stack; (5) Repeat until Stack is empty.",
        "•  Example: In a tree A → (B, C) where B → (D, E), DFS visits A → B → D → E → C.",
        "2. Breadth-First Search (BFS)",
        "BFS explores the tree level by level, checking all nodes at depth 1 before moving to depth 2. It uses a Queue (FIFO) data structure.",
        "•  Algorithm Steps: (1) Put Start node into Queue; (2) Remove front node; (3) If it is the Goal, stop; (4) Otherwise add all unvisited neighbors to the back of the Queue; (5) Repeat.",
        "•  Example: In the same tree A → (B, C) where B → (D, E), BFS visits A → B → C → D → E.",
        "3. Comparison & Why Depth-Limited Search (DLS) is Necessary",
        "Feature | DFS | BFS\nData Structure | Stack (LIFO) | Queue (FIFO)\nShortest Path? | Not guaranteed. | Always finds shortest path (unweighted).\nMemory Usage | Low memory O(b·m). | High memory O(b^d) (stores entire level).",
        "Why Depth-Limited Search (DLS) is Necessary in DFS: If a search tree has an infinite branch or cycles, standard DFS can keep going deeper forever down the wrong path and never find a solution that sits on a nearby branch. Depth-Limited Search sets a maximum depth limit L so DFS stops going deeper past level L and backtracks safely."
],
      examTip: 'Include a small tree trace showing Queue/Stack contents at each step.',
      visualizerKey: 'u3-bfsdfs',
    },
    {
      id: 'u3-q4',
      number: 4,
      shortTitle: '8-Puzzle State Space Problem',
      question: 'Explain what a State Space Problem is, using the 8-Puzzle Problem as an example.',
      tags: ['8-Puzzle', 'State Space', 'Heuristic'],
      simpleMeaning:
        'The 8-Puzzle has tiles 1–8 and one blank space in a 3×3 grid. Each board layout is a "state", sliding a tile into the blank is an "operator", and we search for the sequence of slides to reach the goal.',
      keyPoints: [
        { label: 'State', text: '3×3 matrix configuration of tiles 1–8 and blank (_).' },
        { label: 'Operators', text: 'Slide Blank Up, Down, Left, or Right.' },
        { label: 'Branching Factor', text: 'Average ~3 moves per state (max 4 from center, 2 from corners).' },
      ],
      examWriteup: [
        "Ans. 1. What is a State Space Problem?",
        "A State Space Problem represents an AI problem as a graph of all possible situations (states) connected by valid actions (operators). To define any state space problem, we specify four parts:",
        "•  1. State Space: Set of all possible configurations of the problem.",
        "•  2. Initial State: The starting situation.",
        "•  3. Operators (Actions): Rules that move from one state to another.",
        "•  4. Goal State: The target situation we want to reach.",
        "2. Example: The 8-Puzzle Problem",
        "The 8-puzzle consists of a 3×3 board with 8 numbered tiles (1–8) and 1 empty blank space (_). You can slide any adjacent tile into the blank space:",
        "Initial State:       Move Blank Right:    Move Blank Down:     Goal State:",
        "[ 1  2  3 ]          [ 1  2  3 ]          [ 1  2  3 ]          [ 1  2  3 ]",
        "[ _  4  6 ]   --->   [ 4  _  6 ]   --->   [ 4  5  6 ]   --->   [ 4  5  6 ]",
        "[ 7  5  8 ]          [ 7  5  8 ]          [ 7  _  8 ]          [ 7  8  _ ]",
        "•  Operators: Move Blank Up, Down, Left, or Right (4 possible actions depending on blank position)."
],
      examTip: 'Draw Start Board → 4 possible moves → Goal Board.',
      visualizerKey: 'u3-astar',
    },
    {
      id: 'u3-q5',
      number: 5,
      shortTitle: 'A* Search Algorithm',
      question: 'Explain the A* algorithm in detail.',
      tags: ['A*', 'Informed Search', 'Admissible Heuristic'],
      simpleMeaning:
        'A* is the smartest shortest-path search. At every node it adds actual cost so far g(n) + estimated remaining cost h(n) to get f(n), always expanding the lowest f(n) first.',
      keyPoints: [
        { label: 'Formula', text: 'f(n) = g(n) + h(n).' },
        { label: 'OPEN & CLOSED', text: 'OPEN holds frontier nodes sorted by f(n); CLOSED holds visited nodes.' },
        { label: 'Admissibility', text: 'If h(n) ≤ h*(n) (never overestimates), A* guarantees the optimal path.' },
      ],
      examWriteup: [
        "Ans. A* Search Algorithm",
        "A* (A-Star) is the most popular informed (heuristic) search algorithm. Unlike BFS (which searches blindly) or Greedy Search (which only looks at the goal distance), A* combines both the cost already spent and the estimated cost remaining:",
        "Evaluation Function:   f(n) = g(n) + h(n)",
        "•  g(n): Actual cost (steps/distance) from the Start node to node n.",
        "•  h(n): Heuristic (estimated) cost from node n to the Goal node.",
        "•  f(n): Total estimated cost of the best path passing through node n.",
        "Step-by-Step Working:",
        "•  Step 1: Put the Start node in the OPEN list (nodes to explore) and keep CLOSED list (already visited) empty.",
        "•  Step 2: Pick the node n from OPEN with the lowest f(n) value.",
        "•  Step 3: If n is the Goal, stop and return the path! Otherwise move n to CLOSED.",
        "•  Step 4: Generate all neighbors of n, calculate their f(n), and add them to OPEN (or update if a shorter path is found). Repeat.",
        "Admissibility & Optimality: If h(n) is admissible (never overestimates the true distance to the goal), A* is guaranteed to find the shortest optimal path."
],
      examTip: 'State the admissibility condition clearly—examiners look for h(n) ≤ h*(n).',
      visualizerKey: 'u3-astar',
    },
    {
      id: 'u3-q6',
      number: 6,
      shortTitle: 'Cryptarithmetic: CROSS + ROADS = DANGER',
      question: 'Solve the Cryptarithmetic problem: CROSS + ROADS = DANGER.',
      tags: ['Cryptarithmetic', 'CSP'],
      simpleMeaning:
        '5-letter sum producing a 6-letter result, which immediately tells us the leading digit D must be 1 (the carry from C+R).',
      keyPoints: [
        { label: 'Leading Carry', text: 'Since DANGER has 6 digits, D = 1.' },
        { label: 'Solution', text: 'C=9, R=6, O=2, S=3, A=5, D=1, N=8, G=7, E=4.' },
        { label: 'Verification', text: '96233 + 62513 = 158746.' },
      ],
      examWriteup: [
        "Ans. Step-by-Step Solution: CROSS + ROADS = DANGER",
        "Leading letters C, R, D cannot be 0. Carry out column-by-column analysis from right to left:",
        "•  Column 6 (Carry out): Since two 5-digit numbers sum to a 6-digit number, the leftmost carry D = 1.",
        "•  Column 1 (Units): S + S = R. Taking S = 3 gives 3 + 3 = 6 → R = 6, C1 = 0.",
        "•  Column 5 (Ten-Thousands): C + R + C4 = 10 + A. With R = 6, trying C = 9 and C4 = 0 gives 9 + 6 = 15 → A = 5, D = 1.",
        "•  Column 2 (Tens): S + D + C1 = E → 3 + 1 + 0 = 4 → E = 4, C2 = 0.",
        "•  Column 3 (Hundreds): O + A + C2 = G → O + 5 = G. Taking O = 2 gives 2 + 5 = 7 → G = 7, C3 = 0.",
        "•  Column 4 (Thousands): R + O + C3 = N → 6 + 2 + 0 = 8 → N = 8, C4 = 0.",
        "C R O S S        9 6 2 3 3",
        "+ R O A D S      + 6 2 5 1 3",
        "-----------      -----------",
        "D A N G E R      1 5 8 7 4 6"
],
      examTip: 'Always check that all assigned digits are unique (0–9).',
      visualizerKey: 'u3-crypt',
    },
    {
      id: 'u3-q7',
      number: 7,
      shortTitle: 'Cryptarithmetic: BASE + BALL = GAMES',
      question: 'Solve the Cryptarithmetic problem: BASE + BALL = GAMES.',
      tags: ['Cryptarithmetic', 'CSP'],
      simpleMeaning:
        '4-letter sum producing a 5-letter result, so G must be 1 and B+B+carry ≥ 10.',
      keyPoints: [
        { label: 'Leading Carry', text: 'G = 1 because GAMES has 5 digits.' },
        { label: 'Solution', text: 'B=7, A=4, S=8, E=3, L=5, G=1, M=9.' },
        { label: 'Verification', text: '7483 + 7455 = 14938.' },
      ],
      examWriteup: [
        "Ans. Step-by-Step Solution: BASE + BALL = GAMES",
        "•  Column 5 (Carry out): Two 4-digit numbers sum to a 5-digit number → G = 1.",
        "•  Column 4 (Thousands): B + B + C3 = 10 + A. Since B + B ≥ 10, B ≥ 5. Taking B = 7 with C3 = 0 gives 7 + 7 = 14 → A = 4.",
        "•  Column 3 (Hundreds): A + A + C2 = M → 4 + 4 + C2 = M. With C2 = 1, M = 9, C3 = 0.",
        "•  Column 1 (Units): E + L = S (or 10 + S). Taking E = 3, L = 5 gives 3 + 5 = 8 → S = 8, C1 = 0.",
        "•  Column 2 (Tens): S + L + C1 = 10 + E → 8 + 5 + 0 = 13 → E = 3, C2 = 1 (matches!).",
        "B A S E        7 4 8 3",
        "+ B A L L      + 7 4 5 5",
        "---------      ---------",
        "G A M E S      1 4 9 3 8"
],
      examTip: 'Note E+L = S and A+A = M (plus carries) when writing steps.',
      visualizerKey: 'u3-crypt',
    },
    {
      id: 'u3-q8',
      number: 8,
      shortTitle: 'Cryptarithmetic: EAT + THAT = APPLE',
      question: 'Solve the Cryptarithmetic problem: EAT + THAT = APPLE.',
      tags: ['Cryptarithmetic', 'CSP'],
      simpleMeaning:
        '3-digit + 4-digit = 5-digit number! That is only possible if T = 9, A = 1, and P = 0.',
      keyPoints: [
        { label: 'Overflow Rule', text: 'T=9, A=1, P=0 (9+carry=10).' },
        { label: 'Solution', text: 'E=8, A=1, T=9, H=2, P=0, L=3.' },
        { label: 'Verification', text: '819 + 9219 = 10038.' },
      ],
      examWriteup: [
        "Ans. Step-by-Step Solution: EAT + THAT = APPLE",
        "•  Leftmost Columns (T + carry = AP): Since EAT (3 digits) + THAT (4 digits) = APPLE (5 digits), T = 9, giving A = 1, P = 0 (because 9000 + 800 ≈ 10000).",
        "•  Column 1 (Units): T + T = 9 + 9 = 18 → E = 8, C1 = 1.",
        "•  Column 2 (Tens): A + A + C1 = 1 + 1 + 1 = 3 → L = 3, C2 = 0.",
        "•  Column 3 (Hundreds): E + H + C2 = 10 + P → 8 + H + 0 = 10 + 0 → H = 2, C3 = 1.",
        "•  Column 4 (Thousands): T + C3 = 9 + 1 = 10 → A = 1, P = 0 (matches!).",
        "E A T          8 1 9",
        "+ T H A T      + 9 2 1 9",
        "---------      ---------",
        "A P P L E      1 0 0 3 8"
],
      examTip: 'Highlight why A=1 and P=0 immediately follow from adding a 3-digit and 4-digit number.',
      visualizerKey: 'u3-crypt',
    },
    {
      id: 'u3-q9',
      number: 9,
      shortTitle: 'When BFS Beats DFS',
      question: 'Give an example of a problem where Breadth-First Search (BFS) works better than Depth-First Search (DFS).',
      tags: ['BFS vs DFS', 'Shortest Path'],
      simpleMeaning:
        'Whenever you need the shortest path (fewest hops) or the graph has infinite/very deep branches—like finding shortest friend connections or solving a Rubik’s cube—BFS wins.',
      keyPoints: [
        { label: 'Shortest Path', text: 'GPS/Unweighted maze shortest path: BFS finds goal in minimum steps.' },
        { label: 'Infinite Branches', text: 'DFS can get trapped forever in a cycle or infinite branch.' },
      ],
      examWriteup: [
        "Ans. When BFS Works Better Than DFS",
        "Example: Finding the Shortest Path in a Road Map / Unweighted Maze (or Social Network).",
        "•  Why BFS Wins: Suppose you want to find the minimum number of turns/roads between City A and City B. BFS explores all cities 1 road away, then 2 roads away, and so on—so the very first time BFS reaches City B, it guarantees the shortest path.",
        "•  Why DFS Fails Here: DFS might pick a wrong turn and wander through 50 cities (or get stuck in an infinite cycle) before reaching City B, returning a terrible, long path."
],
      examTip: 'Use the unweighted Maze or Social Network "degrees of separation" example.',
      visualizerKey: 'u3-bfsdfs',
    },
    {
      id: 'u3-q10',
      number: 10,
      shortTitle: 'Approaches of Knowledge Representation',
      question: 'Explain different approaches of Knowledge Representation.',
      tags: ['KR Approaches', 'Logic', 'Semantic Net', 'Frames'],
      simpleMeaning:
        'AI has 4 main ways to store knowledge: Logic (math formulas), Semantic Nets (concept graphs), Frames (object tables), and Production Rules (IF-THEN rules).',
      keyPoints: [
        { label: 'Logical', text: 'Propositional & Predicate Logic (formal, exact inference).' },
        { label: 'Semantic Networks', text: 'Nodes and labeled edges (is-a, has-a) supporting inheritance.' },
        { label: 'Frames', text: 'Record-like structures with Slots and Fillers (like OOP objects).' },
        { label: 'Production Rules', text: 'IF <condition> THEN <action> pairs used in Expert Systems.' },
      ],
      examWriteup: [
        "Ans. Four Main Approaches of Knowledge Representation",
        "•  1. Logical Representation: Uses formal logic rules (Propositional or Predicate Logic) with clear syntax and inference. Example: ∀x Human(x) → Mortal(x).",
        "•  2. Semantic Networks: Represents knowledge as a graph where circles (nodes) are objects and arrows (edges) are relationships like 'is-a' or 'has-a'. Example: Dog —(is-a)→ Mammal.",
        "•  3. Frames: Structured table-like records containing Slots (attributes) and Fillers (values). Example: Car Frame → [Wheels: 4, Color: Red, Engine: Petrol].",
        "•  4. Production Rules (IF–THEN Rules): Stores knowledge as condition–action pairs easy for expert systems. Example: IF temperature > 100 AND cough THEN flu."
],
      examTip: 'Give one short example for each of the 4 approaches.',
      visualizerKey: 'u5-semframe',
    },
    {
      id: 'u3-q11',
      number: 11,
      shortTitle: 'Heuristics: Blocks World & Tic-Tac-Toe',
      question: 'Describe different heuristics for: (i) Blocks World and (ii) Tic-Tac-Toe.',
      tags: ['Heuristics', 'Blocks World', 'Tic-Tac-Toe'],
      simpleMeaning:
        'A heuristic is a smart score guessing how close we are to winning. In Blocks World we score blocks resting on the right support; in Tic-Tac-Toe we count open winning lines.',
      keyPoints: [
        { label: 'Blocks World h(n)', text: '+1 for each block resting on its correct goal support structure; -1 otherwise.' },
        { label: 'Tic-Tac-Toe h(n)', text: '(Open lines for X) − (Open lines for O) across rows, columns, diagonals.' },
      ],
      examWriteup: [
        "Ans. Heuristics for Blocks World and Tic-Tac-Toe",
        "(i) Heuristics for Blocks World",
        "•  1. Local Heuristic: Add +1 for every block resting on the block it is supposed to sit on in the goal; subtract -1 for every block resting on the wrong block.",
        "•  2. Global (Whole-Tower) Heuristic: Add +1 for every block whose entire supporting stack underneath it matches the goal; subtract -1 otherwise (avoids getting stuck in partial goals).",
        "(ii) Heuristic for Tic-Tac-Toe",
        "For any board position p, compute the evaluation score as:",
        "h(p) = (Open winning lines for MAX) − (Open winning lines for MIN)",
        "An 'open winning line' is any row, column, or diagonal that does not contain the opponent's symbol. If MAX has 6 open lines and MIN has 4, h(p) = 6 - 4 = +2 (favorable for MAX)."
],
      examTip: 'Write the explicit +1/-1 formula for Blocks World and Open(X) - Open(O) for Tic-Tac-Toe.',
      visualizerKey: 'u6-gametree',
    },
    {
      id: 'u3-q12',
      number: 12,
      shortTitle: 'Hill Climbing & Limitations',
      question: 'Discuss Hill Climbing search method, its limitations, and ways to overcome them.',
      tags: ['Hill Climbing', 'Local Max', 'Plateau', 'Ridge'],
      simpleMeaning:
        'Hill Climbing always steps to a better neighbor—like climbing fogged hills. It gets stuck on Local Maxima (fake peaks), Plateaus (flat tops), and Ridges (slanted edges).',
      keyPoints: [
        { label: 'Local Maximum', text: 'Peak lower than global best → fix with Random Restart / Backtracking.' },
        { label: 'Plateau', text: 'Flat area with zero slope → fix with Big Random Jump.' },
        { label: 'Ridge', text: 'Narrow sloping crest → fix by moving in two+ directions at once.' },
      ],
      examWriteup: [
        "Ans. 1. Hill Climbing Search Method",
        "Hill Climbing is a greedy local search algorithm that starts from a state and continuously moves to a neighboring state that improves the heuristic score—just like climbing a hill in thick fog by always taking an upward step.",
        "•  Simple Hill Climbing: Moves to the first neighbor found that is better than the current state.",
        "•  Steepest-Ascent Hill Climbing: Checks all neighbors and moves to the best (highest) one.",
        "2. Limitations & How to Overcome Them",
        "•  1. Local Maximum: A small peak where all neighbors are lower, even though a much higher global peak exists elsewhere. Fix: Backtrack to earlier nodes or use Random-Restart Hill Climbing.",
        "•  2. Plateau: A flat region where all neighbors have the exact same value, so the algorithm doesn't know which way to move. Fix: Make a big random jump to a new region.",
        "•  3. Ridge: A narrow sloping path where single-axis steps go downhill. Fix: Move in multiple directions simultaneously or use Simulated Annealing."
],
      examTip: 'Draw the 3 curve shapes (Local Max, Plateau, Ridge) and list 1 fix for each.',
      visualizerKey: 'u4-hillproblems',
    },
    {
      id: 'u3-q13',
      number: 13,
      shortTitle: 'Resolution Proof: Mary & John',
      question:
        'Prove using Resolution: "If John does not study, then Mary does not love John" from the given axioms.',
      tags: ['Resolution', 'Predicate Logic', 'Refutation'],
      simpleMeaning:
        'Resolution proves a statement by assuming the OPPOSITE is true, then cancelling matching positive and negative facts until we hit an empty box □ (contradiction).',
      keyPoints: [
        { label: 'Negate Goal', text: 'Assume ¬Study(John) AND Loves(Mary, John).' },
        { label: 'Cancel Pairs', text: 'Loves → FootballStar → Play → Pass → Study.' },
        { label: 'Contradiction □', text: 'Study(John) cancels ¬Study(John) → Empty Clause □!' },
      ],
      examWriteup: [
        "Ans. Step-by-Step Resolution Proof",
        "Step 1 – Translate Axioms to Predicate Logic & Clause Form:",
        "a. Anyone Mary loves is a football star:  ~Loves(Mary, x) v FootballStar(x)",
        "b. Student who doesn't pass doesn't play: ~Student(x) v Pass(x) v ~Play(x)",
        "c. John is a student:                     Student(John)",
        "d. Student who doesn't study doesn't pass:~Student(x) v Study(x) v ~Pass(x)",
        "e. Who doesn't play isn't football star:  Play(x) v ~FootballStar(x)",
        "Step 2 – Negate the Goal to Prove Contradiction:",
        "Goal is ~Study(John) → ~Loves(Mary, John). Its negation is: ~Study(John) AND Loves(Mary, John).",
        "Step 3 – Resolve Clauses Step-by-Step:",
        "•  1. Loves(Mary, John) + (a) [x=John] → FootballStar(John)",
        "•  2. FootballStar(John) + (e) [x=John] → Play(John)",
        "•  3. Play(John) + (b) [x=John] → ~Student(John) v Pass(John)",
        "•  4. (~Student(John) v Pass(John)) + Student(John) (c) → Pass(John)",
        "•  5. ~Study(John) + Student(John) (c) + (d) [x=John] → ~Pass(John)",
        "•  6. Pass(John) + ~Pass(John) → NIL (Empty Clause / Contradiction!) → Hence Proved."
],
      examTip: 'Always show the negated goal clauses clearly at the start of the refutation tree.',
      visualizerKey: 'u5-resolution',
    },
    {
      id: 'u3-q14',
      number: 14,
      shortTitle: 'John Likes Peanuts (Resolution, FC & BC)',
      question:
        'Translate the "John likes peanuts" sentences into Predicate Logic, convert to clauses, and prove "John likes peanuts" using Resolution, Forward Chaining, and Backward Chaining.',
      tags: ['Predicate Logic', 'Resolution', 'Chaining'],
      simpleMeaning:
        'Bill eats peanuts and is alive → so peanuts are food → and John likes all food → therefore John likes peanuts! We can prove this forward, backward, or by contradiction.',
      keyPoints: [
        { label: 'Key FOL Rule', text: '∀x ∀y (Eats(x,y) ∧ ¬KilledBy(x,y) → Food(y)).' },
        { label: 'Forward Chaining', text: 'Eats(Bill,Peanuts) + Alive(Bill) → Food(Peanuts) → Likes(John,Peanuts).' },
        { label: 'Resolution', text: 'Negate Likes(John,Peanuts) and resolve down to □.' },
      ],
      examWriteup: [
        "Ans. 1. Predicate Logic & Clause Form",
        "i)   Ax Food(x) -> Likes(John, x)            =>  ~Food(x) v Likes(John, x)",
        "ii)  Food(Apples)                            =>  Food(Apples)",
        "iii) Food(Chicken)                           =>  Food(Chicken)",
        "iv)  Ax,y Eats(y,x) ^ ~Killed(y) -> Food(x)  =>  ~Eats(y,x) v Killed(y) v Food(x)",
        "v)   Eats(Bill, Peanuts) ^ ~Killed(Bill)     =>  Eats(Bill, Peanuts) , ~Killed(Bill)",
        "vi)  Ax Eats(Bill, x) -> Eats(Sue, x)        =>  ~Eats(Bill, x) v Eats(Sue, x)",
        "2. Proof by Resolution",
        "•  Negate Goal: ~Likes(John, Peanuts)",
        "•  Resolve with (i) [x=Peanuts] → ~Food(Peanuts)",
        "•  Resolve with (iv) [x=Peanuts] → ~Eats(y, Peanuts) v Killed(y)",
        "•  Resolve with (v) [y=Bill] → Killed(Bill); resolve with ~Killed(Bill) → NIL (Proved!).",
        "3. Proof by Forward Chaining (Data → Goal)",
        "Start from known facts: Eats(Bill, Peanuts) and ~Killed(Bill). Apply rule (iv) → infer Food(Peanuts). Apply rule (i) → infer Likes(John, Peanuts). Goal reached!",
        "4. Proof by Backward Chaining (Goal → Data)",
        "Start from Goal Likes(John, Peanuts) → using rule (i) needs subgoal Food(Peanuts) → using rule (iv) needs Eats(y, Peanuts) AND ~Killed(y) → matches facts for y = Bill! Proved."
],
      examTip: 'Write the 6 FOL sentences first, then list the CNF clauses before proving.',
      visualizerKey: 'u3-peanuts',
    },
    {
      id: 'u3-q15',
      number: 15,
      shortTitle: 'AO* Algorithm',
      question: 'Discuss AO* algorithm and give one example where AO* is suitable.',
      tags: ['AO*', 'AND-OR Graph', 'Heuristic'],
      simpleMeaning:
        'A* only works on OR graphs (pick 1 path). AO* works on AND-OR graphs where some problems split into subproblems that MUST ALL be solved together.',
      keyPoints: [
        { label: 'OR Cost', text: 'Cost = min(child_cost + edge_cost).' },
        { label: 'AND Cost', text: 'Cost = sum(all required child_costs + edge_costs).' },
        { label: 'Backpropagation', text: 'Updates parent costs bottom-up whenever a node expands.' },
        { label: 'Suitable Example', text: 'Symbolic integration, theorem proving, or assembling a product.' },
      ],
      examWriteup: [
        "Ans. AO* Algorithm (AND–OR Graph Search)",
        "AO* is a heuristic search algorithm used for AND–OR graphs—problems that break into OR branches (alternative ways to solve a problem, pick the cheapest) and AND branches (sub-tasks that must ALL be solved together, sum their costs).",
        "•  Working: Starting from the root, AO* expands the most promising partial solution graph using heuristic estimates, then propagates updated costs bottom-up (taking minimum at OR nodes and sum at AND nodes) until the root is marked SOLVED.",
        "•  Suitable Example: Planning how to get a TV: you can Steal TV (OR) Buy TV. To Buy TV (AND), you must Earn Money AND Go to Store. AO* sums the costs of AND steps and compares against the OR alternative."
],
      examTip: 'Mention the difference between OR (min) and AND (sum) cost calculation.',
      visualizerKey: 'u2-andor',
    },
    {
      id: 'u3-q16',
      number: 16,
      shortTitle: 'Linearly Separable Problem & Perceptron',
      question:
        'What is a linearly separable problem? Design a perceptron for one such problem and give a non-linearly separable example.',
      tags: ['Perceptron', 'Linearly Separable', 'XOR'],
      simpleMeaning:
        'A problem is linearly separable if you can draw ONE straight line to separate Yes points from No points. AND/OR gates are linearly separable; XOR is NOT.',
      keyPoints: [
        { label: 'AND Gate Weights', text: 'w1 = 1, w2 = 1, threshold = 1.5 (or bias b = -1.5).' },
        { label: 'Non-Linear Example', text: 'XOR gate: (0,0)=0, (1,1)=0, (0,1)=1, (1,0)=1 cannot be split by 1 line.' },
      ],
      examWriteup: [
        "Ans. 1. Linearly Separable Problem & Perceptron Design (AND Gate)",
        "A linearly separable problem is a classification problem where all positive (1) and negative (0) examples can be separated by a single straight line (or flat plane).",
        "Perceptron for 2-Input AND Gate:",
        "•  Weights & Threshold: Choose w₁ = 1, w₂ = 1, and threshold θ = 1.5. Output y = 1 if (w₁x₁ + w₂x₂ ≥ 1.5) else 0.",
        "x1 | x2 | Weighted Sum (x1 + x2) | ≥ 1.5 ? | Output y\n0 | 0 | 0 | No | 0\n0 | 1 | 1 | No | 0\n1 | 0 | 1 | No | 0\n1 | 1 | 2 | Yes | 1",
        "Non-Linearly Separable Example: XOR Gate — outputs 1 at (0,1) and (1,0), and 0 at (0,0) and (1,1). No single straight line can separate these diagonally opposite points."
],
      examTip: 'Plot the 4 points of AND and XOR on a 2D graph to show why 1 line works for AND but fails for XOR.',
      visualizerKey: 'u5-perceptron',
    },
  ],
};
