'use client';

import {
  useEffect,
  useRef,
  useState
} from 'react';

import type {
  VisualTopic,
  Scene,
  Inputs
} from '../visual-reference.types';

import { defs } from '../diagrams/svg-shapes';

import {
  conceptGraph,
  graph
} from '../diagrams/concept-graph';

import {
  specialGraph
} from '../diagrams/special-graph';

interface VisualCanvasProps {
  topic: VisualTopic;
  scene: Scene;
  index: number;
  inputs: Inputs;
  playing: boolean;
  speed: number;
  highlight: number;
  setHighlight: (n: number) => void;
  animate: boolean;
}

export default function VisualCanvas({
  topic,
  scene,
  index,
  inputs,
  playing,
  speed,
  highlight,
  setHighlight,
  animate
}: VisualCanvasProps) {

  const svg = useRef<SVGSVGElement>(null);

  const drag = useRef<{
    x: number;
    y: number;
    px: number;
    py: number;
  } | null>(null);

  const [zoom, setZoom] = useState(1);

  const [pan, setPan] = useState({
    x: 0,
    y: 0
  });

  const reset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const z = (n: number) => {
    setZoom(v =>
      Math.max(0.5, Math.min(2.5, v + n))
    );
  };

  // Dynamic canvas height based on diagram nodes.
  const height =
    topic.id === 'generic'
      ? graph(topic, scene, index).height
      : 350;

  const centerY = height / 2;

  const html =
    defs +
    `
      <g transform="
        translate(${380 + pan.x} ${centerY + pan.y})
        scale(${zoom})
        translate(-380 ${-centerY})
      ">
        ${
          topic.id === 'generic'
            ? conceptGraph(
                topic,
                scene,
                index,
                highlight,
                animate,
                speed
              )
            : specialGraph(
                topic,
                scene,
                inputs,
                speed
              )
        }
      </g>
    `;

  useEffect(() => {
    const el = svg.current;

    if (!el) return;

    if (playing) {
      el.unpauseAnimations?.();
    } else {
      el.pauseAnimations?.();
    }
  }, [playing, html]);

  const stage = (el: EventTarget | null) =>
    el instanceof Element
      ? el.closest('[data-stage]')
      : null;

  return (
    <>
      <div
        className="vr-canvas"
        style={
          height > 350
            ? { height: `${height}px` }
            : undefined
        }
      >
        <svg
          ref={svg}
          viewBox={`0 0 760 ${height}`}
          aria-label={scene[2]}
          role="group"

          dangerouslySetInnerHTML={{
            __html: html
          }}

          onDoubleClick={reset}

          onPointerDown={e => {
            if (stage(e.target)) return;

            drag.current = {
              x: e.clientX,
              y: e.clientY,
              px: pan.x,
              py: pan.y
            };

            e.currentTarget.setPointerCapture(
              e.pointerId
            );
          }}

          onPointerMove={e => {
            if (!drag.current) return;

            const k =
              1 /
              Math.max(
                0.0001,
                Math.min(
                  e.currentTarget.clientWidth / 760,
                  e.currentTarget.clientHeight / height
                )
              );

            setPan({
              x:
                drag.current.px +
                (e.clientX - drag.current.x) * k,

              y:
                drag.current.py +
                (e.clientY - drag.current.y) * k
            });
          }}

          onPointerUp={() => {
            drag.current = null;
          }}

          onPointerCancel={() => {
            drag.current = null;
          }}

          onClick={e => {
            const a = stage(e.target);

            if (a) {
              const n = Number(
                a.getAttribute('data-stage')
              );

              setHighlight(
                highlight === n ? -1 : n
              );
            }
          }}

          onKeyDown={e => {
            if (
              e.key === 'Enter' ||
              e.key === ' '
            ) {
              const a = stage(e.target);

              if (a) {
                e.preventDefault();

                const n = Number(
                  a.getAttribute('data-stage')
                );

                setHighlight(
                  highlight === n ? -1 : n
                );
              }
            }
          }}
        />

        <div className="vr-canvas-toolbar">

          <button
            aria-label="Zoom out"
            onClick={() => z(-0.2)}
          >
            −
          </button>

          <span>
            {Math.round(zoom * 100)}%
          </span>

          <button
            aria-label="Zoom in"
            onClick={() => z(0.2)}
          >
            +
          </button>

          <button
            aria-label="Reset canvas view"
            onClick={reset}
          >
            ⤢
          </button>

        </div>
      </div>

      <div className="vr-legend">

        <span>
          <i />

          {topic.id === 'generic'
            ? 'Illustrated flow / relationship'
            : 'Request / event'}
        </span>

        {topic.id !== 'generic' && (
          <span>
            <i
              style={{
                background: '#66d7a0'
              }}
            />

            Response / completed
          </span>
        )}

        <span>
          Drag to pan · Click to inspect
        </span>

      </div>
    </>
  );
}