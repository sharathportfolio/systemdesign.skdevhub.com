
// Related concept reference
export type RelatedConceptItem = {
  routeId: string;
  description?: string;
};

// Related concepts section
export type RelatedConceptSection = {
  type: 'related-concepts';
  title?: string;
  items: RelatedConceptItem[];
};

// Reusable content section types
export type SceneSection =
  | {
      type: 'text';
      title: string;
      content: string;
    }
  | {
      type: 'list';
      title: string;
      items: string[];
    }
  | {
      type: 'code';
      title: string;
      content: string;
    }
  | {
      type: 'table';
      title: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'callout';
      title: string;
      content: string;
    }
  | RelatedConceptSection;

// New JSON authoring format
export interface SceneConfig {
  step: string;
  phase: string;
  title: string;
  explanation: string;
  keyIdea?: string;
  takeaways?: string[];
  flow?: string;
  code?: string | null;
  simulation?: string | null;
  sections?: SceneSection[];
  flows?: SceneFlow[];
}

// Existing internal format
// Preserved for backward compatibility
export type Scene = [
  step: string,
  phase: string,
  title: string,
  explanation: string,
  idea: string,
  takeaways: string[],
  flow?: string,
  code?: string | null,
  simulation?: string | null,
  sections?: SceneSection[],
  flows?: SceneFlow[]
];

export type VisualTopic = {
  id: 'generic' | 'lb' | 'cache' | 'queue';
  routeId: string;
  title: string;
  group: string;
  subtitle: string;
  scenes: Scene[];
};

// Accept both old and new JSON formats
export type RawVisualTopic = Omit<VisualTopic, 'scenes'> & {
  scenes: (Scene | SceneConfig)[];
};

export type Inputs = Record<string, number>;

export type Metric = [
  label: string,
  value: string,
  unit: string
];

export type SceneFlow = {
  title: string;
  flow?: string;
};