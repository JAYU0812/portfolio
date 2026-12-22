import type { UnitMeta } from './types';

export const UNIT_7: UnitMeta = {
  unitNumber: 7,
  title: 'Unit 7: Planning',
  subtitle: 'Blocks World, STRIPS, Goal Stack, Nonlinear & Hierarchical Planning',
  accentColor: 'teal',
  topics: [
    {
      id: 'u7-q1',
      number: 1,
      shortTitle: 'Blocks World Problem',
      question: 'What is the Blocks World problem in Artificial Intelligence?',
      tags: ['Blocks World', 'Planning', 'AI Domain'],
      simpleMeaning:
        'Imagine wooden toy blocks labeled A, B, C sitting on a table, and a robot with ONE hand. The robot can only pick up ONE block at a time (and only if nothing is sitting on top of it). Your job is to give the robot step-by-step instructions to stack the blocks from the Start arrangement into the Goal tower!',
      keyPoints: [
        { label: 'Setup', text: 'A flat table, toy blocks (A, B, C...), and ONE robot arm.' },
        { label: '4 Simple Moves', text: 'Pick up from table, Put down on table, Lift off another block, Stack on another block.' },
        { label: 'Why AI Uses It', text: 'Teaches a robot how to plan ahead so moving one block does not trap another block underneath.' },
      ],
      examWriteup: [
        '1. Simple Definition: The Blocks World problem is a classic AI planning puzzle. It consists of a flat table, a few labeled cubic blocks (like A, B, C), and a single robot arm.',
        '2. The Rules: The robot arm can hold only ONE block at a time, and can only pick up a block if its top is clear (no other block is sitting on it).',
        '3. Goal: Given a Starting arrangement (e.g., C on A, B on table) and a Goal arrangement (e.g., tower A on B on C), the AI planner must find the right sequence of steps to reach the Goal.',
        '4. Four Basic Actions: PICKUP (from table), PUTDOWN (onto table), UNSTACK (lift off a block), and STACK (place on a block).',
        '5. Example Trace: Start with C on A, B on table → (1) Lift C off A → (2) Put C on table → (3) Pick up B and put on C → (4) Pick up A and put on B → Goal Tower A-B-C achieved!',
      ],
      examTip: 'Draw two simple 3-block pictures: "Start State" on the left and "Goal State" on the right, then list the 4 robot moves.',
      visualizerKey: 'u7-blocksworld',
    },
    {
      id: 'u7-q2',
      number: 2,
      shortTitle: 'Blocks World Assumptions',
      question: 'List the assumptions commonly made in the Blocks World domain.',
      tags: ['Blocks World', 'Assumptions'],
      simpleMeaning:
        'To keep planning clean, we assume blocks are identical cubes, only one block fits on top of another, and the robot arm holds only one block at a time.',
      keyPoints: [
        { label: 'Single Arm', text: 'Robot hand holds at most 1 block at a time.' },
        { label: '1-to-1 Stacking', text: 'Only one block can sit directly on top of another block.' },
        { label: 'Infinite Table', text: 'Table has unlimited space for placing blocks.' },
      ],
      examWriteup: [
        '1. All blocks are identical-sized cubes.',
        '2. Only one block can be placed directly on top of another block (no two blocks side-by-side on top of one block).',
        '3. The table has unlimited space (any number of blocks can rest on the table).',
        '4. There is only one robot arm, and it can hold at most ONE block at a time.',
        '5. The environment is static and deterministic (actions never fail or slip).',
      ],
      examTip: 'List 4–5 crisp assumptions.',
      visualizerKey: 'u7-blocksworld',
    },
    {
      id: 'u7-q3',
      number: 3,
      shortTitle: 'Blocks World Operators',
      question: 'What are the basic operators or actions used in Blocks World?',
      tags: ['Operators', 'STRIPS', 'Blocks World'],
      simpleMeaning:
        'The robot arm has 4 actions: PICKUP (from table), PUTDOWN (onto table), UNSTACK (from another block), and STACK (onto another block).',
      keyPoints: [
        { label: 'PICKUP(X) / PUTDOWN(X)', text: 'Lift block X from table / place X onto table.' },
        { label: 'UNSTACK(X,Y) / STACK(X,Y)', text: 'Lift X off Y / place X onto Y.' },
      ],
      examWriteup: [
        '1. PICKUP(X): Picks block X from the table. Preconditions: ONTABLE(X) ∧ CLEAR(X) ∧ ARMEMPTY. Add: HOLDING(X). Delete: ONTABLE(X), CLEAR(X), ARMEMPTY.',
        '2. PUTDOWN(X): Places held block X onto the table. Preconditions: HOLDING(X). Add: ONTABLE(X), CLEAR(X), ARMEMPTY. Delete: HOLDING(X).',
        '3. UNSTACK(X, Y): Lifts X from on top of Y. Preconditions: ON(X,Y) ∧ CLEAR(X) ∧ ARMEMPTY. Add: HOLDING(X), CLEAR(Y). Delete: ON(X,Y), CLEAR(X), ARMEMPTY.',
        '4. STACK(X, Y): Places held block X onto Y. Preconditions: HOLDING(X) ∧ CLEAR(Y). Add: ON(X,Y), CLEAR(X), ARMEMPTY. Delete: HOLDING(X), CLEAR(Y).',
      ],
      examTip: 'Mention Precondition, Add List, and Delete List for each operator.',
      visualizerKey: 'u7-blocksworld',
    },
    {
      id: 'u7-q4',
      number: 4,
      shortTitle: 'Search Strategy in Blocks World',
      question: 'What type of search strategy is typically used in solving the Blocks World problem?',
      tags: ['Means-Ends Analysis', 'Search Strategy'],
      simpleMeaning:
        'Means-Ends Analysis (and Goal Stack / Heuristic Search) is typically used—it compares current state vs goal state and picks operators that reduce the difference.',
      keyPoints: [
        { label: 'Means-Ends Analysis', text: 'Identifies differences between current and goal states and applies matching operators.' },
      ],
      examWriteup: [
        '1. Primary Strategy — Means-Ends Analysis (MEA): Compares the current state with the goal state, identifies the difference, and selects an operator whose Add List removes that difference.',
        '2. Related Strategies: Goal Stack Planning (STRIPS) for linear goal decomposition, and Heuristic Search (A*) using block-support heuristics.',
      ],
      examTip: 'Also mention Goal Stack Planning and A* / Heuristic search.',
      visualizerKey: 'u7-blocksworld',
    },
    {
      id: 'u7-q5',
      number: 5,
      shortTitle: 'Blocks World Example & Planning Concepts',
      question: 'Explain the Blocks World problem with an example. How is it used to demonstrate AI planning concepts?',
      tags: ['Blocks World', 'Sussman Anomaly', 'Planning'],
      simpleMeaning:
        'Rearranging A, B, C shows subgoal interaction—fixing one block can accidentally block another, teaching AI how to order actions smartly.',
      keyPoints: [
        { label: 'Subgoal Interaction', text: 'Achieving ON(A,B) too early may block C underneath.' },
      ],
      examWriteup: [
        '1. Example (Sussman Anomaly): Initial State: C is on A; B is on the table. Goal: A on B, and B on C (tower A-B-C).',
        '2. How It Demonstrates Planning Concepts: If the planner greedily achieves ON(A,B) first, it must later undo ON(A,B) to move C off A and stack B on C! This teaches Subgoal Interaction, Precondition satisfaction, and why Nonlinear (Partial-Order) planning beats naive linear planning.',
      ],
      examTip: 'Mention the famous Sussman Anomaly (3 blocks A, B, C).',
      visualizerKey: 'u7-blocksworld',
    },
    {
      id: 'u7-q6',
      number: 6,
      shortTitle: 'State, Action & Goal Representation',
      question: 'Describe the representation of states, actions, and goals in the Blocks World.',
      tags: ['STRIPS', 'Predicates', 'Representation'],
      simpleMeaning:
        'States and goals are lists of logic predicates like ON(A,B), ONTABLE(C), CLEAR(A), ARMEMPTY. Actions use Precondition, Add, and Delete lists.',
      keyPoints: [
        { label: 'State Predicates', text: 'ON(x,y), ONTABLE(x), CLEAR(x), HOLDING(x), ARMEMPTY.' },
        { label: 'Action Format', text: 'Precondition → Delete List → Add List.' },
      ],
      examWriteup: [
        '1. State Representation: A conjunction (∧) of ground predicates: ON(X, Y), ONTABLE(X), CLEAR(X), HOLDING(X), ARMEMPTY.',
        '2. Goal Representation: A partial list of predicates that must be true at the end (e.g., ON(A,B) ∧ ON(B,C)).',
        '3. Action Representation (STRIPS Schema): Each operator has 3 lists: (a) Precondition List (what must be true before running), (b) Delete List (facts that become false after), and (c) Add List (new facts that become true after).',
      ],
      examTip: 'Write a sample state using conjunction (∧) of predicates.',
      visualizerKey: 'u7-blocksworld',
    },
    {
      id: 'u7-q7',
      number: 7,
      shortTitle: 'Planning Algorithm: Initial to Goal',
      question: 'Illustrate how a planning algorithm can be used to move from the initial to the goal state in a Blocks World problem.',
      tags: ['Planning Trace', 'Blocks World'],
      simpleMeaning:
        'Step-by-step trace: Unstack blocks blocking the target, put them on the table, then stack blocks in bottom-up order.',
      keyPoints: [
        { label: 'Step Trace', text: 'Clear top → Unstack → Putdown → Pickup → Stack.' },
      ],
      examWriteup: [
        '1. Initial State: ON(C, A), ONTABLE(A), ONTABLE(B), CLEAR(C), CLEAR(B), ARMEMPTY. Goal: ON(A, B) ∧ ON(B, C).',
        '2. Step 1: UNSTACK(C, A) → holding C, A is clear.',
        '3. Step 2: PUTDOWN(C) → C is on table, arm empty.',
        '4. Step 3: PICKUP(B) → Step 4: STACK(B, C) → ON(B, C) achieved!',
        '5. Step 5: PICKUP(A) → Step 6: STACK(A, B) → Goal ON(A,B) ∧ ON(B,C) achieved!',
      ],
      examTip: 'Show Initial State → Action 1..6 → Goal State.',
      visualizerKey: 'u7-blocksworld',
    },
    {
      id: 'u7-q8',
      number: 8,
      shortTitle: 'Main Components of a Planning System',
      question: 'List the main components of a planning system.',
      tags: ['Planning System', 'Architecture'],
      simpleMeaning:
        'A planning system needs: (1) Best rule selector, (2) Action applier, (3) Goal-achievement detector, and (4) Dead-end/failure recovery.',
      keyPoints: [
        { label: '4 Components', text: 'Knowledge Base, Planner/Inference Engine, Plan Executor, Monitor/Replanner.' },
      ],
      examWriteup: [
        '1. Knowledge Base (World Model): Stores current state predicates, goal state, and STRIPS operator definitions.',
        '2. Planner / Inference Engine: Selects the best operator sequence to reduce differences between current and goal states.',
        '3. Plan Executor: Carries out the generated sequence of actions in the environment.',
        '4. Monitoring & Replanner: Detects if execution failed or if the world changed unexpectedly, and triggers replanning.',
      ],
      examTip: 'Draw a 4-box feedback loop diagram.',
      visualizerKey: 'u7-architecture',
    },
    {
      id: 'u7-q9',
      number: 9,
      shortTitle: 'Role of the Planner',
      question: 'What is the role of the planner in an AI planning system?',
      tags: ['Planner', 'Action Sequence'],
      simpleMeaning:
        'The planner is the brain that searches through operators and generates a valid step-by-step action plan from Start to Goal.',
      keyPoints: [
        { label: 'Core Job', text: 'Synthesize an ordered sequence of actions satisfying all preconditions.' },
      ],
      examWriteup: [
        '1. Core Role: The planner takes the Initial State, Goal State, and available Operators, and synthesizes a valid, ordered sequence of actions (a Plan) before physical execution begins.',
        '2. Key Responsibilities: Decomposing complex goals, verifying preconditions, resolving conflicts between subgoals, and minimizing plan length/cost.',
      ],
      examTip: 'Highlight that planning happens BEFORE physical execution.',
      visualizerKey: 'u7-architecture',
    },
    {
      id: 'u7-q10',
      number: 10,
      shortTitle: 'Plan Execution & Monitoring',
      question: 'Define plan execution and monitoring.',
      tags: ['Execution', 'Monitoring', 'Replanning'],
      simpleMeaning:
        'Plan execution runs the planned steps in the real world; monitoring checks if the world actually changed as expected—and triggers replanning if something goes wrong.',
      keyPoints: [
        { label: 'Execution', text: 'Carrying out each action step-by-step.' },
        { label: 'Monitoring', text: 'Comparing actual sensor state vs expected state; replans on mismatch.' },
      ],
      examWriteup: [
        '1. Plan Execution: The phase where the robot/agent actually performs each action in the generated plan in the real or simulated environment.',
        '2. Plan Monitoring: Continuously observing the environment via sensors after each step to verify that the actual world state matches the expected state. If an unexpected obstacle or slip occurs, monitoring triggers Replanning.',
      ],
      examTip: 'Explain why real-world robots need monitoring (slips, obstacles).',
      visualizerKey: 'u7-architecture',
    },
    {
      id: 'u7-q11',
      number: 11,
      shortTitle: 'KR & Inference Interaction in Planning',
      question: 'How do knowledge representation and inference interact in a planning system?',
      tags: ['KR & Inference', 'Planning'],
      simpleMeaning:
        'KR stores the facts and action rules (what is true & what actions do), while Inference reasons over those facts to check preconditions and build the plan.',
      keyPoints: [
        { label: 'KR = Memory', text: 'States, goals, and STRIPS operator schemas.' },
        { label: 'Inference = Engine', text: 'Matches preconditions and applies Add/Delete updates.' },
      ],
      examWriteup: [
        '1. Knowledge Representation (KR): Provides the structured language (predicates, STRIPS schemas) to store states, goals, and action effects.',
        '2. Inference Mechanism: Reads the KR facts to check whether an operator’s preconditions hold, applies Add/Delete updates to derive the next state, and searches backward/forward for a valid plan.',
        '3. Synergy: Good KR keeps inference fast; inference turns static KR facts into actionable plans.',
      ],
      examTip: 'Compare it to Data (KR) + Algorithm (Inference).',
      visualizerKey: 'u7-architecture',
    },
    {
      id: 'u7-q12',
      number: 12,
      shortTitle: 'What is Goal Stack Planning?',
      question: 'What is goal stack planning?',
      tags: ['Goal Stack', 'Linear Planning'],
      simpleMeaning:
        'Goal Stack Planning is a classic STRIPS planner that uses a single LIFO stack to solve compound goals one subgoal at a time.',
      keyPoints: [
        { label: 'LIFO Stack', text: 'Pushes goals, subgoals, and operators; pops satisfied items.' },
      ],
      examWriteup: [
        '1. Definition: Goal Stack Planning (GSP) is a linear planning technique introduced in STRIPS that uses a single Last-In-First-Out (LIFO) stack to hold unsolved goals, subgoals, and operators.',
        '2. Working: It breaks a compound goal into individual subgoals, pushes operators needed to achieve unsatisfied subgoals along with their preconditions, and builds the action plan as preconditions are met.',
      ],
      examTip: 'Refer to Q2 of Unit 2 for the live step-by-step stack trace.',
      visualizerKey: 'u2-goalstack',
    },
    {
      id: 'u7-q13',
      number: 13,
      shortTitle: 'Define Goal Stack',
      question: 'Define the term goal stack.',
      tags: ['Goal Stack', 'LIFO'],
      simpleMeaning:
        'A goal stack is the Last-In-First-Out (LIFO) data structure holding unsolved goals, subgoals, and pending actions.',
      keyPoints: [
        { label: 'Contents', text: 'Compound goals, single predicates, and STRIPS operators.' },
      ],
      examWriteup: [
        '1. Definition: A Goal Stack is a LIFO (Last-In, First-Out) stack data structure used by a planner to keep track of: (a) Compound goals, (b) Individual subgoal predicates, and (c) Operators awaiting execution.',
        '2. Role: The item at the TOP of the stack always represents the planner’s immediate focus.',
      ],
      examTip: 'Note that the top of the stack is always the immediate target.',
      visualizerKey: 'u2-goalstack',
    },
    {
      id: 'u7-q14',
      number: 14,
      shortTitle: 'Handling Subgoals in Goal Stack Planning',
      question: 'How are subgoals handled in goal stack planning?',
      tags: ['Subgoals', 'Preconditions'],
      simpleMeaning:
        'A compound goal is split and pushed onto the stack. Each subgoal is checked: if true, pop it; if false, push an operator that achieves it plus its preconditions.',
      keyPoints: [
        { label: 'Decompose & Push', text: 'Push individual subgoals above the compound goal to verify at end.' },
      ],
      examWriteup: [
        '1. Splitting Compound Goals: When a compound goal (G1 ∧ G2) is at the top of the stack, the planner keeps (G1 ∧ G2) on the stack and pushes G1 and G2 individually above it.',
        '2. Resolving Each Subgoal: If a subgoal is already true in the current state, it is popped. If false, an operator that adds it is pushed along with that operator’s preconditions.',
        '3. Final Re-check: Keeping the original compound goal underneath ensures all subgoals are still simultaneously true at the end.',
      ],
      examTip: 'Explain why the compound goal stays underneath to re-check at the end.',
      visualizerKey: 'u2-goalstack',
    },
    {
      id: 'u7-q15',
      number: 15,
      shortTitle: 'Advantage of Goal Stack Planning',
      question: 'What is the advantage of using goal stack planning?',
      tags: ['Goal Stack', 'Advantages'],
      simpleMeaning:
        'It is simple, uses very little memory (single stack), and avoids exploring irrelevant actions because it works backward from the goal.',
      keyPoints: [
        { label: 'Goal-Directed', text: 'Only considers operators relevant to unsolved goals.' },
        { label: 'Simple & Low Memory', text: 'Clean LIFO structure.' },
      ],
      examWriteup: [
        '1. Goal-Directed Search: Only considers operators that directly help achieve an unsolved goal (avoids blind forward search).',
        '2. Low Memory Overhead: Uses a single simple LIFO stack.',
        '3. Easy to Implement: Clean, deterministic push/pop rules work well for non-interacting subgoals.',
      ],
      examTip: 'List 3 crisp advantages.',
      visualizerKey: 'u2-goalstack',
    },
    {
      id: 'u7-q16',
      number: 16,
      shortTitle: 'Limitation of Goal Stack Planning',
      question: 'What is the limitation of goal stack planning?',
      tags: ['Goal Stack', 'Sussman Anomaly'],
      simpleMeaning:
        'Because it commits to solving one subgoal completely before touching the next, it can undo earlier work or create inefficient plans (Sussman Anomaly).',
      keyPoints: [
        { label: 'Linear Commitment', text: 'Cannot interleave steps from two subgoals easily.' },
      ],
      examWriteup: [
        '1. Linear Subgoal Commitment: GSP solves one subgoal completely before starting the next. It cannot easily interleave steps from different subgoals.',
        '2. Sussman Anomaly & Redundant Actions: Achieving one subgoal early may clobber preconditions needed for the next subgoal, forcing the planner to undo and redo work—producing longer, suboptimal plans.',
      ],
      examTip: 'Name the Sussman Anomaly as the classic counterexample.',
      visualizerKey: 'u7-nonlinear',
    },
    {
      id: 'u7-q17',
      number: 17,
      shortTitle: 'Nonlinear (Partial-Order) Planning',
      question: 'What is nonlinear planning?',
      tags: ['Nonlinear Planning', 'Partial Order'],
      simpleMeaning:
        'Nonlinear planning leaves independent actions unordered for as long as possible (least commitment) and only adds ordering arrows when one step truly depends on another.',
      keyPoints: [
        { label: 'Least Commitment', text: 'Avoids premature ordering of independent subgoals.' },
        { label: 'Interleaving', text: 'Solves Sussman Anomaly cleanly.' },
      ],
      examWriteup: [
        '1. Definition: Nonlinear (Partial-Order) Planning represents a plan as a directed graph of partially ordered steps rather than a rigid linear list.',
        '2. Least-Commitment Strategy: Independent actions are left unordered until a conflict or precondition dependency forces an ordering constraint (A < B).',
        '3. Benefit: Cleanly interleaves steps across subgoals and solves the Sussman Anomaly optimally.',
      ],
      examTip: 'Highlight "least-commitment strategy".',
      visualizerKey: 'u7-nonlinear',
    },
    {
      id: 'u7-q18',
      number: 18,
      shortTitle: 'Nonlinear vs Linear Planning',
      question: 'How does nonlinear planning differ from linear planning?',
      tags: ['Linear vs Nonlinear', 'Comparison'],
      simpleMeaning:
        'Linear planning forces a strict one-by-one sequence (solve A completely, then B). Nonlinear planning builds a flexible partial-order graph and interleaves steps.',
      keyPoints: [
        { label: 'Linear', text: 'Total order, stack-based, struggles with interacting subgoals.' },
        { label: 'Nonlinear', text: 'Partial order, graph-based, handles Sussman Anomaly.' },
      ],
      examWriteup: [
        '1. Ordering: Linear uses a strict total order (one action after another); Nonlinear uses partial order (adds order links only when needed).',
        '2. Data Structure: Linear uses a Goal Stack; Nonlinear uses a Plan Graph / Causal Links.',
        '3. Subgoal Interaction: Linear solves one subgoal completely before the next (fails Sussman Anomaly); Nonlinear interleaves steps cleanly.',
        '4. Plan Quality: Nonlinear produces shorter, optimal plans; Linear may produce redundant undo/redo steps.',
      ],
      examTip: 'Show a 4-row comparison table.',
      visualizerKey: 'u7-nonlinear',
    },
    {
      id: 'u7-q19',
      number: 19,
      shortTitle: 'Hierarchical Planning',
      question: 'What is hierarchical planning?',
      tags: ['Hierarchical Planning', 'ABSTRIPS', 'HTN'],
      simpleMeaning:
        'Hierarchical planning plans at a high level first ("Fly to Delhi") and only fills in tiny details ("Book cab, pack bag") once the big plan makes sense.',
      keyPoints: [
        { label: 'Abstraction Levels', text: 'High-level abstract plan → refined into primitive steps.' },
        { label: 'Efficiency', text: 'Dramatically reduces search space on large real-world tasks.' },
      ],
      examWriteup: [
        '1. Definition: Hierarchical Planning (e.g., ABSTRIPS, HTN — Hierarchical Task Networks) solves large problems by first creating a high-level abstract plan ignoring minor details, and then progressively refining each abstract step into primitive actions.',
        '2. Example: High-level plan: "Travel Ahmedabad → Delhi". Refinement: "Go to Airport → Take Flight → Take Metro" → Primitive steps: "Book Cab → Security Check → Board".',
        '3. Advantage: Massively reduces search space complexity by pruning bad high-level plans early.',
      ],
      examTip: 'Give the Travel / ABSTRIPS example.',
      visualizerKey: 'u7-nonlinear',
    },
  ],
};

