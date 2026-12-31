import type { Entry } from '@/lib/content/catalog';
import { Heading } from '@/components/common/PageParts';
import FrameworkPage from '@/features/framework/FrameworkPage';
import ConceptsPage from '@/features/concepts/ConceptsPage';
import TechnologiesPage from '@/features/technologies/TechnologiesPage';
import CalculatorsPage from '@/features/calculators/CalculatorsPage';
import DecisionGuidePage from '@/features/decision-guide/DecisionGuidePage';
export default function ReferencePage({ entry }: {
    entry: Entry;
}) { switch (entry.id) {
    case 'framework': return <FrameworkPage entry={entry}/>;
    case 'calculators': return <CalculatorsPage entry={entry}/>;
    case 'concepts': return <ConceptsPage entry={entry}/>;
    case 'case-library':
    case 'url':
    case 'technologies': return <TechnologiesPage entry={entry}/>;
    case 'decisions': return <DecisionGuidePage entry={entry}/>;
    case 'compare':
    case 'technology-comparisons':
    case 'quality': return <><Heading eyebrow="DEPLOYMENT REFERENCE" title={entry.title}/><div className="panel"><h2>Static deployment</h2><pre>{'npm install\nnpm run build\nnpm start'}</pre><p>AWS Amplify uses the generated out/ directory. No backend is needed.</p></div></>;
    default: return <ConceptsPage entry={entry}/>;
} }
