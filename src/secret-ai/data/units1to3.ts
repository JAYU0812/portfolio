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
        '1. Definition of State Space: A state space is the set of all possible configurations (states) reachable from the initial state by applying legal operators (actions). It is defined by 4 parts: Initial State, Operators/Production Rules, Goal Test, and Path Cost.',
        '2. Water Jug State Representation: Let state be (x, y) where x ∈ {0, 1, 2, 3, 4} is liters in the 4-gallon jug and y ∈ {0, 1, 2, 3} is liters in the 3-gallon jug.',
        '3. Initial & Goal States: Start State = (0, 0) (both jugs empty). Goal State = (2, y) for any y (2 liters in the 4L jug).',
        '4. Production Rules: (1) Fill 4L: (x,y)→(4,y) if x<4; (2) Fill 3L: (x,y)→(x,3) if y<3; (3) Empty 4L: (x,y)→(0,y) if x>0; (4) Empty 3L: (x,y)→(x,0) if y>0; (5) Pour 3L→4L until 4L full: (x,y)→(4, y-(4-x)) if x+y≥4, y>0; (6) Pour all 3L→4L: (x,y)→(x+y, 0) if x+y≤4, y>0.',
        '5. Step-by-Step Solution Trace: (0,0) → Fill 3L → (0,3) → Pour 3L→4L → (3,0) → Fill 3L → (3,3) → Pour 3L→4L until full → (4,2) → Empty 4L → (0,2) → Pour 3L→4L → (2,0) [GOAL].',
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
        'Part (1) Plateau Problem in Hill Climbing: A plateau is a flat region in the search space where all neighboring states have the exact same heuristic/evaluation value. Because there is no uphill slope, Hill Climbing cannot decide which direction to move and gets stuck.',
        'How to Solve Plateau: Make a big jump (take several random steps in one direction) to move far away from the flat region and land on a new rising slope.',
        'Part (2) Declarative vs Procedural Knowledge — Meaning: Declarative knowledge states WHAT is true (facts, assertions, rules like "Birds have wings"). Procedural knowledge states HOW to do something (step-by-step instructions or code).',
        'Comparison Points: (a) Representation: Facts/Logic/Semantic Nets vs Algorithms/Programs. (b) Flexibility: Declarative is easy to add/modify; Procedural is harder to edit. (c) Speed: Procedural executes faster; Declarative needs an inference engine. (d) Reusability: Declarative facts can be reused by many tasks; Procedural is task-specific.',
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
        '1. Minimax Principle: Used in two-player zero-sum games (MAX vs MIN). Evaluate leaf nodes using utility values, then propagate values bottom-up: MIN nodes take min(children) and MAX nodes take max(children).',
        '2. Move Chosen by MAX: At the root (MAX), choose the child branch with the highest backed-up value (e.g., in A→[B(3), C(2)], MAX chooses B with value 3).',
        '3. Alpha-Beta Parameters: α = best highest value MAX can guarantee along the path (initially -∞). β = best lowest value MIN can guarantee along the path (initially +∞).',
        '4. Pruning Condition (α ≥ β): Perform left-to-right DFS. At a MIN node, if β ≤ α, prune (skip) all remaining unexplored children. At a MAX node, if α ≥ β, prune remaining children.',
        '5. Conclusion: Alpha-Beta produces the exact same optimal move as Minimax while saving time and memory.',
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
        '1. Introduction: Artificial Intelligence aims to automate tasks that normally require human intelligence. These tasks are grouped into three major domains: Mundane, Formal, and Expert tasks.',
        '2. Mundane Tasks (Everyday Human Skills): Include Perception (Computer Vision, Speech Recognition), Natural Language Processing (understanding, generation, translation), Commonsense Reasoning, and Robot Control. Surprisingly, these are the hardest for AI because humans perform them unconsciously.',
        '3. Formal Tasks: Include Games (Chess, Checkers, Go, Backgammon) and Mathematics (Geometry, Logic, Integral Calculus, Proving properties of programs). They have strict, well-defined rules.',
        '4. Expert Tasks: Specialized professional tasks requiring years of human training, such as Engineering Design, Fault Finding, Medical Diagnosis (e.g., MYCIN), Financial Analysis, and Scientific Analysis.',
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
        '1. Definition of AI: Artificial Intelligence is the study of how to make computers do things at which, at the moment, people are better (Rich & Knight)—such as reasoning, learning, perception, and decision-making.',
        '2. Seven Problem Characteristics (Rich & Knight):',
        '(i) Is the problem decomposable? Can it be split into independent subproblems (e.g., symbolic integration = Yes; 8-puzzle = No).',
        '(ii) Can solution steps be ignored or undone? Ignorable (theorem proving), Recoverable (8-puzzle), or Irrecoverable (Chess).',
        '(iii) Is the universe predictable? Certain outcomes (8-puzzle) vs uncertain outcomes (Bridge/medical diagnosis).',
        '(iv) Is a good solution absolute or relative? Any valid path (water jug) vs best/optimal path (TSP).',
        '(v) Is the desired solution a state or a path? State (water jug final amount) vs Path (8-puzzle move sequence).',
        '(vi) Role of knowledge & (vii) Does the task require human interaction? (Conversational vs solitary).',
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
        'Part (1) Why Minimax Fails Against Non-Optimal Opponents: Standard Minimax always assumes the opponent picks the worst possible counter-move for us (minimum value). Suppose Move A gives guaranteed +5 (against optimal play), while Move B gives +2 if opponent plays best, OR +20 if a beginner opponent makes a common mistake. Minimax strictly picks Move A (+5) and never exploits the beginner’s likely blunder.',
        'Part (2) AND-OR Graphs: Used for Problem Reduction—breaking a complex problem into smaller subproblems.',
        'OR Nodes: Represent alternative choices; solving ANY ONE child solves the parent (cost = min of children).',
        'AND Nodes: Marked by a curved arc joining outgoing edges; ALL connected children must be solved together to solve the parent (cost = sum of children).',
        'Example: To "Buy a Car" (OR: Earn money OR Take loan); to "Pass Exam" (AND: Study Notes AND Write Paper).',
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
        '1. Definition: Goal Stack Planning (GSP) is a classic STRIPS-based linear planning algorithm that uses a single LIFO stack to store goals, subgoals, and operators.',
        '2. Algorithm Rules: Push the compound goal onto the stack. Repeat until stack is empty: (a) If top is a satisfied goal predicate → Pop it. (b) If top is an unsatisfied compound goal → Push its subgoals above it. (c) If top is an unsatisfied single goal → Push an operator whose Add List achieves it, followed by that operator’s preconditions. (d) If top is an operator → Apply it (update world state using Add/Delete lists) and add to Plan.',
        '3. Example (Stack A on B): Initial: ONTABLE(A), ONTABLE(B), CLEAR(A), CLEAR(B), ARMEMPTY. Goal: ON(A, B).',
        '4. Trace: Push ON(A,B) → Push STACK(A,B) + preconditions HOLDING(A), CLEAR(B) → CLEAR(B) true (pop) → Push PICKUP(A) + preconditions → All true → Execute PICKUP(A) → Execute STACK(A,B) → Plan = [PICKUP(A), STACK(A,B)].',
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
        '(1) Abductive Reasoning: Inference to the best plausible explanation. Given a rule "A → B" and observing result B, we hypothesize cause A. Example: Rule "If it rains, grass is wet." Observation: "Grass is wet." Abduction guesses "It rained" (plausible, though not 100% certain).',
        '(2) Prolog Uses Backward Chaining: In Prolog, execution starts from the user’s Goal Query (e.g., ?- mortal(socrates).). Prolog looks for a rule whose Head matches the goal (mortal(X) :- human(X).) and works backward to prove the subgoal human(socrates) against stored facts.',
        '(3) Uncertainty Method — Certainty Factor (CF): Used in rule-based expert systems like MYCIN. CF(H, E) = MB(H, E) − MD(H, E), ranging from -1 (definitely false) to +1 (definitely true), where MB = Measure of Belief and MD = Measure of Disbelief.',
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
        '1. CSP Definition: A Constraint Satisfaction Problem is defined by 3 components: Variables X = {X1, X2, ..., Xn}, Domains D = {D1, ..., Dn} (allowed values), and Constraints C (rules restricting combinations of values).',
        '2. Constraint Propagation Algorithm: Instead of blindly trying values, it uses local constraints to eliminate impossible values from neighboring variable domains before or during search (e.g., Forward Checking, Arc Consistency / AC-3).',
        '3. Steps: (a) Assign a value to a variable X. (b) For each unassigned neighbor Y connected by a constraint, remove values from Domain(Y) that violate the constraint. (c) If any domain becomes empty, backtrack immediately. (d) Repeat until all variables are validly assigned.',
        '4. Map Coloring Example: Variables = {WA, NT, SA}, Domain = {Red, Green, Blue}, Constraint: adjacent regions ≠ same color. Assign WA = Red → Propagate → remove Red from NT and SA → both shrink to {Green, Blue} → assign NT = Green → SA shrinks to {Blue}. Valid solution found without wasted backtracking!',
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
        '1. Definition: A Bayesian Network (Belief Network) is a probabilistic graphical model represented as a Directed Acyclic Graph (DAG) that shows causal relationships among random variables under uncertainty.',
        '2. Key Components: (a) Nodes = Random variables (e.g., Burglary, Alarm). (b) Directed Edges = Direct causal influence (Parent → Child). (c) CPT (Conditional Probability Table) = Attached to each node giving P(Node | Parents).',
        '3. Joint Probability Formula: P(X1, ..., Xn) = ∏ P(Xi | Parents(Xi)), which compactly avoids storing massive full joint tables.',
        '4. Classic Example (Burglary-Alarm Network): Burglary and Earthquake both point to Alarm; Alarm points to JohnCalls and MaryCalls. Observing JohnCalls=True & MaryCalls=True updates posterior P(Burglary | Evidence) upward; if Earthquake=True is also observed, P(Burglary) drops ("explaining away").',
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
        '1. Important Attributes: Which properties of an object are essential for reasoning? (e.g., for traffic AI, Car speed/brakes matter, paint brand does not).',
        '2. Relationships Among Attributes: How properties connect via inverse or hierarchy links (e.g., instance-of, part-of enabling property inheritance).',
        '3. Choosing Granularity: At what level of detail should knowledge be represented? Too high-level misses facts; too low-level ("John moved finger muscle 2mm") wastes storage.',
        '4. Representing Sets & Exceptions: How to represent general group rules ("All birds fly") while allowing exceptions ("Penguins cannot fly").',
        '5. Finding the Right Knowledge: How to index and retrieve relevant facts quickly without scanning the entire knowledge base.',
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
        '1. Problem Rules: Each distinct letter (D, O, N, A, L, G, E, R, B, T) maps to a unique digit 0–9, with leading letters D, G, R ≠ 0.',
        '2. Step 1 (Units column D+D=T): Using standard starting constraint D = 5 → 5 + 5 = 10 → T = 0, carry C1 = 1.',
        '3. Step 2 (Tens of thousands O+E=O): Since O+E+C4 = O (+10), E must be 9 (with carry C4 = 1 and C5 = 1).',
        '4. Step 3 (A+A+C2=E=9): Since 9 is odd, C2 = 1 and A+A = 8 → A = 4 (or 9, impossible since E=9). So A = 4.',
        '5. Step 4 (L+L+1=R and D+G+1=R): Since D=5 and C5=1, R = 6 + G. Also L+L+1 = R (or R+10) means R is odd → R = 7, G = 1, and L = 8 (8+8+1=17, C2=1).',
        '6. Step 5 (N+R+C3=B): With C3=1 (from A+A+C2=9→0? No, 4+4+1=9 so C3=0): N+7 = B+10 → remaining digits {2, 3, 6} give N = 6, B = 3 (C4=1), leaving O = 2.',
        '7. Final Answer: 526485 + 197485 = 723970.',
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
        '1. Breadth-First Search (BFS): Expands all nodes at depth d before moving to depth d+1 using a FIFO Queue. It is Complete and Optimal (for unit step costs), but takes O(b^d) memory.',
        '2. Depth-First Search (DFS): Expands the deepest unexpanded node first using a LIFO Stack (or recursion). Memory is low O(b·m), but it is NOT complete on infinite/cyclic graphs and NOT optimal.',
        '3. Example Tree (A→B,C; B→D,E; C→F,G): BFS visits A, B, C, D, E, F, G. DFS visits A, B, D, E, C, F, G.',
        '4. Why Depth-Limited Search (DLS) is Necessary: Standard DFS can fall down an infinite path or cycle forever without ever backtracking to find a shallow goal on another branch. DLS solves this by enforcing a predetermined depth cutoff L (nodes at depth L are treated as having no children).',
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
        '1. State Space Problem: A problem formulation consisting of all reachable states, an initial state, legal transition operators, a goal test, and path cost.',
        '2. 8-Puzzle Formulation: (a) State: A 3×3 grid containing tiles 1–8 and one empty slot (_). (b) Initial State: Any given starting board arrangement. (c) Goal State: Target ordered board (e.g., [1 2 3 / 4 5 6 / 7 8 _]).',
        '3. Operators (Actions): Move the blank space Up, Down, Left, or Right (equivalently sliding an adjacent tile into the blank).',
        '4. Path Cost: Each single slide costs 1 unit; total cost = number of moves from Start to Goal.',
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
        '1. Definition: A* is an informed Best-First Search algorithm that finds the lowest-cost path using evaluation function f(n) = g(n) + h(n), where g(n) = actual cost from start to n, and h(n) = estimated heuristic cost from n to goal.',
        '2. Algorithm Steps: (1) Put Start node in OPEN list. (2) Loop: if OPEN is empty, fail. (3) Pop node n with lowest f(n) and move to CLOSED. (4) If n is Goal, return path. (5) Generate neighbors of n, compute f = g + h, and add/update better paths in OPEN.',
        '3. Admissibility & Optimality: A* is guaranteed to find the optimal (shortest) solution if h(n) is admissible—meaning h(n) ≤ h*(n) (never overestimates true remaining cost).',
        '4. Example Heuristics (8-Puzzle): Misplaced Tiles count or Manhattan Distance sum.',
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
        '1. Leading Digit Deduction: Adding two 5-digit numbers (CROSS + ROADS) produces a 6-digit number (DANGER), so the carry-out D = 1.',
        '2. Units Column (S + S = R): Since D=1, tens column S + D = E → S + 1 = E (assuming no carry from units). Try S = 3 → R = 6, E = 4.',
        '3. Hundreds & Thousands: O + A = G and R + O = N (+10). Testing remaining digits gives O = 2, A = 5 → G = 7, and R(6) + O(2) = N = 8.',
        '4. Ten-Thousands (C + R = DA): C + 6 = 15 → C = 9.',
        '5. Verification: 96233 + 62513 = 158746 (all 9 digits unique!).',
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
        '1. Leading Digit: Two 4-digit numbers sum to 5-digit GAMES, so G = 1.',
        '2. Thousands Column (B + B + C3 = 10 + A): Try B = 7, C3 = 0 → 7 + 7 = 14 → A = 4.',
        '3. Hundreds Column (A + A + C2 = M): 4 + 4 + C2 = M. With C2 = 1, M = 9.',
        '4. Units & Tens (E + L = S, S + L = 10 + E): Adding gives 2L = 10 → L = 5. Choosing E = 3 gives S = 8.',
        '5. Verification: 7483 + 7455 = 14938 (all digits unique).',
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
        '1. Overflow Deduction: Adding a 3-digit (EAT) and 4-digit (THAT) gives 5-digit APPLE. This forces T = 9 (with carry 1 into thousands) → A = 1, P = 0.',
        '2. Units Column (T + T = E): 9 + 9 = 18 → E = 8, carry C1 = 1.',
        '3. Tens Column (A + A + C1 = L): 1 + 1 + 1 = 3 → L = 3, carry C2 = 0.',
        '4. Hundreds Column (E + H = P + 10): 8 + H = 10 → H = 2 (carry C3 = 1, confirming T+1=10).',
        '5. Verification: 819 + 9219 = 10038.',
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
        '1. Example Problem: Finding the shortest path in an unweighted Maze / Graph, or finding "Degrees of Separation" between two people in a Social Network.',
        '2. Why BFS is Better: BFS explores level-by-level (1 hop, 2 hops, 3 hops...), so the VERY FIRST time it reaches the target, it is guaranteed to be the shortest path.',
        '3. Why DFS Struggles Here: DFS might dive down a 1,000-node winding corridor (or get stuck in an infinite cycle) even when the goal was just 2 steps away on another branch.',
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
        '1. Logical Representation: Uses formal Propositional or First-Order Predicate Logic (e.g., ∀x Bird(x) → Flies(x)). Very precise and supports sound inference (Resolution).',
        '2. Semantic Networks: Graph of nodes (objects/concepts) and labeled directed edges (is-a, has-part). Naturally supports inheritance.',
        '3. Frame Representation: Structured record/table with Slots (attributes) and Fillers (values/default values/procedures), similar to OOP classes.',
        '4. Production Rules: Modular IF <condition> THEN <action> rules stored in rule-based expert systems (e.g., IF Fever AND Rash THEN Measles).',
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
        '(i) Heuristics for Blocks World: (1) Local Heuristic: Add +1 for every block resting on the exact block it should sit on in the Goal; -1 if resting on the wrong block. (2) Global Support Heuristic: Add +1 for each block whose ENTIRE support structure beneath it matches the goal; otherwise -1 for every block beneath it.',
        '(ii) Heuristics for Tic-Tac-Toe: e(p) = (Number of open winning lines for Player X) − (Number of open winning lines for Opponent O), where a line (3 rows, 3 cols, 2 diagonals) is "open" if it contains none of the opponent’s marks. If X has a winning 3-in-a-row, e(p) = +∞.',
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
        '1. Hill Climbing Method: A greedy local search algorithm that continuously moves in the direction of increasing heuristic value (uphill) until no neighbor is better. It uses almost zero memory.',
        '2. Limitation 1 — Local Maximum: A state better than all immediate neighbors, yet lower than the Global Maximum. Fix: Backtrack or use Random-Restart Hill Climbing.',
        '3. Limitation 2 — Plateau: A flat area where all neighbors have the same value (zero slope). Fix: Take a Big Jump (multiple random steps) to land on a new slope.',
        '4. Limitation 3 — Ridge: A narrow sloping crest where moving along a single axis goes downhill. Fix: Combine two or more operators to step diagonally along the ridge.',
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
        '1. Clauses from Axioms: (1) ¬Loves(Mary, x) ∨ FootballStar(x), (2) ¬Student(x) ∨ Pass(x) ∨ ¬Play(x), (3) Student(John), (4) ¬Student(x) ∨ Study(x) ∨ ¬Pass(x), (5) Play(x) ∨ ¬FootballStar(x).',
        '2. Negate the Goal ("¬Study(John) → ¬Loves(Mary, John)"): Its negation gives two clauses: (6) ¬Study(John) and (7) Loves(Mary, John).',
        '3. Resolution Steps: (7) + (1) {x/John} → FootballStar(John). Resolve with (5) → Play(John).',
        '4. Continue: Play(John) + (2) + (3) → Pass(John). Pass(John) + (4) + (3) → Study(John).',
        '5. Final Contradiction: Study(John) + (6) ¬Study(John) → □ (Empty Clause). Hence Proved!',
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
        '1. FOL Translation: (i) ∀x Food(x)→Likes(John,x); (ii) Food(Apples); (iii) Food(Chicken); (iv) ∀x∀y (Eats(x,y)∧Alive(x))→Food(y); (v) Eats(Bill,Peanuts)∧Alive(Bill); (vi) ∀y Eats(Bill,y)→Eats(Sue,y).',
        '2. Clause Form (CNF): ¬Food(x)∨Likes(John,x); Food(Apples); Food(Chicken); ¬Eats(x,y)∨¬Alive(x)∨Food(y); Eats(Bill,Peanuts); Alive(Bill).',
        '3. Forward Chaining: Eats(Bill,Peanuts) + Alive(Bill) → Food(Peanuts) → Likes(John,Peanuts).',
        '4. Backward Chaining: Goal Likes(John,Peanuts)? ← Food(Peanuts)? ← Eats(x,Peanuts)∧Alive(x)? ← matches x=Bill (True!).',
        '5. Resolution: Negate ¬Likes(John,Peanuts) → resolve with ¬Food(x)∨Likes(John,x) → ¬Food(Peanuts) → resolve with Eats/Alive clauses → □ (Empty Clause).',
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
        '1. Purpose: AO* is a heuristic search algorithm for AND-OR graphs (problem decomposition), unlike A* which only handles OR graphs.',
        '2. Cost Calculation: At an OR node, Cost = min(child_cost + edge_cost). At an AND node (curved arc), Cost = sum(all child_costs + edge_costs).',
        '3. Working Steps: (1) Start from root, trace current best marked solution graph to an unexpanded leaf. (2) Expand it and compute h(n) of new children. (3) Propagate updated costs bottom-up to ancestors and update best marked edges. (4) Repeat until all leaves in marked graph are terminal/solved.',
        '4. Suitable Example: Symbolic Integration (breaking an integral into parts that must ALL be solved) or Theorem Proving.',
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
        '1. Linearly Separable Definition: A classification problem is linearly separable if a single straight line (or hyperplane w1·x1 + w2·x2 + b = 0) can cleanly separate all positive (1) examples from negative (0) examples.',
        '2. Perceptron Design for Logical AND: Inputs x1, x2 ∈ {0,1}; Weights w1 = 1, w2 = 1; Bias b = -1.5 (or threshold θ = 1.5). Output y = 1 if (x1 + x2 - 1.5) ≥ 0, else 0. Check: (0,0)→0, (0,1)→0, (1,0)→0, (1,1)→1.',
        '3. Non-Linearly Separable Example (XOR): Truth table (0,0)→0, (1,1)→0, (0,1)→1, (1,0)→1. Because opposite corners share classes, NO single straight line can separate 1s from 0s (requires a multi-layer network).',
      ],
      examTip: 'Plot the 4 points of AND and XOR on a 2D graph to show why 1 line works for AND but fails for XOR.',
      visualizerKey: 'u5-perceptron',
    },
  ],
};
