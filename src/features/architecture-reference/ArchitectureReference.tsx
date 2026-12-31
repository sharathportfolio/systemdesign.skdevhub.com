'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heading, DataTable } from '@/components/common/PageParts';
import MermaidDiagram from '@/components/diagrams/MermaidDiagram';
const paths = { hit: ['Client', 'API gateway', 'Redis cache', 'API gateway', 'Client'], miss: ['Client', 'API gateway', 'Redis cache', 'Database', 'Redis cache', 'API gateway', 'Client'], failure: ['Client', 'API gateway', 'Redis unavailable', 'Circuit breaker', 'Database fallback', 'Client'] };
export default function ArchitectureReference() {
    const [scenario, setScenario] = useState<keyof typeof paths>('hit'), [step, setStep] = useState(0), [running, setRunning] = useState(false);
    useEffect(() => {
        if (!running)
            return;
        const timer = setInterval(() => setStep(x => {
            if (x >= paths[scenario].length - 1) {
                setRunning(false);
                return x;
            }
            return x + 1;
        }), 750);
        return () => clearInterval(timer);
    }, [scenario, running]);
    return <><Heading eyebrow="ARCHITECTURE REFERENCE" title="Architecture reference"/><div className="panel"><h2>Request flow simulation</h2><div className="actions">{Object.keys(paths).map(k => <button key={k} className={scenario === k ? 'primary' : 'secondary'} onClick={() => { setScenario(k as keyof typeof paths); setStep(0); setRunning(false); }}>{k === 'hit' ? 'Cache hit' : k === 'miss' ? 'Cache miss' : 'Service failure'}</button>)}<button className="secondary" onClick={() => { setStep(0); setRunning(true); }}>Run request</button><button className="secondary" onClick={() => setStep(s => Math.min(s + 1, paths[scenario].length - 1))}>Next step</button></div><div className="flow">{paths[scenario].map((n, i) => <motion.div key={i} className="node" animate={{ opacity: i === step ? 1 : .45, scale: i === step ? 1.06 : 1 }}>{n}</motion.div>)}</div><p>Step {step + 1}: {paths[scenario][step]}</p></div><div className="panel section"><h2>Sequence diagram</h2><MermaidDiagram source={'sequenceDiagram\nClient->>API: GET feed\nAPI->>Redis: Lookup\n' + (scenario === 'hit' ? 'Redis-->>API: Cache hit' : 'Redis-->>API: Miss / unavailable\nAPI->>Database: Read\nDatabase-->>API: Feed') + '\nAPI-->>Client: Response'}/></div><div className="panel section"><h2>Database schema</h2><MermaidDiagram source={'erDiagram\nUSER ||--o{ POST : creates\nUSER ||--o{ FEED_ENTRY : receives\nPOST ||--o{ FEED_ENTRY : references'}/><DataTable rows={[["Table", "Key"], ["User", "user_id"], ["Post", "post_id, author_id"], ["Feed entry", "user_id, post_id"]]}/></div></>;
}
