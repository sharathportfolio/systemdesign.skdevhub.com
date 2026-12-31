'use client';
import { useEffect, useId, useState } from 'react';
export default function MermaidDiagram({ source }: {
    source: string;
}) {
    const id = useId().replace(/[^a-zA-Z0-9]/g, '');
    const [svg, setSvg] = useState(''), [error, setError] = useState('');
    useEffect(() => {
        let live = true;
        import('mermaid').then(async ({ default: m }) => {
            m.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'strict' });
            const result = await m.render('diagram' + id, source);
            if (live)
                setSvg(result.svg);
        }).catch(e => {
            if (live)
                setError(String(e));
        });
        return () => { live = false; };
    }, [source, id]);
    return svg ? <div className="mermaid-rendered" dangerouslySetInnerHTML={{ __html: svg }}/> : <pre>{error || source}</pre>;
}
