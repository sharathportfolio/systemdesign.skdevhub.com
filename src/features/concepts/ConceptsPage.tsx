import Link from 'next/link';
import { Heading, Tile } from '@/components/common/PageParts';
import {
  catalog,
  childrenOf,
  pathFor,
  type Entry,
} from '@/lib/content/catalog';
import data from '@/generated/approved-data.json';
export default function ConceptsPage({ entry }: { entry: Entry }) {
  const groups = catalog.filter((x) => x.id.startsWith('group-'));
  if (entry.id !== 'concepts' && !entry.id.startsWith('group-'))
    return (
      <>
        <Heading eyebrow={entry.category} title={entry.title} />
        <div className="grid two">
          {childrenOf(entry.id).map((x) => (
            <Tile key={x.id} id={x.id} title={x.title} />
          ))}
        </div>
      </>
    );
  const selected = entry.id === 'concepts' ? 'All' : entry.title;
  return (
    <>
      <Heading
        eyebrow="02 / CONCEPT LIBRARY"
        title={selected === 'All' ? 'Common concepts' : selected}
        description="Browse the core building blocks and related case studies."
      />
      <div className="chips">
        <Link
          className={'chip ' + (selected === 'All' ? 'on' : '')}
          href="/concepts/"
        >
          All
        </Link>
        {groups.map((g) => (
          <Link
            key={g.id}
            className={'chip ' + (entry.id === g.id ? 'on' : '')}
            href={g.path}
          >
            {g.title}
          </Link>
        ))}
      </div>
      <div className="grid two">
        {data.concepts
          .map((c, i) => ({ c, i }))
          .filter(({ c }) => selected === 'All' || c.group === selected)
          .map(({ c, i }) => (
            <Tile
              key={i}
              id={'concept-' + i}
              title={c.name}
              description={c.desc}
              tag={c.group}
            />
          ))}
      </div>
    </>
  );
}
