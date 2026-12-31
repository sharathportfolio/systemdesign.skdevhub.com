'use client';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import ArchitectureArt from '@/components/diagrams/ArchitectureArt';
import { Tile } from '@/components/common/PageParts';
import { catalog, childrenOf } from '@/lib/content/catalog';
const paths = [
  [
    'framework',
    'Design framework',
    'Six repeatable steps from requirements to trade-offs.',
    '01 / FRAMEWORK',
  ],
  [
    'concepts',
    'Concept library',
    'Core building blocks and engineering decisions.',
    '02 / CONCEPTS',
  ],
  [
    'calculators',
    'Capacity lab',
    '24 independent interactive calculators.',
    '03 / CALCULATE',
  ],
];
export default function HomePage() {
  const reduced = useReducedMotion();
  return (
    <>
      <motion.div
        className="v7-welcome"
        initial={reduced ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="eyebrow">SYSTEMCRAFT / REFERENCE WORKSPACE</div>
        <h1>
          Design with clarity<span className="accent">.</span>
        </h1>
        <p>
          Technical notes, architecture diagrams and capacity estimates in one
          workspace.
        </p>
        <div className="actions">
          <Link className="primary modular-tile" href="/framework/">
            Explore framework
          </Link>
          <Link className="secondary modular-tile" href="/architecture/editor/">
            Open editor
          </Link>
     
        </div>
      </motion.div>
      <div className="grid section">
        {[
          ['06', 'Framework steps'],
          ['86', 'Concept notes'],
          ['24', 'Calculators'],
        ].map(([n, t]) => (
          <div className="panel" key={t}>
            <div className="number">{n}</div>
            <div className="small">{t}</div>
          </div>
        ))}
      </div>
      <section className="section">
        <div className="sectiontop">
          <h2>Choose your learning path</h2>
        </div>
        <div className="grid">
          {paths.map(([id, t, d, tag]) => (
            <Tile key={id} id={id} title={t} description={d} tag={tag} />
          ))}
        </div>
      </section>
  
      <section className="section">
        <div className="sectiontop">
          <h2>System design case studies</h2>
          <span className="small">2 ORIGINAL CASE STUDIES</span>
        </div>
        <div className="grid two">
          <Link
            className="tile modular-tile"
            href="/system-designs/url-shortener/"
          >
            <ArchitectureArt />
            <span className="badge">BEGINNER–INTERMEDIATE</span>
            <h3>URL Shortener ↗</h3>
            <p>Monolith, microservices and serverless approaches.</p>
          </Link>
          <Link
            className="tile modular-tile"
            href="/system-designs/instagram-newsfeed/"
          >
            <ArchitectureArt feed />
            <span className="badge">ADVANCED</span>
            <h3>Instagram Newsfeed ↗</h3>
            <p>25 technical chapters, data flows and final takeaway.</p>
          </Link>
        </div>
      </section>
      <section className="section">
        <h2>Browse by category</h2>
        <div className="grid">
          {catalog
            .filter((x) => x.id.startsWith('group-'))
            .map((x) => (
              <Tile
                key={x.id}
                id={x.id}
                title={x.title}
                description={`${childrenOf(x.id).length} concept notes`}
                tag="CONCEPTS"
              />
            ))}
        </div>
      </section>
  
    </>
  );
}
