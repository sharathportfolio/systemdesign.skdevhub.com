import type {
  Scene,
  SceneConfig,
  VisualTopic,
  RawVisualTopic,
} from '../visual-reference.types';

export function normalizeScene(
  scene: Scene | SceneConfig,
): Scene {
  if (Array.isArray(scene)) {
    return scene;
  }

  return [
    scene.step,
    scene.phase,
    scene.title,
    scene.explanation,
    scene.keyIdea ?? '',
    scene.takeaways ?? [],
    scene.flow ?? scene.flows?.[0]?.flow ?? '',
    scene.code ?? null,
    scene.simulation ?? null,
    scene.sections ?? [],
    scene.flows ?? [],
  ];
}

export function normalizeTopic(
  topic: RawVisualTopic,
): VisualTopic {
  return {
    ...topic,
    scenes: topic.scenes.map(normalizeScene),
  };
}