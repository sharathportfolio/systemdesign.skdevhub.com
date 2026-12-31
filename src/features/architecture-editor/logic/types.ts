import type { Node, Edge } from '@xyflow/react';
export type NodeData = {
    label: string;
    kind: string;
    color: string;
};
export type DiagramNode = Node<NodeData, 'architecture'>;
export type Diagram = {
    id: string;
    name: string;
    nodes: DiagramNode[];
    edges: Edge[];
};
