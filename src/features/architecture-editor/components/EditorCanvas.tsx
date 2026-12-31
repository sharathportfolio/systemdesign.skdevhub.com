'use client';
import { ReactFlow, Background, type ReactFlowInstance, MarkerType, addEdge, applyNodeChanges, applyEdgeChanges, type Connection } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import {useEffect,useRef} from 'react';
import ArchitectureNode from '../nodes/ArchitectureNode';
import type { Diagram, DiagramNode } from '../logic/types';
import { newNode } from '../templates/templates';
const nodeTypes = { architecture: ArchitectureNode };
export default function EditorCanvas({ diagram: d, onChange, snap, connector, onHistory, tool, zoomAction }: {
    diagram: Diagram;
    onChange: (d: Diagram) => void;
    snap: boolean;
    connector: string;
    onHistory: () => void;
    tool:string; zoomAction:{kind:string;seq:number};
}) {
    const flow=useRef<ReactFlowInstance<DiagramNode>|null>(null);
    useEffect(()=>{if(zoomAction.kind==='in')void flow.current?.zoomIn();else if(zoomAction.kind==='out')void flow.current?.zoomOut();else void flow.current?.fitView({padding:.15})},[zoomAction]);
    return <div className="editor-canvas" onDragOver={e => e.preventDefault()} onDrop={e => {
            e.preventDefault();
            const kind = e.dataTransfer.getData('application/systemcraft');
            if (kind) {
                onHistory();
                onChange({ ...d, nodes: [...d.nodes, newNode(kind, 80 + d.nodes.length * 15, 80 + d.nodes.length * 15)] });
            }
        }}><ReactFlow<DiagramNode> onInit={instance=>{flow.current=instance}} nodes={d.nodes} edges={d.edges} nodeTypes={nodeTypes} onNodesChange={changes => onChange({ ...d, nodes: applyNodeChanges(changes, d.nodes) })} onEdgesChange={changes => onChange({ ...d, edges: applyEdgeChanges(changes, d.edges) })} onNodeDragStart={onHistory} onConnect={(c: Connection) => { onHistory(); onChange({ ...d, edges: addEdge({ ...c, type: connector, markerEnd: { type: MarkerType.ArrowClosed } }, d.edges) }); }} snapToGrid={snap} snapGrid={[20, 20]} panOnDrag={tool==='hand'} nodesDraggable={tool!=='hand'} selectionOnDrag={tool==='select'} multiSelectionKeyCode="Shift" fitView colorMode="dark" deleteKeyCode={['Delete', 'Backspace']}><Background gap={18} color="#354030" size={1}/></ReactFlow></div>;
}
