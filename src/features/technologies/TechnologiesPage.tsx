import ReferenceIndex from '@/features/reference/ReferenceIndex';
import { childrenOf, type Entry } from '@/lib/content/catalog';
import data from '@/generated/reference-data.json';
export default function TechnologiesPage({ entry }: {
  entry: Entry;
}) {
  return (
    <ReferenceIndex
      entry={entry}
      items={childrenOf(entry.id)}
      description="Explore how infrastructure components work and when to select them."
    />
  );
}