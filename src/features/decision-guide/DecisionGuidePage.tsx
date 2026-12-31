'use client';
import { useState } from 'react';
import { Heading, DataTable } from '@/components/common/PageParts';
import data from '@/generated/reference-data.json';
import type { Entry } from '@/lib/content/catalog';
export default function DecisionGuidePage({ entry }: { entry: Entry }) {
  const [category, setCategory] = useState('All');
  return (
    <>
      <Heading
        eyebrow="DECISION GUIDE"
        title={entry.title}
        description="Choose a solution based on access patterns, guarantees and workload."
      />
      {/* <select
        aria-label="Requirement category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {['All', ...new Set(data.tech.map((t) => t[1]))].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select> */}
      <div className="panel section">
        {/* <DataTable
          rows={[
            ['Technology', 'How it works', 'Use case', 'Trade-off'],
            ...data.tech
              .filter((t) => category === 'All' || t[1] === category)
              .map((t) => [t[0], t[2], t[3], t[4]]),
          ]}
        /> */}
      </div>
    </>
  );
}
