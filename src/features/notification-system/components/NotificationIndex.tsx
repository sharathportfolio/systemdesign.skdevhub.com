import Link from 'next/link';
import { Heading, Tile } from '@/components/common/PageParts';
import { childrenOf, pathFor, type Entry } from '@/lib/content/catalog';

export default function NotificationIndex({ entry }: { entry: Entry }) {
  const root = entry.id === 'case-1';
  const groups = root ? childrenOf(entry.id) : [entry];
  return <>
    <Heading eyebrow="SYSTEM DESIGN / NOTIFICATION SYSTEM" title={entry.title}
      description="Design SMS, email and push delivery progressively, from requirements to reliable asynchronous processing." />
    <div className="panel section">
      <h2>Multi-channel notification architecture</h2>
      <p>1,000 client applications · 50M DAU · 50M notifications/day baseline · 100M/day planning scenario.</p>
      <div className="actions">
        <Link className="primary" href={pathFor('ntf-0')}>Start reading →</Link>
        <Link className="secondary" href={pathFor('ntf-17')}>Full architecture</Link>
        <Link className="secondary" href={pathFor('ntf-20')}>Interactive scenario</Link>
      </div>
    </div>
    {groups.map(group => <section className="section" key={group.id}>
      <h2>{group.title}</h2><div className="grid two">
        {childrenOf(group.id).map(chapter => <Tile key={chapter.id} id={chapter.id} title={chapter.title} description="Visual reference and technical notes" />)}
      </div>
    </section>)}
  </>;
}
