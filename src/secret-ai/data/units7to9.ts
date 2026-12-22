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
        "Ans. What is the Blocks World Problem?",
        "The Blocks World is a simple, classic puzzle domain used in AI to teach and test automated planning (figuring out a step-by-step plan of actions).",
        "•  Setup: There is a flat table, a few labeled square blocks (like A, B, C, D) resting on the table or stacked on each other, and one robotic arm that can pick up and move one block at a time.",
        "•  Goal: Find a valid sequence of moves to rearrange the blocks from a starting arrangement (Initial State) into a target arrangement (Goal State)."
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
        "Ans. Common Assumptions in Blocks World",
        "•  1. Unlimited Table Space: The table is large enough to hold all blocks side-by-side at once.",
        "•  2. Same-Size Blocks: All blocks are identical cubes; only one block can sit directly on top of another.",
        "•  3. Single Robot Arm: There is only one arm, and it can hold only one block at a time.",
        "•  4. Top-Only Access: You can only pick up a block if its top is clear (no other block is sitting on it).",
        "•  5. Predictable & Static World: Moves never fail, blocks never fall on their own, and nothing else moves them.",
        "•  6. Full Knowledge: The planner always knows the exact position of every block."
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
        "Ans. Four Basic Operators in Blocks World (STRIPS)",
        "In the standard STRIPS planning system, the robotic arm uses 4 basic actions. Each action has Preconditions (what must be true before), an Add List (new facts made true), and a Delete List (old facts removed):",
        "Action | Preconditions (Needed) | Add List (Becomes True) | Delete List (Removed)\nPICKUP(x) | ONTABLE(x), CLEAR(x), ARMEMPTY | HOLDING(x) | ONTABLE(x), CLEAR(x), ARMEMPTY\nPUTDOWN(x) | HOLDING(x) | ONTABLE(x), CLEAR(x), ARMEMPTY | HOLDING(x)\nUNSTACK(x, y) | ON(x, y), CLEAR(x), ARMEMPTY | HOLDING(x), CLEAR(y) | ON(x, y), CLEAR(x), ARMEMPTY\nSTACK(x, y) | HOLDING(x), CLEAR(y) | ON(x, y), CLEAR(x), ARMEMPTY | HOLDING(x), CLEAR(y)",
        "Easy tip: PICKUP/PUTDOWN = Table ↔ Arm  |  UNSTACK/STACK = Another Block ↔ Arm."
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
        "Ans. Search Strategies Used in Blocks World",
        "Instead of blind search (BFS/DFS), Blocks World uses goal-directed and heuristic strategies:",
        "•  1. Means-Ends Analysis (MEA): Looks at the difference between the current board and the goal board, and picks actions that reduce that difference.",
        "•  2. Goal Stack Planning (Backward Search): Starts from the goal and works backward using a stack to find actions that achieve each goal.",
        "•  3. Informed / Heuristic Search (A*): Uses heuristic scores (like counting misplaced blocks) to reach the goal faster.",
        "•  4. Partial-Order (Nonlinear) Planning: Avoids locking step order too early so subgoals don't clash (solves the Sussman Anomaly)."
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
        "Ans. 1. Example of Blocks World (Sussman Anomaly)",
        "Initial State:          Goal State:",
        "[C]                     [A]",
        "[A]   [B]               [B]",
        "===============         ====[C]====",
        "(Table)               (Table)",
        "Initial State: ON(C, A), ONTABLE(A), ONTABLE(B), CLEAR(C), CLEAR(B), ARMEMPTYGoal State: ON(A, B), ON(B, C), ONTABLE(C)Correct Plan: 1. UNSTACK(C, A) → 2. PUTDOWN(C) → 3. PICKUP(B) → 4. STACK(B, C) → 5. PICKUP(A) → 6. STACK(A, B).",
        "2. How It Demonstrates AI Planning Concepts",
        "•  State & Action Representation: Shows how physical tasks are written using simple predicates and Precondition/Add/Delete lists.",
        "•  Breaking Goals into Subgoals: Splits the big goal (ON(A,B) ∧ ON(B,C)) into smaller steps.",
        "•  Subgoal Conflict (Sussman Anomaly): If you put A on B first, you have to take A off again to put B on C! This famous example proves why action ordering and nonlinear planning matter."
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
        "Ans. Representation of States, Actions, and Goals",
        "•  1. States: Written as a list (conjunction) of true facts using 5 simple predicates:ON(x, y) (x is on y), ONTABLE(x) (x is on table), CLEAR(x) (nothing is on x), HOLDING(x) (arm holds x), ARMEMPTY (arm is free).",
        "•  2. Actions (Operators): Each action has 3 lists: Precondition List (must be true before), Add List (added after), and Delete List (removed after).",
        "•  3. Goals: Written as the target facts we want true at the end, e.g.: ON(A, B) ∧ ON(B, C)."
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
        "Ans. Step-by-Step Planning Illustration",
        "Initial State: ON(B, A), ONTABLE(A), ONTABLE(C), CLEAR(B), CLEAR(C), ARMEMPTYGoal State: ON(A, B), ON(B, C), ONTABLE(C)",
        "Step | Action Chosen | Why Chosen | New State Facts\n1 | UNSTACK(B, A) | Need to clear A and pick up B. | HOLDING(B), CLEAR(A), ONTABLE(A), CLEAR(C)\n2 | STACK(B, C) | Directly satisfies ON(B, C). | ON(B, C), CLEAR(B), CLEAR(A), ARMEMPTY\n3 | PICKUP(A) | Need to hold A to put it on B. | HOLDING(A), ON(B, C), CLEAR(B)\n4 | STACK(A, B) | Directly satisfies ON(A, B). | ON(A, B), ON(B, C), ONTABLE(C), ARMEMPTY"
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
        "Ans. Main Components of an AI Planning System",
        "•  1. World Model (Knowledge Base): Stores the initial state, goal state, and available actions (operators).",
        "•  2. Planner (Brain / Search Engine): Finds a valid sequence of actions to get from start to goal.",
        "•  3. Plan Memory: Stores the generated step-by-step plan and subgoals.",
        "•  4. Execution Module: Carries out the planned actions in the real world (e.g., moves the robot arm).",
        "•  5. Monitoring & Replanning Module: Watches via sensors to check if actions worked, and fixes the plan if something goes wrong."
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
        "Ans. Role of the Planner",
        "The planner is the decision-making engine that creates a valid, efficient sequence of steps to reach the goal. Its main jobs are: (1) choosing actions that satisfy missing goals, (2) setting up unmet preconditions as new subgoals, (3) ordering actions so they don't clash, and (4) keeping the plan as short as possible."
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
        "Ans. Plan Execution and Monitoring",
        "•  Plan Execution: Actually carrying out the planned steps one by one in the real world using actuators (like a robot arm).",
        "•  Plan Monitoring: Watching the environment during/after each step (via sensors/cameras) to make sure the action succeeded. If an unexpected error happens, it triggers replanning."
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
        "Ans. Interaction Between Knowledge Representation and Inference",
        "•  Knowledge Representation (KR) = What We Know: Stores facts about the world, goals, and action rules (Preconditions, Add/Delete lists) in a structured format.",
        "•  Inference = How We Think: Uses that stored knowledge to check if an action's preconditions are met, calculate the new state after an action, and deduce which actions lead to the goal."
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
        "Ans. Goal Stack Planning",
        "Goal Stack Planning (used in the classic STRIPS planner) is a linear planning method that uses a single LIFO stack to store goals, subgoals, and actions, solving goals one after another in a straight sequence."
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
        "Ans. Definition of Goal Stack",
        "A goal stack is a Last-In, First-Out (LIFO) stack data structure that holds unsatisfied goals, smaller subgoals, and chosen actions whose preconditions still need to be fulfilled. The item on top of the stack is always the immediate task being worked on."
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
        "Ans. Handling Subgoals in Goal Stack Planning",
        "•  1. Push Goals: Push the full compound goal (G1 ∧ G2) onto the stack, then push individual subgoals (G1, G2) above it.",
        "•  2. If Top is Already True: Simply pop it off the stack.",
        "•  3. If Top is False: Pop it, push an action that makes it true, and push that action's preconditions on top.",
        "•  4. If Top is an Action: Its preconditions are met! Pop it, update the current world state, and add it to the final plan.",
        "•  5. Re-Check Compound Goal: When the compound goal reaches the top again, re-check all subgoals in case solving one undid another."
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
        "Ans. Advantages of Goal Stack Planning",
        "•  Simple & Easy to Implement: Uses just one LIFO stack and one current world state.",
        "•  Goal-Directed (No Blind Search): Only looks at actions that actually help reach the goal.",
        "•  Low Memory Usage: Much lighter than storing full search trees."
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
        "Ans. Limitations of Goal Stack Planning",
        "•  Subgoal Conflict (Sussman Anomaly): Solving one subgoal completely before starting the next can accidentally undo an earlier subgoal.",
        "•  Longer (Non-Optimal) Plans: May produce extra unnecessary steps (undoing and redoing work).",
        "•  Order Sensitive: If subgoals are pushed in a bad order, it wastes time backtracking."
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
        "Ans. Nonlinear Planning (Partial-Order Planning)",
        "Nonlinear Planning (also called Partial-Order Planning) does not force a strict step-by-step order too early. Instead, it uses a least-commitment strategy: it works on subgoals independently and only adds ordering rules when two steps conflict (solving the Sussman Anomaly cleanly)."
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
        "Ans. Linear Planning vs Nonlinear Planning",
        "Point | Linear Planning | Nonlinear Planning\nStep Ordering | Strict total order from start to finish. | Partial order; locks order only when needed.\nSubgoals | Solves one subgoal fully before the next. | Works on multiple subgoals and mixes steps.\nSussman Anomaly | Struggles; creates extra steps. | Solves cleanly with the shortest plan.\nExamples | STRIPS, Goal Stack Planning. | NOAH, NONLIN, TWEAK, POP."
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
        "Ans. Hierarchical Planning (HTN Planning)",
        "Hierarchical Planning (Hierarchical Task Network / HTN) solves big problems using divide-and-conquer: it starts with a high-level abstract plan (e.g., “Travel to Delhi”) and breaks it down step-by-step into small concrete actions (e.g., “Book Ticket → Pack Bag → Take Cab → Board Flight”), drastically reducing search time."
],
      examTip: 'Give the Travel / ABSTRIPS example.',
      visualizerKey: 'u7-nonlinear',
    },
    {
      id: 'u7-q20',
      number: 20,
      shortTitle: 'TWEAK Constraint Posting & Reactive Systems',
      question: 'Explain Nonlinear Planning using Constraint Posting (TWEAK) and Reactive Systems (College Syllabus Unit 7).',
      tags: ['Syllabus', 'TWEAK', 'Reactive Systems'],
      simpleMeaning:
        'TWEAK builds a flexible plan using 5 smart rules (Step Addition, Promotion, Declobbering, Simple Establishment, Separation) so steps don’t ruin each other. Reactive Systems skip long planning and react instantly to sensors.',
      keyPoints: [
        { label: 'Step Addition', text: 'Insert new operators to satisfy unachieved preconditions.' },
        { label: 'Promotion & Declobbering', text: 'Add ordering constraints (<) or insert a restoring step between conflicting steps.' },
        { label: 'Reactive Systems', text: 'Direct Sense → Action mapping for dynamic real-time worlds.' },
      ],
      examWriteup: [
        '1. Constraint Posting (TWEAK) Heuristics (Rich & Knight):',
        '• Step Addition: Introduce new operators whose post-conditions achieve unsatisfied preconditions.',
        '• Promotion: Constrain one step to come before another (e.g., PICKUP(B) < STACK(A,B)) so preconditions stay intact.',
        '• Declobbering: Insert a step S2 between S1 and S3 when S1 clobbers (deletes) a precondition needed by S3.',
        '• Simple Establishment & Separation: Bind variables (x = C) to match state facts, or force variables unequal (x ≠ y).',
        '2. Reactive Systems: Unlike classical planners that assume a static world, reactive systems (e.g., Brooks’ Subsumption Architecture) react immediately to real-time sensor inputs without building a full long-term plan.',
      ],
      examTip: 'Name all 5 TWEAK heuristics clearly—they come directly from your college notes (Ch. 8).',
      visualizerKey: 'u7-tweak',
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
        "Ans. What is Statistical Learning in AI?",
        "Statistical Learning is a branch of AI that uses probability and statistics to learn patterns from data and make predictions under uncertainty. Instead of writing fixed IF–THEN rules, the computer studies past examples and learns a mathematical relationship Y = f(X) + noise."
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
        "Ans. Statistical Learning vs Symbolic Learning",
        "Point | Statistical Learning | Symbolic Learning\nHow Knowledge is Stored | Numbers, probabilities, and mathematical curves. | Human-readable rules, symbols, and logic (IF–THEN).\nHandling Noise / Doubt | Handles messy/noisy data naturally using probabilities. | Mostly rigid True/False; struggles with noisy data.\nHow It Learns | Fits parameters by minimizing error on data. | Uses logical rules and generalization.\nExamples | Naive Bayes, Linear/Logistic Regression, SVM. | Prolog rules, Decision Rules, Expert Systems."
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
        "Ans. Main Goal of Statistical Learning",
        "The main goal is to learn a model from training examples that generalizes well to new, unseen test data (not just memorizing the training data). Specifically, it aims to minimize prediction errors, balance underfitting vs. overfitting, and support both accurate prediction and understanding relationships (inference)."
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
        "Ans. Common Statistical Learning Algorithms",
        "•  Predicting Numbers (Regression): Linear Regression, Ridge/Lasso Regression.",
        "•  Predicting Categories (Classification): Logistic Regression, Naive Bayes, Support Vector Machines (SVM), k-Nearest Neighbors (k-NN), Decision Trees, Random Forests.",
        "•  Probabilistic & Hidden-Variable Models: Hidden Markov Models (HMM), Gaussian Mixture Models (GMM), Expectation-Maximization (EM).",
        "•  Grouping (Clustering): k-Means Clustering, Principal Component Analysis (PCA)."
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
        "Ans. Supervised vs Unsupervised Statistical Learning",
        "•  Supervised Learning: Trained on labeled data (both input X and answer Y). Statistically, it estimates P(Y | X)—the chance of output Y given input X. Used for Regression (house prices) and Classification (spam vs. normal).",
        "•  Unsupervised Learning: Trained on unlabeled data (only input X, no answer Y). Statistically, it estimates P(X) to find hidden groups or structure. Used for Clustering (customer segments) and Dimensionality Reduction (PCA)."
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
        "Ans. Common Assumptions in Statistical Learning",
        "•  1. i.i.d. Assumption: Training and test examples are drawn independently from the same real-world distribution.",
        "•  2. Stationarity: Patterns in the future test data behave like the past training data.",
        "•  3. Smoothness: Similar inputs generally lead to similar outputs.",
        "•  4. Model-Specific Assumptions: Linear Regression assumes a straight-line trend; Naive Bayes assumes features are independent."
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
        "Ans. Hypothesis Space (H)",
        "The Hypothesis Space (H) is the complete menu of candidate models/formulas that a learning algorithm is allowed to pick from to fit the data. Example: In linear regression, H is the set of all possible straight lines y = mx + c. If H is too small → Underfitting; if H is too large → Overfitting."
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
        "Ans. Loss Function & Example",
        "A Loss Function L(y, ŷ) is a mistake meter that measures how far the model's prediction (ŷ) is from the true answer (y). During training, the model adjusts itself to make this loss as small as possible.",
        "Example (Squared Error Loss): L(y, ŷ) = (y - ŷ)². If real house price is 50 and predicted is 46, the loss is (50 - 46)² = 16."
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
        "Ans. Role of Probability in Statistical Learning",
        "•  1. Handles Noise & Doubt: Models messy real-world data using chances instead of rigid True/False rules.",
        "•  2. Parameter Estimation (MLE / MAP): Helps find the most likely model parameters given the training data.",
        "•  3. Updates Beliefs (Bayes' Theorem): Updates predictions whenever new evidence arrives.",
        "•  4. Confidence Scores: Outputs probabilities (e.g., '90% chance of spam') so we can make safer decisions."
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
        "Ans. Generative vs Discriminative Models",
        "Point | Generative Models | Discriminative Models\nWhat They Learn | Joint probability P(X, Y) — how each class looks. | Conditional probability P(Y | X) — the boundary between classes.\nGenerate New Data? | Yes, can generate new synthetic examples. | No, only predicts labels.\nExamples | Naive Bayes, HMM, GMM, LDA. | Logistic Regression, SVM, Neural Networks."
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
        "Ans. Statistical Learning vs Other AI Learning Methods",
        "Statistical learning learns patterns by fitting mathematical and probabilistic models to data. It differs from other AI learning methods:",
        "•  vs. Symbolic Learning: Symbolic learning builds rigid logical IF–THEN rules; statistical learning uses continuous weights and probabilities to handle noise.",
        "•  vs. Reinforcement Learning (RL): Statistical learning learns from a fixed dataset with examples; RL learns through trial-and-error using rewards and punishments.",
        "•  vs. Genetic Algorithms: Genetic algorithms search via random mutation/crossover; statistical learning optimizes mathematically using loss functions."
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
        "Ans. General Framework of a Statistical Learning Problem",
        "•  1. Collect & Clean Data: Gather sample inputs/outputs and clean missing or noisy values.",
        "•  2. Choose Hypothesis Space: Pick a model family (e.g., linear model, tree, SVM).",
        "•  3. Define Loss Function: Pick how errors are measured (MSE for numbers, Cross-Entropy for classes).",
        "•  4. Train (Optimize): Find model parameters that minimize training error.",
        "•  5. Validate & Test: Tune settings on validation data and check final accuracy on unseen test data."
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
        "Ans. Prediction vs Inference",
        "•  1. Prediction (What will happen?): Focuses purely on getting the most accurate output Ŷ (even with complex 'black-box' models). Example: Predicting credit card fraud or tomorrow's electricity demand.",
        "•  2. Inference (Why does it happen?): Focuses on understanding which input factors matter and how much (prefers simple, readable models like Linear Regression). Example: Finding how much smoking and diet increase heart disease risk."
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
        "Ans. Parametric vs Non-Parametric Models",
        "Point | Parametric Models | Non-Parametric Models\nShape Assumption | Assumes a fixed formula shape beforehand (e.g., straight line). | Makes no fixed shape assumption; adapts to data.\nNumber of Parameters | Fixed and finite. | Grows as training data grows.\nData & Speed | Needs less data; fast to train. | Needs more data; slower to predict.\nExamples | Linear/Logistic Regression, Naive Bayes. | k-NN, Decision Trees, Kernel SVM."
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
        "Ans. Hidden (Latent) Variables",
        "Hidden (latent) variables are variables that are not directly recorded in the dataset, but are inferred because they explain the patterns we see in the recorded data. Models with hidden variables are commonly trained using the Expectation-Maximization (EM) algorithm."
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
        "Ans. Example of a Problem with Hidden Variables",
        "•  Example 1 – Customer Grouping (GMM): We observe a customer's age and spending (observed), while their true segment label: Budget / Regular / Premium (hidden) is inferred by the EM algorithm.",
        "•  Example 2 – Speech Recognition (HMM): The microphone records sound waves (observed), while the spoken words (hidden) are inferred by a Hidden Markov Model."
],
      examTip: 'Use either the Hidden Coin Flip / Crowd Height or Medical Disease-Symptom example.',
      visualizerKey: 'u8-gendisc',
    },
    {
      id: 'u8-q17',
      number: 17,
      shortTitle: 'Complete Data & EM Algorithm',
      question: 'Explain Learning with Complete Data vs Learning with Hidden Variables (EM Algorithm) (College Syllabus Unit 8).',
      tags: ['Syllabus', 'EM Algorithm', 'Complete Data'],
      simpleMeaning:
        'When every column in your dataset is filled in (Complete Data), you just count frequencies or use Maximum Likelihood. When a column is missing/hidden, the EM Algorithm alternates between guessing the missing values (E-step) and updating the model (M-step)!',
      keyPoints: [
        { label: 'Complete Data', text: 'All variables observed → closed-form Maximum Likelihood (MLE) / Naive Bayes.' },
        { label: 'E-Step (Expectation)', text: 'Compute expected probabilities of hidden variables using current parameters.' },
        { label: 'M-Step (Maximization)', text: 'Update parameters to maximize expected log-likelihood.' },
      ],
      examWriteup: [
        '1. Learning with Complete Data: Every training example has values for all variables. Parameters (like mean, variance, or conditional probabilities in Bayes Nets / Naive Bayes) are estimated directly in one step using Maximum Likelihood Estimation (MLE) by counting frequencies.',
        '2. Learning with Hidden Variables (EM Algorithm): When some variables are unobserved (e.g., cluster membership in a Gaussian Mixture Model), direct counting fails. Expectation-Maximization (EM) solves this iteratively:',
        '• Step 0 (Initialize): Pick initial parameter guesses θ.',
        '• E-Step (Expectation): Using current θ, compute soft expected values/probabilities for the hidden variables.',
        '• M-Step (Maximization): Treat those soft probabilities as weights and re-estimate θ to maximize likelihood. Repeat until convergence.',
      ],
      examTip: 'Write the 2-step E-Step ↔ M-Step loop clearly.',
      visualizerKey: 'u8-em',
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
        "Ans. Programming Paradigm of Prolog",
        "Prolog (Programming in Logic) uses the Declarative / Logic Programming paradigm based on First-Order Predicate Logic. Unlike C or Java where you write step-by-step instructions (how to solve), in Prolog you simply state what facts and rules are true, and Prolog's built-in inference engine finds the answer."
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
        "Ans. Fact, Rule, and Query",
        "•  Fact: A simple statement that is always true (e.g., likes(ram, mango).).",
        "•  Rule: A conditional 'IF' statement defining a relationship using :- (e.g., mortal(X) :- human(X). means X is mortal IF X is human).",
        "•  Query (Goal): A question asked at the ?- prompt to check if something is true or find values (e.g., ?- likes(ram, X).)."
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
        "Ans. Unification in Prolog",
        "Unification is Prolog's two-way pattern matching process that tries to make two expressions identical by binding variables on either side. Example: father(X, rohit) unifies with father(amit, Y) giving X = amit, Y = rohit."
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
        "Ans. Basic Syntax of Prolog",
        "•  Period (.): Every fact, rule, and query must end with a period.",
        "•  Lowercase vs Uppercase: Constants/names start with lowercase (ram, parent); variables start with UPPERCASE or _ (X, Who).",
        "•  Symbols:  :- = IF,  , = AND,  ; = OR,  % = comment.",
        "% Facts",
        "parent(raj, amit).",
        "parent(amit, rohit).",
        "% Rule",
        "grandparent(X, Z) :- parent(X, Y), parent(Y, Z).",
        "% Query",
        "?- grandparent(raj, Who).   % Output: Who = rohit."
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
        "Ans. Working Principle: Pattern Matching & Backtracking",
        "•  1. Top-to-Bottom Search: Prolog scans the program from top to bottom for a matching fact or rule.",
        "•  2. Pattern Matching (Unification): Binds variables to match the query.",
        "•  3. Left-to-Right Subgoals: Solves conditions inside a rule from left to right.",
        "•  4. Backtracking: If a step fails, Prolog goes back to the last choice point, undoes variable bindings made there, and tries the next matching rule."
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
        "Ans. Unification and Recursion in Prolog",
        "Since Prolog has no traditional for/while loops, repetition is done using recursion + unification: a Base Case stops recursion when the smallest input unifies (like empty list []), and a Recursive Case uses unification [H|T] to split off one element and call itself on the smaller tail T."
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
        "Ans. Variables in Prolog",
        "•  Named Variables: Start with an uppercase letter (A–Z) or underscore (_), e.g., X, Sum, Student_Name.",
        "•  Anonymous Variable (_): A single underscore _ is used when we don't care about a value (e.g., parent(X, _))."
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
        "Ans. Numeric Functions in Prolog",
        "Prolog uses the is operator to evaluate math expressions (+, -, *, /, //, mod, **), built-in functions (abs, sqrt, max, min), and comparisons (=:=, =\\=, <, >, =<, >=):",
        "?- X is 10 + 5 * 2.            % X = 20",
        "?- Y is 17 // 5, R is 17 mod 5. % Y = 3, R = 2",
        "?- Z is sqrt(49).               % Z = 7.0"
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
        "Ans. Difference Between = and is Operator",
        "Point | = (Unification Operator) | is (Arithmetic Operator)\nWhat It Does | Matches two structures without calculating. | Calculates the right-hand math expression.\nExample | ?- X = 2 + 3.  →  X = 2+3 | ?- X is 2 + 3.  →  X = 5\nCheck Equality | ?- 5 = 2 + 3.  →  false | ?- 5 is 2 + 3.  →  true"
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
        "Ans. List Representation and Processing",
        "A list is written in square brackets like [10, 20, 30] (empty list = []). Using [Head | Tail] notation, [H|T] = [a, b, c] splits H = a (first item) and T = [b, c] (rest of list).",
        "print_list([]).",
        "print_list([H|T]) :- write(H), nl, print_list(T)."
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
        "Ans. Prolog Program: Element Membership",
        "exists(X, [X|_]).",
        "exists(X, [_|T]) :- exists(X, T).",
        "% Query: ?- exists(3, [1, 2, 3, 4]). -> true."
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
        "Ans. Prolog Program: Sum of List Elements",
        "sum_list([], 0).",
        "sum_list([H|T], Sum) :- sum_list(T, TailSum), Sum is H + TailSum.",
        "% Query: ?- sum_list([10, 20, 30, 5], S). -> S = 65."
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
        "Ans. Prolog Program: Maximum Element in a List",
        "max_list([X], X).",
        "max_list([H|T], H) :- max_list(T, M1), H >= M1.",
        "max_list([H|T], M1) :- max_list(T, M1), H < M1.",
        "% Query: ?- max_list([12, 45, 7, 89, 23], Max). -> Max = 89."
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
        "Ans. Prolog Program: Reverse a List",
        "reverse_list(List, Reversed) :- rev_acc(List, [], Reversed).",
        "rev_acc([], Acc, Acc).",
        "rev_acc([H|T], Acc, Reversed) :- rev_acc(T, [H|Acc], Reversed).",
        "% Query: ?- reverse_list([1, 2, 3, 4], R). -> R = [4, 3, 2, 1].",
        "Explanation: An accumulator Acc starts empty []. Each head H is placed onto the front of Acc, so when the list becomes empty, Acc holds the reversed list."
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
        "Ans. Recursive Definitions in List Manipulation",
        "Every list predicate uses two parts: (1) a Base Case for the empty list [] (or 1-element list [X]) to stop recursion, and (2) a Recursive Step that splits [H|T], processes H, and calls itself on the shorter tail T until T reaches the base case."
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
        "Ans. Solving TSP using Nearest Neighbor Heuristic (4 Cities)",
        "From \\ To | A | B | C | D\nA | 0 | 10 | 15 | 20\nB | 10 | 0 | 35 | 25\nC | 15 | 35 | 0 | 30\nD | 20 | 25 | 30 | 0",
        "•  Step 1: Start at A → nearest unvisited is B (cost 10).",
        "•  Step 2: From B → nearest unvisited is D (cost 25).",
        "•  Step 3: From D → only remaining is C (cost 30), then return to A (cost 15).",
        "Final Tour: A → B → D → C → A  |  Total Cost = 10 + 25 + 30 + 15 = 80."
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
        "Ans. Prolog Program: Intersection of Two Sets",
        "member_of(X, [X|_]).",
        "member_of(X, [_|T]) :- member_of(X, T).",
        "intersect([], _, []).",
        "intersect([H|T], Set2, [H|Res]) :- member_of(H, Set2), !, intersect(T, Set2, Res).",
        "intersect([_|T], Set2, Res) :- intersect(T, Set2, Res).",
        "% ?- intersect([1,2,3], [2,3,4], A). -> A = [2, 3]",
        "% ?- intersect([d,f,g], [a,b,c], X). -> X = []"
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
        "Ans. Prolog Program: Merge Two Sorted Lists",
        "merge([], L, L).",
        "merge(L, [], L).",
        "merge([H1|T1], [H2|T2], [H1|R]) :- H1 @=< H2, !, merge(T1, [H2|T2], R).",
        "merge([H1|T1], [H2|T2], [H2|R]) :- H1 @> H2, merge([H1|T1], T2, R).",
        "% ?- merge([1,3,5,7], [0,2,4,6], L). -> L = [0,1,2,3,4,5,6,7]",
        "% ?- merge([a,c], [b,d], [a,b,c,d]). -> Yes"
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
        "Ans. Prolog Program: Factorial of a Number",
        "factorial(0, 1).",
        "factorial(N, F) :- N > 0, N1 is N - 1, factorial(N1, F1), F is N * F1.",
        "% Query: ?- factorial(5, F). -> F = 120."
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
        "Ans. Key Prolog Terms",
        "•  1. Clauses: Every fact or rule in a Prolog program, ending with a period.",
        "•  2. Predicates: Named relationships applied to arguments (e.g., parent(X, Y)).",
        "•  3. Domains: Data type declarations (integer, string, symbol) used in typed Prolog (like Turbo Prolog).",
        "•  4. Goal: A query that Prolog tries to prove true (e.g., ?- mortal(socrates).).",
        "•  5. Cut (!): Stops Prolog from backtracking past that point to save time.",
        "•  6. Fail (fail): Forces immediate failure so Prolog backtracks to try the next alternative.",
        "•  7. Inference Engine: Prolog's built-in brain that uses unification and backtracking to find answers."
],
      examTip: 'Give 1–2 crisp lines + mini example for each of the 7 terms.',
      visualizerKey: 'u9-terms',
    },
  ],
};
