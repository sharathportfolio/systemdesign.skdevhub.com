'use client';

import Link from 'next/link';
import { useState } from 'react';

import { pathFor } from '@/lib/content/catalog';

import {
  relatedCalculator
} from '../../framework/simulations/estimates';

import type {
  VisualTopic,
  Scene
} from '../visual-reference.types';

import ExplanationSection from './ExplanationSection';

interface ExplanationPanelProps {
  topic: VisualTopic;
  scene: Scene;
  index: number;
  go: (i: number) => void;
  note?: {
    html: string;
    text: string;
  };
  working?: string;
}

export default function ExplanationPanel({
  topic,
  scene,
  index,
  go,
  note,
  working
}: ExplanationPanelProps) {

  const [tab, setTab] = useState<'explain' | 'scenes'>(
    'explain'
  );

  const [
    step,
    phase,
    title,
    explanation,
    keyIdea,
    takeaways,
    flow,
    code,
    simulation,
    sections = []
  ] = scene;

  const calculatorId = topic.routeId.startsWith('step-')
    ? relatedCalculator[simulation ?? '']
    : undefined;

  // const noteTitle = topic.routeId.startsWith('ig-')
  //   ? 'Read full original technical chapter'
  //   : topic.routeId.startsWith('step-')
  //     ? 'Read selected original blueprint notes'
  //     : 'Read original technical notes';

  return (
    <section
      className="vr-panel vr-explain"
      aria-label="Scene explanation"
    >

      {/* Tabs */}
      <div className="vr-tabs">

        <button
          className={tab === 'explain' ? 'active' : ''}
          onClick={() => setTab('explain')}
        >
          Explanation
        </button>

        <button
          className={tab === 'scenes' ? 'active' : ''}
          onClick={() => setTab('scenes')}
        >
          Scenes · {topic.scenes.length}
        </button>

      </div>

      <div className="vr-exbody">

        {tab === 'scenes' ? (

          topic.scenes.map((item, i) => (

            <button
              key={i}
              className={
                'vr-sceneitem ' +
                (i === index ? 'active' : '')
              }
              onClick={() => {
                go(i);
                setTab('explain');
              }}
            >
              {String(i + 1).padStart(2, '0')}
              {' · '}
              {item[0]}
            </button>

          ))

        ) : (

          <>

            {/* Scene header */}
            <div className="vr-scenehead">
              <span className="vr-tag">
                {phase}
              </span>

              <small>
                Scene {index + 1} / {topic.scenes.length}
              </small>
            </div>

            {/* Title and description */}
            <h2>{title}</h2>

            {explanation && (
              <p>{explanation}</p>
            )}

            {/* Key idea */}
            {keyIdea && (
              <div className="vr-callout">
                <small>KEY IDEA</small>
                <p>{keyIdea}</p>
              </div>
            )}

            {/* Technical takeaways */}
            {takeaways.length > 0 && (
              <>
                <small>TECHNICAL TAKEAWAYS</small>

                {takeaways.map((item, i) => (
                  <div className="vr-point" key={i}>
                    <span>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </>
            )}

            {/* Dynamic content sections */}
            {sections.map((section, i) => (
              <ExplanationSection
                key={i}
                section={section}
              />
            ))}

            {/* Existing code example */}
            {code && (
              <>
                <small>CONFIGURATION EXAMPLE</small>
                <pre>{code}</pre>
              </>
            )}

            {/* Calculation working */}
            {working && (
              <pre>{working}</pre>
            )}

            {/* Related calculator */}
            {calculatorId && (
              <div className="vr-breadcrumb">
                <Link href={pathFor(calculatorId)}>
                  Open related calculator →
                </Link>
              </div>
            )}

            {/* Original technical notes */}
            {/* {note && (
              <details className="vr-source">
                <summary>{noteTitle}</summary>

                <div
                  className="vr-original"
                  dangerouslySetInnerHTML={{
                    __html: note.html
                  }}
                />
              </details>
            )} */}

          </>

        )}

      </div>
    </section>
  );
}