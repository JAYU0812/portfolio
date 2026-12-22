import {
  WaterJugVisualizer,
  PlateauKnowledgeVisualizer,
  AlphaBetaVisualizer,
  DomainsVisualizer,
} from './Unit1Visualizers';
import {
  AndOrVisualizer,
  GoalStackVisualizer,
  Reasoning3Visualizer,
  CspMapVisualizer,
  BayesianNetworkVisualizer,
} from './Unit2Visualizers';
import {
  CryptarithmeticVisualizer,
  BfsDfsVisualizer,
  AStarPuzzleVisualizer,
  PeanutsProofVisualizer,
} from './Unit3Visualizers';
import {
  ProblemCharacteristicsVisualizer,
  HillProblemsVisualizer,
  AStar3IterVisualizer,
} from './Unit4Visualizers';
import {
  ReasoningVisualizer,
  NonMonotonicVisualizer,
  CertaintyFactorVisualizer,
  UnificationCnfVisualizer,
  ResolutionVisualizer,
} from './VisualizersA';
import {
  MinMaxVisualizer,
  PerceptronVisualizer,
  SemanticNetFrameVisualizer,
  HillClimbingVisualizer,
  KRIssuesVisualizer,
} from './VisualizersB';
import { GameArenaVisualizer, GameTreeUtilityVisualizer } from './Unit6Visualizers';
import {
  BlocksWorldVisualizer,
  PlanningArchitectureVisualizer,
  NonlinearHierarchicalVisualizer,
} from './Unit7Visualizers';
import {
  StatisticalFrameworkVisualizer,
  SupUnsupVisualizer,
  LossHypothesisVisualizer,
  GenDiscHiddenVisualizer,
} from './Unit8Visualizers';
import {
  PrologQueryVisualizer,
  PrologArithVisualizer,
  PrologListVisualizer,
  TspVisualizer,
  PrologTermsVisualizer,
} from './Unit9Visualizers';
import {
  FuzzyDempsterVisualizer,
  IterativeDeepeningRefinementsVisualizer,
  TweakReactiveVisualizer,
  EmAlgorithmVisualizer,
} from './SyllabusVisualizers';

export function TopicVisualizer({ visualizerKey }: { visualizerKey: string }) {
  switch (visualizerKey) {
    // Unit 1
    case 'u1-waterjug':
      return <WaterJugVisualizer />;
    case 'u1-plateau':
      return <PlateauKnowledgeVisualizer />;
    case 'u1-alphabeta':
      return <AlphaBetaVisualizer />;
    case 'u1-domains':
      return <DomainsVisualizer />;
    // Unit 2
    case 'u2-andor':
      return <AndOrVisualizer />;
    case 'u2-goalstack':
      return <GoalStackVisualizer />;
    case 'u2-reasoning3':
      return <Reasoning3Visualizer />;
    case 'u2-csp':
      return <CspMapVisualizer />;
    case 'u2-bayes':
      return <BayesianNetworkVisualizer />;
    // Unit 3
    case 'u3-crypt':
      return <CryptarithmeticVisualizer />;
    case 'u3-bfsdfs':
      return <BfsDfsVisualizer />;
    case 'u3-astar':
      return <AStarPuzzleVisualizer />;
    case 'u3-peanuts':
      return <PeanutsProofVisualizer />;
    // Unit 4
    case 'u4-characteristics':
      return <ProblemCharacteristicsVisualizer />;
    case 'u4-hillproblems':
      return <HillProblemsVisualizer />;
    case 'u4-astar3':
      return <AStar3IterVisualizer />;
    // Unit 5
    case 'u5-reasoning':
      return <ReasoningVisualizer />;
    case 'u5-nonmonotonic':
      return <NonMonotonicVisualizer />;
    case 'u5-cf':
      return <CertaintyFactorVisualizer />;
    case 'u5-unifycnf':
      return <UnificationCnfVisualizer />;
    case 'u5-resolution':
      return <ResolutionVisualizer />;
    case 'u5-minmax':
      return <MinMaxVisualizer />;
    case 'u5-perceptron':
      return <PerceptronVisualizer />;
    case 'u5-semframe':
      return <SemanticNetFrameVisualizer />;
    case 'u5-hillclimb':
      return <HillClimbingVisualizer />;
    case 'u5-krissues':
      return <KRIssuesVisualizer />;
    case 'u5-fuzzy':
      return <FuzzyDempsterVisualizer />;
    // Unit 6
    case 'u6-arena':
      return <GameArenaVisualizer />;
    case 'u6-gametree':
      return <GameTreeUtilityVisualizer />;
    case 'u6-refinements':
      return <IterativeDeepeningRefinementsVisualizer />;
    // Unit 7
    case 'u7-blocksworld':
      return <BlocksWorldVisualizer />;
    case 'u7-architecture':
      return <PlanningArchitectureVisualizer />;
    case 'u7-nonlinear':
      return <NonlinearHierarchicalVisualizer />;
    case 'u7-tweak':
      return <TweakReactiveVisualizer />;
    // Unit 8
    case 'u8-framework':
      return <StatisticalFrameworkVisualizer />;
    case 'u8-supunsup':
      return <SupUnsupVisualizer />;
    case 'u8-loss':
      return <LossHypothesisVisualizer />;
    case 'u8-gendisc':
      return <GenDiscHiddenVisualizer />;
    case 'u8-em':
      return <EmAlgorithmVisualizer />;
    // Unit 9
    case 'u9-query':
      return <PrologQueryVisualizer />;
    case 'u9-arith':
      return <PrologArithVisualizer />;
    case 'u9-lists':
      return <PrologListVisualizer />;
    case 'u9-tsp':
      return <TspVisualizer />;
    case 'u9-terms':
      return <PrologTermsVisualizer />;
    default:
      return null;
  }
}
