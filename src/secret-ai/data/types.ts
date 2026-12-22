export interface KeyPoint {
  label: string;
  text: string;
}

export interface TopicItem {
  id: string; // e.g. "u1-q1"
  number: number;
  shortTitle: string;
  question: string;
  tags: string[];
  simpleMeaning: string;
  keyPoints: KeyPoint[];
  examWriteup: string[];
  examTip: string;
  visualizerKey: string;
}

export interface UnitMeta {
  unitNumber: number;
  title: string;
  subtitle: string;
  accentColor: string;
  topics: TopicItem[];
}
