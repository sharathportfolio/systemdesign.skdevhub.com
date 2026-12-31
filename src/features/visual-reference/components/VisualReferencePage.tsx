
'use client';
import DesignLab from '../../system-designs-six/components/DesignLab';
import SystemDesignLab from '../../system-designs/components/SystemDesignLab';

import { useCallback, useRef, useState } from 'react';
import Link from 'next/link';

import type {
  VisualTopic,
  Scene,
} from '../visual-reference.types';

import { usePlayback } from '../hooks/usePlayback';

import {
  defaults,
  metrics,
  sceneInputs,
} from '../simulations/model';

import { graph } from '../diagrams/concept-graph';

import VisualCanvas from './VisualCanvas';
import SceneTimeline from './SceneTimeline';
import PlaybackControls from './PlaybackControls';
import SimulationControls from './SimulationControls';
import ExplanationPanel from './ExplanationPanel';
import FlowSelector from './FlowSelector';
import NotificationLab from '../../notification-system/components/NotificationLab';
export default function VisualReferencePage({
  topic,
  note,
  previous,
  next,
  parent,
}: {
  topic: VisualTopic;
  note?: {
    html: string;
    text: string;
  };
  previous?: string;
  next?: string;
  parent: string;
}) {
  // Scene state
  const [index, setIndex] = useState(0);

  // Simulation state
  const [inputs, setInputs] = useState(() =>
    sceneInputs(topic, topic.scenes[0], defaults(topic)),
  );

  // Canvas state
  const [highlight, setHighlight] = useState(-1);
  const [animate, setAnimate] = useState(true);

  // Multiple flow state
  const [flowIndex, setFlowIndex] = useState(0);

  // Fullscreen reference
  const stage = useRef<HTMLElement>(null);

  // Navigate between scenes
  const go = useCallback(
    (i: number) => {
      const n = Math.max(
        0,
        Math.min(topic.scenes.length - 1, i),
      );

      setIndex(n);

      // Reset flow when changing scenes
      setFlowIndex(0);

      setHighlight(-1);

      setInputs((m) =>
        sceneInputs(topic, topic.scenes[n], m),
      );
    },
    [topic],
  );

  // Playback
  const playback = usePlayback(
    index,
    topic.scenes.length,
    go,
  );

  // Original scene
  const baseScene = topic.scenes[index];

  // Get optional alternative flows
  const flows = baseScene[10] ?? [];

  // Select active flow
  const activeFlowIndex =
    flowIndex < flows.length ? flowIndex : 0;

  const activeFlow = flows[activeFlowIndex];

  // Create a copy without modifying original topic data
  const scene: Scene = activeFlow
    ? [...baseScene]
    : baseScene;

  // Replace only the diagram flow
  if (activeFlow) {
    scene[6] = activeFlow.flow;
  }

  // Generate graph using selected flow
  const g =
    topic.id === 'generic'
      ? graph(topic, scene, index)
      : null;

  // Calculate metrics using selected flow
  const result = metrics(
    topic,
    scene,
    inputs,
    g
      ? [
          g.stages,
          g.coords.length,
          g.links.length,
        ]
      : [0, 0, 0],
  );

  // Switch between alternative flows
  const changeFlow = useCallback(
    (nextIndex: number) => {
      if (
        nextIndex < 0 ||
        nextIndex >= flows.length
      ) {
        return;
      }

      setFlowIndex(nextIndex);
      setHighlight(-1);
    },
    [flows.length],
  );

  return (
    <div className="visual-reference">
      {/* Breadcrumb */}
      <div className="vr-pagehead">
        <div className="vr-breadcrumb">
          <Link href={parent}>
            {topic.group}
          </Link>

          <span>› Visual reference</span>

          <span className="vr-spacer" />

          {previous && (
            <Link href={previous}>
              ← Previous chapter
            </Link>
          )}

          {next && (
            <Link href={next}>
              Next chapter →
            </Link>
          )}
        </div>
      </div>

      <div className="vr-shell">
        <div className="vr-main">
          {/* Topic heading */}
          <div className="vr-heading">
            <div>
              <h2>{topic.title}</h2>
              <p>{topic.subtitle}</p>
            </div>

            <button onClick={() => go(0)}>
              ↺ Restart
            </button>
          </div>

          {/* Metrics */}
          <div className="vr-metrics">
            {result.values.map(
              ([label, value, unit]) => (
                <div
                  className="vr-metric"
                  key={label}
                >
                  <small>{label}</small>
                  <b>{value}</b>
                  <span>{unit}</span>
                </div>
              ),
            )}
          </div>

          {/* Visual stage */}
          <section
            ref={stage}
            className="vr-panel vr-stage"
          >
            <div className="vr-stagehead">
              <div>
                <span
                  className="vr-tag"
                  data-phase={scene[1]}
                >
                  {scene[1]}
                </span>{' '}

                <small>
                  Scene {index + 1} of{' '}
                  {topic.scenes.length}
                </small>

                <h3>{scene[2]}</h3>
              </div>

              <small>Illustrative model</small>
            </div>

            {/* Alternative flow selector */}
            {flows.length > 1 && (
              <FlowSelector
                flows={flows}
                activeIndex={activeFlowIndex}
                onChange={changeFlow}
              />
            )}

            {/* Existing visual canvas */}
            <VisualCanvas
              key={
                flows.length > 0
                  ? `${index}-${activeFlowIndex}`
                  : 'default'
              }
              topic={topic}
              scene={scene}
              index={index}
              inputs={inputs}
              playing={playback.playing}
              speed={playback.speed}
              highlight={highlight}
              setHighlight={setHighlight}
              animate={animate}
            />

            {/* Scene timeline */}
            <SceneTimeline
              scenes={topic.scenes}
              index={index}
              go={go}
            />

            {/* Playback controls */}
            <PlaybackControls
              index={index}
              count={topic.scenes.length}
              go={go}
              p={playback}
              full={() => {
                if (document.fullscreenElement) {
                  void document.exitFullscreen();
                } else {
                  void stage.current
                    ?.requestFullscreen?.()
                    .catch(() => {});
                }
              }}
            />
          </section>

          {/* Simulation controls */}
          <SimulationControls
            key={index}
            topic={topic}
            scene={scene}
            index={index}
            inputs={inputs}
            setInputs={setInputs}
            highlight={highlight}
            setHighlight={setHighlight}
            animate={animate}
            setAnimate={setAnimate}
            reset={() =>
              setInputs(
                sceneInputs(
                  topic,
                  scene,
                  defaults(topic),
                ),
              )
            }
            foot={result.foot}
          />
<NotificationLab
  routeId={topic.routeId}
  index={index}
  go={go}
/>
          {/* Visual reference notice */}
          <SystemDesignLab routeId={topic.routeId} index={index} />
          <DesignLab routeId={topic.routeId}/>
<div className="vr-notice">
            Visual reference · Diagrams and model
            results are illustrative, not measured
            performance.
          </div>
        </div>

        {/* Explanation panel */}
        <ExplanationPanel
          topic={topic}
          scene={scene}
          index={index}
          go={go}
          note={note}
          working={result.working}
        />
      </div>
    </div>
  );
}
