import type { Scene, VisualTopic } from '../visual-reference/visual-reference.types';

type RawTopic = Omit<VisualTopic, 'scenes' | 'id'> & { id: string; scenes: {
  step: string; phase: string; title: string; explanation: string;
  keyIdea: string; takeaways: string[]; flow: string;
  sections?: { type: string; title: string; content: string }[];
}[] };

// Compatible with both the original tuple and the extended V7.3 tuple.
export function normalizeNotificationTopic(topic: RawTopic): VisualTopic {
  if (topic.id !== 'generic') throw new Error('Notification topics must use the generic renderer');
  return { ...topic, id: 'generic', scenes: topic.scenes.map(s => [
    s.step, s.phase, s.title, s.explanation, s.keyIdea, s.takeaways,
    s.flow, null, null, s.sections ?? [],
  ] as unknown as Scene) };
}
