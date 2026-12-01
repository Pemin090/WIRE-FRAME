export type StudioStage =
  | 'research'
  | 'personas'
  | 'flows'
  | 'wireframes'
  | 'thinking';

export type ResearchCategory = 'pain-point' | 'need' | 'behavior' | 'opportunity';

export interface ResearchNote {
  id: string;
  participant: string;
  method: string;
  category: ResearchCategory;
  observation: string;
  quote: string;
}

export interface UserNeed {
  id: string;
  hmwStatement: string;
  priority: 'High' | 'Medium' | 'Low';
  frequency: string;
  linkedObservationIds: string[];
}

export interface Persona {
  id: string;
  name: string;
  role: string;
  age: number;
  location: string;
  avatarUrl: string;
  quote: string;
  bio: string;
  goals: string[];
  frustrations: string[];
  mobileContext: string;
  techComfort: 'Novice' | 'Intermediate' | 'Proficient';
  linkedNeedIds: string[];
}

export type FlowNodeKind = 'entry' | 'screen' | 'decision' | 'action' | 'outcome';

export interface FlowNode {
  id: string;
  kind: FlowNodeKind;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  linkedScreenId?: string;
}

export interface FlowEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
}

export type WireframeBlockType =
  | 'top-bar'
  | 'search-bar'
  | 'image-box'
  | 'heading-text'
  | 'primary-button'
  | 'secondary-button'
  | 'list-card'
  | 'grid-cards'
  | 'input-field'
  | 'toggle-row'
  | 'map-canvas'
  | 'tab-bar'
  | 'annotation-note';

export interface WireframeBlock {
  id: string;
  type: WireframeBlockType;
  label: string;
  sublabel?: string;
  height: number; // px in 390px frame scale
  skeletonMode: boolean;
  targetScreenId?: string;
  uxNote?: string;
}

export interface WireframeScreen {
  id: string;
  code: string;
  name: string;
  device: 'ios' | 'android';
  goal: string;
  blocks: WireframeBlock[];
}

export interface UsabilityTestScenario {
  id: string;
  task: string;
  successMetric: string;
  status: 'Planned' | 'Validated' | 'Needs Iteration';
}

export interface DesignThinkingDoc {
  empathizeSummary: string;
  definePov: string;
  ideateConcepts: string;
  prototypeDecisions: string;
  testPlanNotes: string;
  usabilityScenarios: UsabilityTestScenario[];
}

export interface WireframeProject {
  id: string;
  name: string;
  domain: string;
  problemStatement: string;
  researchMethod: string;
  targetPlatform: string;
  updatedAt: string;
  researchNotes: ResearchNote[];
  userNeeds: UserNeed[];
  personas: Persona[];
  flowNodes: FlowNode[];
  flowEdges: FlowEdge[];
  screens: WireframeScreen[];
  designThinking: DesignThinkingDoc;
}
