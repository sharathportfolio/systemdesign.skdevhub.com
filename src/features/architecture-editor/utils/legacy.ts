import { MarkerType } from '@xyflow/react';
import type { Diagram } from '../logic/types';
export function convertLegacyDiagram(value: unknown): Diagram | null { if (!value || typeof value !== 'object')
    return null; const x = value as {
    name?: string;
    nodes?: {
        id: number;
        label: string;
        kind: string;
        x: number;
        y: number;
        w?: number;
        h?: number;
        color?: string;
    }[];
    edges?: {
        id: number;
        a: number;
        b: number;
        label?: string;
        style?: string;
    }[];
}; if (!Array.isArray(x.nodes) || !Array.isArray(x.edges) || !x.nodes.every(n => Number.isFinite(n.x) && Number.isFinite(n.y) && typeof n.label === 'string'))
    return null; return { id: crypto.randomUUID(), name: x.name || 'Imported V7 diagram', nodes: x.nodes.map(n => ({ id: String(n.id), type: 'architecture', position: { x: n.x - (n.w || 150) / 2, y: n.y - (n.h || 64) / 2 }, style: { width: n.w || 150, height: n.h || 64 }, data: { label: n.label, kind: n.kind || 'Rectangle', color: /^#[0-9a-f]{6}$/i.test(n.color || '') ? n.color! : '#a7c978' } })), edges: x.edges.filter(e => x.nodes!.some(n => n.id === e.a) && x.nodes!.some(n => n.id === e.b)).map(e => ({ id: String(e.id), source: String(e.a), target: String(e.b), label: e.label || '', type: e.style === 'elbow' ? 'smoothstep' : e.style === 'curved' ? 'default' : 'straight', markerEnd: { type: MarkerType.ArrowClosed } })) }; }