export const UNIT_8: UnitMeta = {
  unitNumber: 8,
  title: 'Unit 8: Statistical Learning Methods',
  subtitle: 'ML Framework, Hypothesis Space, Loss, Probability & Hidden Variables',
  accentColor: 'sky',
  topics: [
    {
      id: 'u8-q1',
      number: 1,
      shortTitle: 'What is Statistical Learning in AI?',
      question: 'What is statistical learning in Artificial Intelligence?',
      tags: ['Statistical Learning', 'Data-Driven'],
      simpleMeaning:
        'Statistical learning teaches computers by finding math patterns and probabilities directly from real-world data instead of writing manual IF-THEN rules.',
      keyPoints: [
        { label: 'Core Idea', text: 'Learn a function f(x) ≈ y from noisy data using probability & statistics.' },
      ],
      examWriteup: [
        '1. Definition: Statistical Learning is a set of data-driven AI/ML methods that use probability theory and statistics to learn patterns or predictive functions f(x) ≈ y directly from observed data.',
        '2. Why Needed: Real-world data is noisy and uncertain; statistical learning handles uncertainty gracefully instead of relying on brittle hand-coded logic rules.',
      ],
      examTip: 'Mention handling uncertainty and noisy real-world datasets.',
      visualizerKey: 'u8-framework',
    },
    {
      id: 'u8-q2',
      number: 2,
      shortTitle: 'Statistical vs Symbolic Learning',
      question: 'Differentiate between statistical learning and symbolic learning.',
      tags: ['Statistical vs Symbolic', 'Comparison'],
      simpleMeaning:
        'Symbolic learning uses exact logic symbols and rules (human-readable). Statistical learning uses numbers, weights, and probabilities (great for noisy data/images).',
      keyPoints: [
        { label: 'Symbolic', text: 'Logic rules, Decision Trees; interpretable, brittle to noise.' },
        { label: 'Statistical', text: 'Weights, probabilities; noise-tolerant, needs data.' },
      ],
      examWriteup: [
        '1. Representation: Symbolic uses logic rules, symbols, and trees; Statistical uses numeric weights, vectors, and probabilities.',
        '2. Noise Handling: Symbolic is brittle to noisy/missing data; Statistical handles noise naturally.',
        '3. Interpretability: Symbolic rules are easy for humans to read; Statistical models (like neural nets) can be black boxes.',
        '4. Examples: Symbolic = Decision Trees, Inductive Logic; Statistical = Linear/Logistic Regression, Naive Bayes, SVM.',
      ],
      examTip: 'Use a 4-point comparison table.',
      visualizerKey: 'u8-framework',
    },
    {
      id: 'u8-q3',
      number: 3,
      shortTitle: 'Main Goal of Statistical Learning',
      question: 'What is the main goal of statistical learning methods?',
      tags: ['Generalization', 'Goal'],
      simpleMeaning:
        'The main goal is Generalization—building a model that predicts accurately on NEW unseen data, not just memorizing training examples.',
      keyPoints: [
        { label: 'Generalization', text: 'Minimize error on unseen test data (avoid overfitting).' },
      ],
      examWriteup: [
        '1. Primary Goal — Generalization: Learn a model f̂(x) from training data that achieves the lowest possible prediction error (expected loss) on NEW, unseen test data.',
        '2. Bias-Variance Balance: Avoid both Underfitting (too simple) and Overfitting (memorizing training noise).',
      ],
      examTip: 'Highlight "Generalization" and "minimizing expected loss".',
      visualizerKey: 'u8-loss',
    },
    {
      id: 'u8-q4',
      number: 4,
      shortTitle: 'Common Statistical Learning Algorithms',
      question: 'List some common statistical learning algorithms.',
      tags: ['Algorithms', 'Regression', 'SVM', 'Naive Bayes'],
      simpleMeaning:
        'Popular algorithms include Linear/Logistic Regression, Naive Bayes, SVM, k-NN, Random Forests, and k-Means Clustering.',
      keyPoints: [
        { label: 'Supervised', text: 'Linear Regression, Logistic Regression, Naive Bayes, SVM, k-NN.' },
        { label: 'Unsupervised', text: 'k-Means, Gaussian Mixture Models (GMM), PCA.' },
      ],
      examWriteup: [
        '1. Supervised Algorithms: Linear Regression (continuous prediction), Logistic Regression (binary classification), Naive Bayes (probabilistic text/spam), Support Vector Machines (SVM), and k-Nearest Neighbors (k-NN).',
        '2. Unsupervised Algorithms: k-Means Clustering, Gaussian Mixture Models (GMM with EM), and Principal Component Analysis (PCA).',
      ],
      examTip: 'Group them into Supervised vs Unsupervised.',
      visualizerKey: 'u8-supunsup',
    },
    {
      id: 'u8-q5',
      number: 5,
      shortTitle: 'Supervised vs Unsupervised Learning',
      question: 'Define supervised and unsupervised learning in the context of statistical methods.',
      tags: ['Supervised', 'Unsupervised', 'Clustering'],
      simpleMeaning:
        'Supervised learning learns from labeled examples (Input + Answer Key). Unsupervised learning finds hidden groups/clusters in unlabeled data.',
      keyPoints: [
        { label: 'Supervised', text: 'Data (x, y) → predict labels or numbers.' },
        { label: 'Unsupervised', text: 'Data (x only) → discover clusters or structure.' },
      ],
      examWriteup: [
        '1. Supervised Learning: Trained on labeled pairs (xᵢ, yᵢ) where both input features xᵢ and target output yᵢ are known. Goal: learn mapping x → y for classification or regression (e.g., Spam detection, House price prediction).',
        '2. Unsupervised Learning: Trained on unlabeled data (xᵢ only) with NO target yᵢ. Goal: discover hidden structure, clusters, or density (e.g., Customer segmentation via k-Means).',
      ],
      examTip: 'Give 1 clear example for each (Spam filter vs Customer segmentation).',
      visualizerKey: 'u8-supunsup',
    },
    {
      id: 'u8-q6',
      number: 6,
      shortTitle: 'Assumptions in Statistical Learning',
      question: 'What are the assumptions made in statistical learning?',
      tags: ['IID', 'Assumptions'],
      simpleMeaning:
        'We assume training samples are IID (Independent and Identically Distributed)—meaning future test data comes from the same pattern as training data.',
      keyPoints: [
        { label: 'IID Assumption', text: 'Samples are independent and drawn from the same distribution.' },
        { label: 'Smoothness', text: 'Similar inputs usually produce similar outputs.' },
      ],
      examWriteup: [
        '1. IID Assumption (Independent & Identically Distributed): Every training and test sample is drawn independently from the same underlying probability distribution P(X, Y).',
        '2. Smoothness / Continuity: Similar input points x usually have similar output values y.',
        '3. True Pattern + Random Noise: Data follows y = f(x) + ε, where ε is zero-mean random noise.',
      ],
      examTip: 'Always define "IID" explicitly.',
      visualizerKey: 'u8-framework',
    },
    {
      id: 'u8-q7',
      number: 7,
      shortTitle: 'Hypothesis Space',
      question: 'Explain the concept of hypothesis space in statistical learning.',
      tags: ['Hypothesis Space', 'Model Selection'],
      simpleMeaning:
        'Hypothesis Space (H) is the menu of all possible curves/models the algorithm is allowed to pick from (e.g., all straight lines y = mx + c).',
      keyPoints: [
        { label: 'Definition', text: 'Set H of candidate functions h(x) searched during training.' },
        { label: 'Trade-off', text: 'Too small → underfits; too huge → overfits.' },
      ],
      examWriteup: [
        '1. Definition: Hypothesis Space (H) is the set of all candidate functions/models h(x) that a learning algorithm is allowed to consider when fitting training data (e.g., all linear functions y = w·x + b).',
        '2. Role & Trade-off: If H is too small/simple, the model cannot capture true patterns (Underfitting). If H is too large/complex, the model memorizes random noise (Overfitting).',
      ],
      examTip: 'Connect Hypothesis Space size to Underfitting vs Overfitting.',
      visualizerKey: 'u8-loss',
    },
    {
      id: 'u8-q8',
      number: 8,
      shortTitle: 'Loss Function (With Example)',
      question: 'What is a loss function? Give one example.',
      tags: ['Loss Function', 'MSE', 'Error'],
      simpleMeaning:
        'A loss function is a penalty score measuring how wrong a prediction is compared to the true answer. Training tries to shrink this penalty to zero.',
      keyPoints: [
        { label: 'MSE Example', text: 'Mean Squared Error: L = (1/n) Σ (y_true − y_pred)².' },
      ],
      examWriteup: [
        '1. Definition: A Loss Function L(y, ŷ) is a mathematical function that measures the penalty/error between the true target y and the model’s prediction ŷ. Training works by minimizing total loss.',
        '2. Example — Mean Squared Error (MSE) for Regression: L = (1/n) Σ (yᵢ − ŷᵢ)². Squaring ensures errors are positive and heavily penalizes large mistakes.',
      ],
      examTip: 'Write the MSE formula and explain why squaring penalizes large errors.',
      visualizerKey: 'u8-loss',
    },
    {
      id: 'u8-q9',
      number: 9,
      shortTitle: 'Role of Probability in Statistical Learning',
      question: 'What role does probability play in statistical learning?',
      tags: ['Probability', 'Bayes', 'Uncertainty'],
      simpleMeaning:
        'Probability lets models express confidence ("85% sure this is spam"), handle noisy measurements, and update beliefs using Bayes’ Theorem.',
      keyPoints: [
        { label: 'Quantifies Uncertainty', text: 'Outputs probabilities instead of rigid yes/no guesses.' },
        { label: 'Bayes Theorem', text: 'P(H|D) ∝ P(D|H) · P(H).' },
      ],
      examWriteup: [
        '1. Modeling Uncertainty: Real-world data is incomplete and noisy; probability assigns confidence levels (e.g., P(Spam | Email) = 0.92) instead of rigid binary guesses.',
        '2. Bayesian Updating: Bayes’ Theorem P(H|D) = P(D|H)·P(H) / P(D) updates prior beliefs as new evidence D arrives.',
        '3. Parameter Estimation: Techniques like Maximum Likelihood Estimation (MLE) find parameters that make observed data most probable.',
      ],
      examTip: 'Mention Bayes’ Theorem and Maximum Likelihood Estimation (MLE).',
      visualizerKey: 'u8-gendisc',
    },
    {
      id: 'u8-q10',
      number: 10,
      shortTitle: 'Generative vs Discriminative Models',
      question: 'What is the difference between generative and discriminative models?',
      tags: ['Generative', 'Discriminative'],
      simpleMeaning:
        'Discriminative models just learn the boundary line between classes P(y|x). Generative models learn how each class looks P(x,y) so they can even generate new samples.',
      keyPoints: [
        { label: 'Discriminative', text: 'Learns P(y|x) directly (Logistic Regression, SVM).' },
        { label: 'Generative', text: 'Learns joint P(x,y) (Naive Bayes, GMM).' },
      ],
      examWriteup: [
        '1. Discriminative Models: Directly learn the conditional probability P(y | x) or a decision boundary separating classes (e.g., Logistic Regression, SVM). Fast and accurate for classification.',
        '2. Generative Models: Learn the joint probability P(x, y) = P(x | y)·P(y), modeling how data in each class is generated (e.g., Naive Bayes, Gaussian Mixture Models). Can handle missing features and generate new synthetic samples.',
      ],
      examTip: 'Write P(y|x) vs P(x,y) clearly.',
      visualizerKey: 'u8-gendisc',
    },
    {
      id: 'u8-q11',
      number: 11,
      shortTitle: 'Statistical Learning vs Other AI Learning',
      question: 'Explain the concept of statistical learning. How does it differ from other AI learning methods?',
      tags: ['Statistical Learning', 'Comparison'],
      simpleMeaning:
        'Unlike rule-based or rote learning, statistical learning optimizes numeric parameters over datasets to generalize under uncertainty.',
      keyPoints: [
        { label: 'Data-Centric', text: 'Relies on statistical inference rather than hand-coded axioms.' },
      ],
      examWriteup: [
        '1. Concept: Statistical learning fits parameterized mathematical models to datasets by optimizing a loss or likelihood objective.',
        '2. Difference from Other AI Learning: Unlike Rote Learning (memorizing exact answers), Explanation-Based Learning (deducing from domain theory), or Inductive Logic Programming (learning symbolic rules), statistical learning works numerically, handles noisy data, and outputs probabilistic confidence.',
      ],
      examTip: 'Compare with Rote Learning, Explanation-Based Learning, and Inductive Logic.',
      visualizerKey: 'u8-framework',
    },
    {
      id: 'u8-q12',
      number: 12,
      shortTitle: 'General Framework of Statistical Learning',
      question: 'Describe the general framework of a statistical learning problem.',
      tags: ['Framework', 'Pipeline'],
      simpleMeaning:
        '5 steps: Collect Data → Choose Hypothesis Space H → Define Loss Function L → Optimize parameters → Evaluate on Test Data.',
      keyPoints: [
        { label: '5-Step Pipeline', text: 'Data → Model Space H → Loss L → Optimizer → Test Evaluation.' },
      ],
      examWriteup: [
        '1. Data Collection & Preprocessing: Gather IID training samples (xᵢ, yᵢ) and clean features.',
        '2. Choose Hypothesis Space H: Pick model family (e.g., linear, polynomial, tree).',
        '3. Define Loss Function L: Choose error metric (MSE for regression, Cross-Entropy for classification).',
        '4. Optimization (Training): Find parameters θ* that minimize training loss (e.g., Gradient Descent).',
        '5. Evaluation: Test generalization performance on unseen validation/test data.',
      ],
      examTip: 'Draw the 5-box pipeline diagram.',
      visualizerKey: 'u8-framework',
    },
    {
      id: 'u8-q13',
      number: 13,
      shortTitle: 'Prediction vs Inference',
      question: 'Discuss how statistical learning can be used for prediction and inference.',
      tags: ['Prediction', 'Inference'],
      simpleMeaning:
        'Prediction asks "WHAT will the output be?" (e.g., house price). Inference asks "WHY?" (e.g., which features like location drive the price).',
      keyPoints: [
        { label: 'Prediction', text: 'Focuses on accuracy of ŷ (black-box models ok).' },
        { label: 'Inference', text: 'Focuses on understanding feature relationships.' },
      ],
      examWriteup: [
        '1. Prediction: Goal is to predict output ŷ = f̂(X) as accurately as possible for new inputs; internal interpretability is secondary (e.g., predicting house price from size & area).',
        '2. Inference: Goal is to understand HOW output Y depends on predictors X₁, X₂, ...—which features matter most and whether their effect is positive or negative (e.g., checking how much each extra bedroom increases price).',
      ],
      examTip: 'Use the House Price example for both.',
      visualizerKey: 'u8-framework',
    },
    {
      id: 'u8-q14',
      number: 14,
      shortTitle: 'Parametric vs Non-Parametric Models',
      question: 'Compare parametric and non-parametric models in statistical learning.',
      tags: ['Parametric', 'Non-Parametric'],
      simpleMeaning:
        'Parametric models have a fixed number of knobs/weights (fast, assumes shape like a line). Non-parametric models grow with data (flexible, like k-NN).',
      keyPoints: [
        { label: 'Parametric', text: 'Fixed parameters (Linear Regression, Naive Bayes).' },
        { label: 'Non-Parametric', text: 'Parameters grow with data (k-NN, Decision Trees).' },
      ],
      examWriteup: [
        '1. Parametric Models: Assume a fixed functional form (e.g., line y = w₁x + b) with a fixed number of parameters regardless of dataset size. Fast to train, needs less data, but can underfit if shape assumption is wrong (Examples: Linear/Logistic Regression, Naive Bayes).',
        '2. Non-Parametric Models: Do NOT assume a rigid functional form; complexity grows with the amount of data. Very flexible, but needs more data and computation (Examples: k-NN, Decision Trees, Kernel SVM).',
      ],
      examTip: 'Highlight speed vs flexibility trade-off.',
      visualizerKey: 'u8-loss',
    },
    {
      id: 'u8-q15',
      number: 15,
      shortTitle: 'What are Hidden Variables?',
      question: 'What are hidden variables in statistical learning?',
      tags: ['Hidden Variables', 'Latent', 'EM'],
      simpleMeaning:
        'Hidden (latent) variables are factors that affect the data we see, even though they were never directly recorded in the dataset.',
      keyPoints: [
        { label: 'Definition', text: 'Unobserved variables inferred indirectly from observed data (e.g., using EM).' },
      ],
      examWriteup: [
        '1. Definition: Hidden (or Latent) Variables are variables that are NOT directly observed or recorded in the training dataset, yet they influence the observed variables.',
        '2. Learning Algorithm: Models with hidden variables are typically trained using the Expectation-Maximization (EM) algorithm, which alternates between guessing hidden values (E-step) and updating model parameters (M-step).',
      ],
      examTip: 'Mention the Expectation-Maximization (EM) algorithm.',
      visualizerKey: 'u8-gendisc',
    },
    {
      id: 'u8-q16',
      number: 16,
      shortTitle: 'Example of Hidden Variables',
      question: 'Give an example of a problem involving hidden variables.',
      tags: ['Hidden Variables', 'GMM', 'Medical'],
      simpleMeaning:
        'Example: You measure heights of people in a crowd without knowing their gender—Gender is a hidden variable separating the two bell curves!',
      keyPoints: [
        { label: 'Coin / Crowd Example', text: 'Biased coin identity or unlabeled cluster membership in GMM.' },
      ],
      examWriteup: [
        '1. Example — Gaussian Mixture Model (Crowd Heights): Suppose we measure the heights of 1,000 people in a room without recording their gender. The observed variable is Height; the hidden variable is Gender (Male/Female), which explains why the data forms two overlapping bell curves.',
        '2. Alternative Example — Medical Diagnosis: Observed = Symptoms (Fever, Cough); Hidden = Underlying Disease.',
      ],
      examTip: 'Use either the Hidden Coin Flip / Crowd Height or Medical Disease-Symptom example.',
      visualizerKey: 'u8-gendisc',
    },
  ],
};

