
import Link from 'next/link';

import {
  BookOpen,
  ArrowUpRight,
} from 'lucide-react';

import { byId } from '@/lib/content/catalog';

import type {
  RelatedConceptItem,
} from '../visual-reference.types';

type RelatedConceptsProps = {
  title?: string;
  items: RelatedConceptItem[];
};

export default function RelatedConcepts({
  title = 'Explore Related Concepts',
  items,
}: RelatedConceptsProps) {
  const concepts = items.flatMap((item) => {
    const entry = byId(item.routeId);

    // Ignore invalid or missing concept references.
    if (!entry || !entry.id.startsWith('concept-')) {
      return [];
    }

    const group = entry.parent
      ? byId(entry.parent)
      : undefined;

    return [
      {
        routeId: entry.id,
        title: entry.title,
        path: entry.path,
        group: group?.title,
        description: item.description,
      },
    ];
  });

  if (concepts.length === 0) {
    return null;
  }

  return (
    <section
      className="vr-related-concepts"
      aria-label={title}
    >
      <h3 className="vr-related-heading">
        {title}
      </h3>

      <div className="vr-related-grid">
        {concepts.map((concept) => (
          <Link
            key={concept.routeId}
            href={concept.path}
            className="vr-related-card"
          >
            <div className="vr-related-header">
              <div className="vr-related-icon">
                <BookOpen
                  size={20}
                  aria-hidden="true"
                />
              </div>

              <div className="vr-related-info">
                <span className="vr-related-title">
                  {concept.title}
                </span>

                <span className="vr-related-category">
                  Common Concepts
                  {concept.group &&
                    ` / ${concept.group}`}
                </span>
              </div>

              <ArrowUpRight
                size={18}
                className="vr-related-arrow"
                aria-hidden="true"
              />
            </div>

            {concept.description && (
              <p className="vr-related-description">
                {concept.description}
              </p>
            )}

            <span className="vr-related-action">
              Explore concept →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
