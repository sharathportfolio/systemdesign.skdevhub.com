'use client';
import { useEffect, useState, useRef } from 'react';
import { Heading } from '@/components/common/PageParts';
import { Button } from '@/components/ui/button';
import { MousePointer2, Hand, ArrowUpRight, Square, Diamond, Circle, Type, Undo2, Redo2, Trash2, Minus, Plus, Maximize } from 'lucide-react';
import EditorCanvas from './components/EditorCanvas';
import { template, newNode } from './templates/templates';
import { exportDiagram, validateDiagram } from './utils/exports';
import type { Diagram } from './logic/types';
import { convertLegacyDiagram } from './utils/legacy';
const kinds = ['Rectangle', 'Circle', 'Diamond', 'Text', 'Client', 'Load balancer', 'Gateway', 'Service', 'Database', 'Cache', 'Queue', 'Worker', 'Storage', 'CDN', 'Container', 'AWS', 'GCP', 'Azure'];
export default function ArchitectureEditor() {
    const [files, setFiles] = useState<Diagram[]>([]), [active, setActive] = useState(''), [ready, setReady] = useState(false), [snap, setSnap] = useState(true), [connector, setConnector] = useState('smoothstep'), [full, setFull] = useState(false), [status, setStatus] = useState('');
    const [kind,setKind]=useState('Client'), [tool,setTool]=useState('select'), [zoomAction,setZoomAction]=useState<{kind:string;seq:number}>({kind:'fit',seq:0});
    const zoom=(kind:string)=>setZoomAction(z=>({kind,seq:z.seq+1}));
    const undo = useRef<Diagram[]>([]), redo = useRef<Diagram[]>([]);
    const d = files.find(x => x.id === active);
    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem('sc-modular-diagrams') || '[]') as Diagram[];
            if (saved.length && saved.every(validateDiagram)) {
                setFiles(saved);
                setActive(saved[0].id);
            }
            else {
                const t = convertLegacyDiagram(JSON.parse(localStorage.getItem('sc-editor-v6') || 'null')) || template('URL Shortener');
                setFiles([t]);
                setActive(t.id);
            }
        }
        catch {
            const t = template('Blank');
            setFiles([t]);
            setActive(t.id);
        }
        setReady(true);
    }, []);
    useEffect(() => {
        if (ready) {
            try {
                localStorage.setItem('sc-modular-diagrams', JSON.stringify(files));
                setStatus('Saved locally');
            }
            catch {
                setStatus('Local saving unavailable');
            }
        }
    }, [files, ready]);
    function update(x: Diagram) { setFiles(f => f.map(a => a.id === x.id ? x : a)); }
    function snapshot() {
        if (d) {
            undo.current.push(structuredClone(d));
            redo.current = [];
        }
    }
    function history(back: boolean) {
        if (!d)
            return;
        const a = back ? undo : redo, b = back ? redo : undo;
        const v = a.current.pop();
        if (v) {
            b.current.push(structuredClone(d));
            update({ ...v, id: d.id });
        }
    }
    function add(kind: string) {
        if (d) {
            snapshot();
            update({ ...d, nodes: [...d.nodes, newNode(kind, 80 + d.nodes.length * 15, 80 + d.nodes.length * 15)] });
        }
    }
    function create(name: string) { const t = template(name); setFiles(f => [...f, t]); setActive(t.id); undo.current = []; redo.current = []; }
    const selected = d?.nodes.filter(n => n.selected) ?? [], node = selected[0], edge = d?.edges.find(e => e.selected);
    function group() {
        if (!d || !selected.length)
            return;
        snapshot();
        const x = Math.min(...selected.map(n => n.position.x)) - 25, y = Math.min(...selected.map(n => n.position.y)) - 35;
        const g = newNode('Container', x, y);
        g.data.label = 'Group';
        g.style = { width: Math.max(...selected.map(n => n.position.x + Number(n.style?.width || 150))) - x + 25, height: Math.max(...selected.map(n => n.position.y + Number(n.style?.height || 64))) - y + 25 };
        update({ ...d, nodes: [{ ...g, zIndex: -1 }, ...d.nodes.map(n => n.selected ? { ...n, parentId: g.id, position: { x: n.position.x - x, y: n.position.y - y } } : n)] });
    }
    function ungroup() {
        if (!d || !node)
            return;
        snapshot();
        const gid = node.data.kind === 'Container' ? node.id : node.parentId;
        const parent = d.nodes.find(n => n.id === gid);
        if (!parent)
            return;
        update({ ...d, nodes: d.nodes.filter(n => n.id !== gid).map(n => n.parentId === gid ? { ...n, parentId: undefined, position: { x: n.position.x + parent.position.x, y: n.position.y + parent.position.y } } : n), edges: d.edges.filter(e => e.source !== gid && e.target !== gid) });
    }
    useEffect(() => {
        function key(e: KeyboardEvent) {
            if (e.key === 'Escape')
                setFull(false);
            if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName))
                return;
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
                e.preventDefault();
                history(!e.shiftKey);
            }
        }
        window.addEventListener('keydown', key);
        return () => window.removeEventListener('keydown', key);
    }, [d]);
    if (!d)
        return <p>Loading local diagrams…</p>;
    const deleteSelected=()=>{snapshot();const ids=new Set(selected.map(n=>n.id));update({...d,nodes:d.nodes.filter(n=>!ids.has(n.id)),edges:d.edges.filter(e=>!e.selected&&!ids.has(e.source)&&!ids.has(e.target))})};
    return <div className="modular-editor"><Heading eyebrow="ENGINEERING STUDIO" title="Architecture editor" description="A simple freeform canvas for your system design reference diagrams."/><div className={'ed-shell '+(full?'ed-full7':'')}>
    <div className="ed-top"><div className="ed-doc"><span className="small">DIAGRAM</span><input aria-label="Diagram name" value={d.name} onChange={e=>update({...d,name:e.target.value})}/></div><div className="ed-actions"><span className="small" role="status">{status||'Local draft'}</span><select id="ed-template" aria-label="New from template" value="" onChange={e=>create(e.target.value)}><option value="" disabled>Templates</option>{['Blank','URL Shortener','Instagram Newsfeed','Monolith','Microservices','Serverless','AWS VPC'].map(x=><option key={x}>{x}</option>)}</select><Button variant="outline" onClick={()=>exportDiagram(d,'SVG')}>Export SVG</Button><Button variant="outline" onClick={()=>exportDiagram(d,'JSON')}>JSON</Button></div></div>
    <div className="ed-files"><span className="small">Diagram files</span><select aria-label="Diagram file" value={active} onChange={e=>{setActive(e.target.value);undo.current=[];redo.current=[]}}>{files.map(f=><option value={f.id} key={f.id}>{f.name}</option>)}</select><Button variant="outline" onClick={()=>create('Blank')}>+ New file</Button><label className="secondary">Import JSON<input type="file" accept=".json" className="sr-only" onChange={async (e) => {
            try {
                const f = e.target.files?.[0];
                if (!f)
                    return;
                const raw = JSON.parse(await f.text());
                const x = validateDiagram(raw) ? raw : convertLegacyDiagram(raw);
                if (!validateDiagram(x))
                    throw Error('Invalid diagram');
                const t = { ...x, id: crypto.randomUUID() };
                setFiles(a => [...a, t]);
                setActive(t.id);
            }
            catch (err) {
                setStatus(String(err));
            }
        }}/></label><Button variant="outline" onClick={()=>exportDiagram(d,'PNG')}>PNG</Button><Button variant="outline" onClick={()=>setFull(!full)}>{full?'Exit fullscreen':'Fullscreen'}</Button><Button variant="outline" onClick={()=>{if(files.length>1){const f=files.filter(x=>x.id!==active);setFiles(f);setActive(f[0].id);undo.current=[];redo.current=[]}}}>Delete file</Button></div>
    <div className="ed-toolbar"><div className="ed-toolgroup">{[[MousePointer2,'select','Select'],[Hand,'hand','Pan'],[ArrowUpRight,'connect','Connect']].map(([Icon,k,label])=>{const I=Icon as typeof MousePointer2;return <button key={String(k)} className={'ed-tool '+(tool===k?'on':'')} title={String(label)} aria-label={String(label)} onClick={()=>setTool(String(k))}><I size={16}/></button>})}</div><div className="ed-toolgroup">{[[Square,'Rectangle'],[Diamond,'Diamond'],[Circle,'Circle'],[Type,'Text']].map(([Icon,k])=>{const I=Icon as typeof Square;return <button key={String(k)} className="ed-tool" aria-label={'Add '+k} title={String(k)} onClick={()=>add(String(k))}><I size={16}/></button>})}</div><div className="ed-toolgroup ed-add"><select aria-label="Architecture component" value={kind} onChange={e=>setKind(e.target.value)}>{kinds.filter(k=>!['Rectangle','Circle','Diamond','Text'].includes(k)).map(k=><option key={k}>{k}</option>)}</select><button className="ed-addbtn" draggable onDragStart={e=>e.dataTransfer.setData('application/systemcraft',kind)} onClick={()=>add(kind)}>+ Add component</button></div><div className="ed-toolgroup"><button className="ed-tool" title="Undo" aria-label="Undo" onClick={()=>history(true)}><Undo2 size={16}/></button><button className="ed-tool" title="Redo" aria-label="Redo" onClick={()=>history(false)}><Redo2 size={16}/></button><button className="ed-tool" title="Delete selection" aria-label="Delete selection" onClick={deleteSelected}><Trash2 size={16}/></button></div><div className="ed-toolgroup"><button className="ed-tool" aria-label="Zoom out" onClick={()=>zoom('out')}><Minus size={14}/></button><button className="ed-tool" aria-label="Zoom in" onClick={()=>zoom('in')}><Plus size={14}/></button><button className="ed-tool" aria-label="Fit canvas" onClick={()=>zoom('fit')}><Maximize size={15}/></button></div><div className="ed-toolgroup"><button className={'ed-tool '+(snap?'on':'')} onClick={()=>setSnap(!snap)}>Snap</button><button className="ed-tool" onClick={group}>Group</button><button className="ed-tool" onClick={ungroup}>Ungroup</button></div></div>
    <div className="ed-work"><div className="ed-viewport"><EditorCanvas key={active} diagram={d} onChange={update} snap={snap} connector={connector} onHistory={snapshot} tool={tool} zoomAction={zoomAction}/></div><div className="ed-inspector"><h3>Properties</h3><span className="small">{node?'Component':edge?'Connection':'Canvas'}</span><hr/>{node ? <><label>Label<input value={node.data.label} onChange={e => update({ ...d, nodes: d.nodes.map(n => n.id === node.id ? { ...n, data: { ...n.data, label: e.target.value } } : n) })}/></label><label>Color<input type="color" value={node.data.color} onChange={e => update({ ...d, nodes: d.nodes.map(n => n.id === node.id ? { ...n, data: { ...n.data, color: e.target.value } } : n) })}/></label><Button variant="outline" onClick={() => { snapshot(); const n = { ...node, id: crypto.randomUUID(), position: { x: node.position.x + 25, y: node.position.y + 25 }, selected: false }; update({ ...d, nodes: [...d.nodes, n] }); }}>Duplicate</Button></> : edge ? <label>Connection label<input value={String(edge.label || '')} onChange={e => update({ ...d, edges: d.edges.map(x => x.id === edge.id ? { ...x, label: e.target.value } : x) })}/></label> : <p>Select a component or connection.</p>}{edge&&<label>Connector<select aria-label="Connector style" value={edge.type||connector} onChange={e=>{setConnector(e.target.value);update({...d,edges:d.edges.map(x=>x.id===edge.id?{...x,type:e.target.value}:x)})}}><option value="straight">Straight</option><option value="default">Curved</option><option value="smoothstep">Elbow</option></select></label>}{selected.length>1&&<Button variant="outline" onClick={()=>{snapshot();update({...d,nodes:d.nodes.map(n=>n.selected?{...n,position:{...n.position,x:selected[0].position.x}}:n)})}}>Align left</Button>}{!node&&!edge&&<><div className="ed-count"><b>{d.nodes.length}</b>Components<b>{d.edges.length}</b>Connections</div><p className="small">Use a template or start with a blank canvas.</p></>}</div></div><div className="ed-bottom"><span className="small">Shift + click to select multiple components. Drag handles to connect.</span><span className="small">{status}</span></div></div><p className="small" style={{marginTop:12}}>Select and drag components, connect two nodes, and edit labels in Properties. Drafts are stored in this browser.</p></div>;
}