export const UNIT_9: UnitMeta = {
  unitNumber: 9,
  title: 'Unit 9: Introduction to Prolog',
  subtitle: 'Facts, Rules, Queries, Unification, Backtracking, Lists & Recursion',
  accentColor: 'purple',
  topics: [
    {
      id: 'u9-q1',
      number: 1,
      shortTitle: 'Prolog Programming Paradigm',
      question: 'What type of programming paradigm does Prolog use?',
      tags: ['Prolog', 'Declarative', 'Logic Programming'],
      simpleMeaning:
        'Prolog uses Declarative / Logic Programming: you state WHAT is true (facts & rules), and Prolog’s built-in engine figures out HOW to answer your query.',
      keyPoints: [
        { label: 'Paradigm', text: 'Declarative Logic Programming (based on First-Order Predicate Logic).' },
      ],
      examWriteup: [
        '1. Paradigm: Prolog (PROgramming in LOGic) uses the Declarative / Logic Programming paradigm based on First-Order Predicate Logic.',
        '2. How It Differs: Instead of writing step-by-step control flow (imperative languages like C/Python), the programmer declares Facts and Rules ("WHAT is true"), and Prolog’s built-in inference engine automatically searches for answers using Unification and Backtracking.',
      ],
      examTip: 'Contrast with Imperative/Procedural languages like C/Python.',
      visualizerKey: 'u9-query',
    },
    {
      id: 'u9-q2',
      number: 2,
      shortTitle: 'Fact, Rule & Query in Prolog',
      question: 'Define fact, rule, and query in Prolog.',
      tags: ['Fact', 'Rule', 'Query'],
      simpleMeaning:
        'Facts are always-true statements (parent(tom, bob).). Rules are IF-THEN conditions (grandparent(X,Z) :- parent(X,Y), parent(Y,Z).). Queries are questions (?- parent(tom, X).).',
      keyPoints: [
        { label: 'Fact', text: 'Unconditional truth ending with a period (.).' },
        { label: 'Rule', text: 'Head :- Body. (":- " means IF).' },
        { label: 'Query', text: 'Goal asked at ?- prompt.' },
      ],
      examWriteup: [
        '1. Fact: An unconditional truth declared in the knowledge base, ending with a period (e.g., parent(tom, bob).).',
        '2. Rule: A conditional statement written as Head :- Body. where ":-" means IF (e.g., grandparent(X, Z) :- parent(X, Y), parent(Y, Z).).',
        '3. Query (Goal): A question asked by the user at the ?- prompt to test truth or find variable bindings (e.g., ?- parent(tom, X). → X = bob).',
      ],
      examTip: 'Write one crisp syntax example for each.',
      visualizerKey: 'u9-query',
    },
    {
      id: 'u9-q3',
      number: 3,
      shortTitle: 'Unification in Prolog',
      question: 'What is unification in Prolog?',
      tags: ['Unification', 'Pattern Matching'],
      simpleMeaning:
        'Unification is how Prolog matches a query with a fact/rule by binding variables to values so both sides become identical.',
      keyPoints: [
        { label: 'Two-Way Matching', text: 'Matches functor name, arity, and binds variables.' },
      ],
      examWriteup: [
        '1. Definition: Unification is Prolog’s two-way pattern-matching mechanism that makes two terms identical by finding valid variable bindings.',
        '2. Rules: (a) Two constants unify only if identical. (b) An unbound variable X unifies with any term and gets bound to it. (c) Compound terms unify if functor name, arity (argument count), and corresponding arguments unify. Example: ?- likes(john, X) unifies with likes(john, apples) giving X = apples.',
      ],
      examTip: 'Show ?- likes(john, X) unifying with likes(john, apples) → X = apples.',
      visualizerKey: 'u9-query',
    },
    {
      id: 'u9-q4',
      number: 4,
      shortTitle: 'Basic Syntax of Prolog',
      question: 'Explain the basic syntax of Prolog with examples of facts, rules, and queries.',
      tags: ['Syntax', 'Atoms', 'Variables'],
      simpleMeaning:
        'Atoms start with lowercase (tom), Variables start with UPPERCASE (X), every clause ends with a period (.), and :- means IF.',
      keyPoints: [
        { label: 'Case Rule', text: 'Lowercase = constant/atom; Uppercase/_ = variable.' },
        { label: 'Operators', text: '"," = AND, ";" = OR, ":-" = IF.' },
      ],
      examWriteup: [
        '1. Atoms & Variables: Atoms/constants start with lowercase letters (tom, apples); Variables start with UPPERCASE or underscore (X, Student).',
        '2. Symbols: Period (.) ends every clause; ":-" means IF; "," means logical AND; ";" means logical OR; "% " starts a comment.',
        '3. Example: Fact: human(socrates). | Rule: mortal(X) :- human(X). | Query: ?- mortal(socrates). → true.',
      ],
      examTip: 'Always remember the trailing period (.) in every Prolog example!',
      visualizerKey: 'u9-query',
    },
    {
      id: 'u9-q5',
      number: 5,
      shortTitle: 'Pattern Matching & Backtracking',
      question: 'Describe the working principle of Prolog with respect to pattern matching and backtracking.',
      tags: ['Backtracking', 'Pattern Matching', 'DFS'],
      simpleMeaning:
        'Prolog searches top-to-bottom using DFS. If a path fails (or you ask for more answers with ";"), it rewinds (backtracks) to the last choice point and tries the next fact.',
      keyPoints: [
        { label: 'Top-Down, Left-Right', text: 'Tries clauses in order; backtracks on failure.' },
      ],
      examWriteup: [
        '1. Top-Down Pattern Matching: Prolog scans clauses from top to bottom and evaluates subgoals left to right using Depth-First Search (DFS), unifying queries with facts/rule heads.',
        '2. Backtracking: If a subgoal fails (or the user asks for another solution with ";"), Prolog automatically rewinds to the most recent choice point, unbinds variables set after that point, and tries the next matching clause.',
      ],
      examTip: 'Draw a quick 2-branch search tree showing backtrack arrow.',
      visualizerKey: 'u9-query',
    },
    {
      id: 'u9-q6',
      number: 6,
      shortTitle: 'Unification & Recursion in Prolog',
      question: 'Explain how unification and recursion work in Prolog.',
      tags: ['Recursion', 'Unification', 'Base Case'],
      simpleMeaning:
        'Recursion lets a rule call itself on a smaller piece (like [H|T] → T) until unification hits a Base Case fact.',
      keyPoints: [
        { label: 'Base Case + Recursive Step', text: 'ancestor(X,Y) :- parent(X,Y). plus ancestor(X,Y) :- parent(X,Z), ancestor(Z,Y).' },
      ],
      examWriteup: [
        '1. How They Work Together: A recursive rule defines a Base Case (fact/terminating condition) and a Recursive Case (rule calling itself on a smaller subproblem).',
        '2. Example: ancestor(X, Y) :- parent(X, Y). (Base) | ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y). (Recursive). At each call, unification binds intermediate variables until the base case succeeds.',
      ],
      examTip: 'Always write Base Case BEFORE the recursive rule to avoid infinite loops.',
      visualizerKey: 'u9-lists',
    },
    {
      id: 'u9-q7',
      number: 7,
      shortTitle: 'Variables in Prolog',
      question: 'What are variables in Prolog and how are they represented?',
      tags: ['Variables', 'Anonymous Variable'],
      simpleMeaning:
        'Variables are placeholders starting with a CAPITAL letter (X, Name) or underscore (_). A lone "_" is the anonymous variable when you don’t care about the value.',
      keyPoints: [
        { label: 'Naming', text: 'Uppercase letter or _ (e.g., X, Student, _temp).' },
        { label: 'Anonymous _', text: 'Matches anything without storing/printing a binding.' },
      ],
      examWriteup: [
        '1. Representation: Variables begin with an uppercase letter (A–Z) or an underscore (_), e.g., X, Result, _temp.',
        '2. Single-Assignment Scope: Within a clause, once a variable binds to a value via unification, it keeps that value unless backtracking occurs.',
        '3. Anonymous Variable (_): Used when a value is needed syntactically but we do not care about its value (e.g., member(X, [X|_]).).',
      ],
      examTip: 'Mention the anonymous variable "_" specifically.',
      visualizerKey: 'u9-query',
    },
    {
      id: 'u9-q8',
      number: 8,
      shortTitle: 'Numeric Functions in Prolog',
      question: 'Explain the use of numeric functions in Prolog with suitable examples.',
      tags: ['Arithmetic', 'is Operator', 'Math'],
      simpleMeaning:
        'Prolog evaluates math using "is" (+, -, *, /, //, mod) and compares numbers using =:=, =\\=, <, >, >=, =<.',
      keyPoints: [
        { label: 'Operators', text: '+, -, *, /, // (int div), mod, sqrt, abs.' },
        { label: 'Evaluation', text: 'X is 10 + 5 * 2. → X = 20.' },
      ],
      examWriteup: [
        '1. Arithmetic Operators: +, -, *, /, // (integer division), mod (remainder), ** (power), sqrt, abs.',
        '2. Evaluation ("is"): Arithmetic expressions are only evaluated when placed on the right-hand side of "is" (e.g., ?- X is 10 + 5 * 2. → X = 20).',
        '3. Numeric Comparisons: =:= (equal), =\\= (not equal), <, >, >=, =< (less than or equal).',
      ],
      examTip: 'Note that <= is written as =< in Prolog!',
      visualizerKey: 'u9-arith',
    },
    {
      id: 'u9-q9',
      number: 9,
      shortTitle: 'Difference Between = and is',
      question: 'Discuss the difference between the = operator and the is operator in arithmetic expressions.',
      tags: ['= vs is', 'Unification', 'Arithmetic'],
      simpleMeaning:
        '"=" does symbolic unification (X = 2+3 binds X to the formula 2+3). "is" actually calculates the math on the right (X is 2+3 gives X = 5).',
      keyPoints: [
        { label: '= (Unify)', text: 'X = 2 + 3 → X = 2+3 (no math evaluated).' },
        { label: 'is (Evaluate)', text: 'X is 2 + 3 → X = 5 (right side must be instantiated).' },
      ],
      examWriteup: [
        '1. "=" (Unification Operator): Performs pure symbolic pattern matching without computing math. Example: ?- X = 2 + 3. binds X to the unevaluated expression 2+3.',
        '2. "is" (Arithmetic Evaluation Operator): Evaluates the arithmetic expression on the right-hand side and unifies the numeric result with the left-hand side. Example: ?- X is 2 + 3. gives X = 5.',
        '3. Key Rule: For "is", all variables on the right-hand side MUST already be bound to numbers.',
      ],
      examTip: 'Show both outputs side-by-side: X = 2+3 vs X = 5.',
      visualizerKey: 'u9-arith',
    },
    {
      id: 'u9-q10',
      number: 10,
      shortTitle: 'List Representation & Processing',
      question: 'Explain list representation and list processing in Prolog with examples.',
      tags: ['Lists', 'Head & Tail', '[H|T]'],
      simpleMeaning:
        'A Prolog list is written in brackets [a, b, c] and split with [Head | Tail] where Head is the first item and Tail is the remaining list.',
      keyPoints: [
        { label: '[H | T]', text: '[1, 2, 3] → H = 1, T = [2, 3].' },
        { label: 'Empty List', text: '[] cannot be split into [H|T].' },
      ],
      examWriteup: [
        '1. List Syntax: An ordered sequence of elements enclosed in square brackets, e.g., [10, 20, 30] or [] (empty list).',
        '2. [Head | Tail] Splitting: The bar "|" separates the first element (Head) from the list of remaining elements (Tail). Example: [10, 20, 30] unifies with [H | T] giving H = 10 and T = [20, 30]. For a 1-element list [a], H = a and T = [].',
        '3. List Processing: Done recursively by handling Head and recursing on Tail until reaching [].',
      ],
      examTip: 'Show [H|T] on a 1-element list [a] → H=a, T=[].',
      visualizerKey: 'u9-lists',
    },
    {
      id: 'u9-q11',
      number: 11,
      shortTitle: 'Program: Element Exists in List',
      question: 'Write a Prolog program to check if an element exists in a list.',
      tags: ['Prolog Program', 'member', 'Lists'],
      simpleMeaning:
        'X is in a list if X is the Head, OR recursively if X is in the Tail.',
      keyPoints: [
        { label: 'Code', text: 'member(X, [X|_]).  member(X, [_|T]) :- member(X, T).' },
      ],
      examWriteup: [
        '1. Logic: An element X belongs to a list if X is the Head of the list (Base Case), OR X belongs to the Tail (Recursive Case).',
        '2. Prolog Code:\n   member(X, [X | _]).\n   member(X, [_ | T]) :- member(X, T).',
        '3. Sample Query: ?- member(20, [10, 20, 30]). → true.',
      ],
      examTip: 'Include a sample query ?- member(3, [1,2,3]). → true.',
      visualizerKey: 'u9-lists',
    },
    {
      id: 'u9-q12',
      number: 12,
      shortTitle: 'Program: Sum of List Numbers',
      question: 'Write a program to find sum of all the numbers of a list.',
      tags: ['Prolog Program', 'sum_list', 'Recursion'],
      simpleMeaning:
        'Sum of [] is 0. Sum of [H|T] is H + Sum(T).',
      keyPoints: [
        { label: 'Code', text: 'sum([], 0).  sum([H|T], S) :- sum(T, S1), S is H + S1.' },
      ],
      examWriteup: [
        '1. Logic: Sum of an empty list is 0. For [H|T], compute sum S1 of Tail T, then add H.',
        '2. Prolog Code:\n   sum([], 0).\n   sum([H | T], S) :- sum(T, S1), S is H + S1.',
        '3. Sample Query: ?- sum([10, 20, 30], S). → S = 60.',
      ],
      examTip: 'Use "is" for S is H + S1, not "=".',
      visualizerKey: 'u9-lists',
    },
    {
      id: 'u9-q13',
      number: 13,
      shortTitle: 'Program: Maximum Number in List',
      question: 'Write a program to find the maximum number from a list.',
      tags: ['Prolog Program', 'max_list', 'Recursion'],
      simpleMeaning:
        'Max of [X] is X. For [H|T], find Max of T (call it M), then pick whichever is larger between H and M.',
      keyPoints: [
        { label: 'Code', text: 'max([X], X).  max([H|T], M) :- max(T, M1), (H > M1 -> M = H ; M = M1).' },
      ],
      examWriteup: [
        '1. Logic: The maximum of a 1-element list [X] is X. For [H|T], find max M1 of Tail T and compare H with M1.',
        '2. Prolog Code:\n   max([X], X).\n   max([H | T], M) :- max(T, M1), (H > M1 -> M = H ; M = M1).',
        '3. Sample Query: ?- max([10, 30, 20], M). → M = 30.',
      ],
      examTip: 'Base case is a 1-element list [X], not empty [].',
      visualizerKey: 'u9-lists',
    },
    {
      id: 'u9-q14',
      number: 14,
      shortTitle: 'Program: Reverse a List',
      question: 'Write and explain a Prolog program to reverse a list.',
      tags: ['Prolog Program', 'reverse', 'append'],
      simpleMeaning:
        'Reverse of [] is []. Reverse of [H|T] reverses T first, then appends [H] at the end.',
      keyPoints: [
        { label: 'Code', text: 'rev([], []).  rev([H|T], R) :- rev(T, RT), append(RT, [H], R).' },
      ],
      examWriteup: [
        '1. Logic: Reversing [] gives []. To reverse [H|T], recursively reverse Tail T to get RT, then append [H] to the end of RT.',
        '2. Prolog Code:\n   rev([], []).\n   rev([H | T], R) :- rev(T, RT), append(RT, [H], R).',
        '3. Sample Query: ?- rev([1, 2, 3], R). → R = [3, 2, 1].',
      ],
      examTip: 'Also define append([], L, L) if writing from scratch.',
      visualizerKey: 'u9-lists',
    },
    {
      id: 'u9-q15',
      number: 15,
      shortTitle: 'Recursive Definitions in Lists',
      question: 'Discuss how recursive definitions are used in list manipulation.',
      tags: ['Recursion', 'Lists', 'Base Case'],
      simpleMeaning:
        'Since Prolog has no for/while loops, every list task splits [H|T], processes H, and recurses on T until hitting [].',
      keyPoints: [
        { label: 'Pattern', text: 'Base clause on [] or [X], recursive clause on [H|T].' },
      ],
      examWriteup: [
        '1. Why Recursion? Prolog has no for/while loops; recursion is the primary way to traverse lists of arbitrary length.',
        '2. Standard 2-Clause Pattern: (a) Base Clause handles [] (or [X]) to stop recursion. (b) Recursive Clause splits [H | T], processes H, and calls itself on smaller Tail T (e.g., sum, length, member, reverse).',
      ],
      examTip: 'Explain why Prolog uses recursion instead of loops.',
      visualizerKey: 'u9-lists',
    },
    {
      id: 'u9-q16',
      number: 16,
      shortTitle: 'Travelling Salesman Problem (TSP)',
      question: 'Solve Travelling Salesman Problem using any AI technique.',
      tags: ['TSP', 'Heuristic', 'Nearest Neighbor'],
      simpleMeaning:
        'Visit every city exactly once and return home with the minimum total distance—solved using Nearest Neighbor heuristic, Branch & Bound, or Genetic Algorithms.',
      keyPoints: [
        { label: 'Nearest Neighbor', text: 'Start at city A, always jump to closest unvisited city, return to A.' },
      ],
      examWriteup: [
        '1. Problem Statement: Given N cities and pairwise distances, find the shortest closed tour visiting every city exactly once and returning to the starting city.',
        '2. Nearest Neighbor Heuristic Steps: (1) Pick start city A. (2) Repeatedly move to the closest unvisited city. (3) Once all cities are visited, return to A.',
        '3. Example Trace (4 cities A,B,C,D): A → B (10) → D (25) → C (30) → A (15) = Total Cost 80.',
        '4. Other AI Approaches: Branch & Bound, A* with MST heuristic, or Genetic Algorithms.',
      ],
      examTip: 'Show a 4-city distance table and trace the tour cost.',
      visualizerKey: 'u9-tsp',
    },
    {
      id: 'u9-q17',
      number: 17,
      shortTitle: 'Program: Set Intersection',
      question: 'Write a program for finding a set, which is result of the intersection of the two given sets.',
      tags: ['Prolog Program', 'intersect', 'Sets'],
      simpleMeaning:
        'For each item H in list 1: if member(H, L2), keep H in result; otherwise skip H and recurse on Tail.',
      keyPoints: [
        { label: 'Code', text: 'intersect([], _, []).  intersect([H|T], L2, [H|R]) :- member(H, L2), !, intersect(T, L2, R).' },
      ],
      examWriteup: [
        '1. Logic: For each element H of Set 1, if H is a member of Set 2, include H in the result; otherwise skip H and continue on Tail T.',
        '2. Prolog Code:\n   intersect([], _, []).\n   intersect([H|T], L2, [H|R]) :- member(H, L2), !, intersect(T, L2, R).\n   intersect([_|T], L2, R) :- intersect(T, L2, R).',
        '3. Sample Query: ?- intersect([1,2,3], [2,3,4], A). → A = [2, 3].',
      ],
      examTip: 'Include the second clause for when H is NOT in L2.',
      visualizerKey: 'u9-lists',
    },
    {
      id: 'u9-q18',
      number: 18,
      shortTitle: 'Program: Merge Two Ordered Lists',
      question: 'Write a program to merge two sequentially ordered (ascending) lists into one ordered list.',
      tags: ['Prolog Program', 'merge', 'Sorted Lists'],
      simpleMeaning:
        'Compare the two heads H1 and H2: put the smaller head first in output and recurse with the remaining items.',
      keyPoints: [
        { label: 'Code', text: 'merge([H1|T1], [H2|T2], [H1|R]) :- H1 =< H2, !, merge(T1, [H2|T2], R).' },
      ],
      examWriteup: [
        '1. Logic: Compare heads H1 and H2 of the two sorted lists; place the smaller head first in the output and recursively merge the rest.',
        '2. Prolog Code:\n   merge([], L, L).\n   merge(L, [], L).\n   merge([H1|T1], [H2|T2], [H1|R]) :- H1 =< H2, !, merge(T1, [H2|T2], R).\n   merge([H1|T1], [H2|T2], [H2|R]) :- merge([H1|T1], T2, R).',
        '3. Sample Query: ?- merge([1,3,5,7], [0,2,4,6], L). → L = [0,1,2,3,4,5,6,7].',
      ],
      examTip: 'Handle empty base cases merge([], L, L) and merge(L, [], L).',
      visualizerKey: 'u9-lists',
    },
    {
      id: 'u9-q19',
      number: 19,
      shortTitle: 'Program: Factorial of a Number',
      question: 'Write a program to find the factorial of a number.',
      tags: ['Prolog Program', 'factorial', 'Recursion'],
      simpleMeaning:
        '0! = 1. For N > 0, compute N1 is N - 1, find F1 = fact(N1), and multiply F is N * F1.',
      keyPoints: [
        { label: 'Code', text: 'fact(0, 1).  fact(N, F) :- N > 0, N1 is N - 1, fact(N1, F1), F is N * F1.' },
      ],
      examWriteup: [
        '1. Logic: Base Case: fact(0, 1). Recursive Case: for N > 0, compute N1 = N - 1, find F1 = fact(N1), then F = N * F1.',
        '2. Prolog Code:\n   fact(0, 1).\n   fact(N, F) :- N > 0, N1 is N - 1, fact(N1, F1), F is N * F1.',
        '3. Sample Query: ?- fact(5, F). → F = 120.',
      ],
      examTip: 'Include N > 0 guard so backtracking doesn’t go into negative numbers.',
      visualizerKey: 'u9-arith',
    },
    {
      id: 'u9-q20',
      number: 20,
      shortTitle: 'Prolog Terms (Cut, Fail, Clauses, etc.)',
      question: 'Explain following terms: Clauses, Predicates, Domains, Goal, Cut, Fail, Inference engine.',
      tags: ['Prolog Terms', 'Cut !', 'Fail'],
      simpleMeaning:
        'Core Prolog vocabulary: Clauses = facts/rules, Cut (!) = freeze choices/stop backtracking, Fail = force backtracking, Inference Engine = the solver.',
      keyPoints: [
        { label: 'Cut (!)', text: 'Commits to current branch and prevents backtracking past it.' },
        { label: 'Fail', text: 'Built-in predicate that always fails to force backtracking.' },
        { label: 'Clauses & Predicates', text: 'Facts/rules defining named relationships.' },
      ],
      examWriteup: [
        '1. Clauses: The basic statements (facts and rules) that make up a Prolog program, each ending with a period.',
        '2. Predicates: Named relationships with a fixed number of arguments (arity), e.g., parent/2.',
        '3. Domains: Data type declarations (integer, symbol, string) used in typed Prolog dialects like Turbo Prolog.',
        '4. Goal: The query submitted by the user (e.g., ?- mortal(socrates).) for Prolog to prove.',
        '5. Cut (!): A built-in control operator that commits to choices made so far and blocks backtracking past the cut.',
        '6. Fail: A built-in predicate that always evaluates to false, used to force backtracking through all solutions.',
        '7. Inference Engine: Prolog’s built-in solver that uses Unification, Backward Chaining, and DFS backtracking.',
      ],
      examTip: 'Give 1–2 crisp lines + mini example for each of the 7 terms.',
      visualizerKey: 'u9-terms',
    },
  ],
};
