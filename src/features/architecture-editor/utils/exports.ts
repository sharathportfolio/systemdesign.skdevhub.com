import type { Diagram } from '../logic/types';
import { download } from '@/services/export';
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c] || c));
export function svgFor(d: Diagram) { const x = Math.min(0, ...d.nodes.map(n => n.position.x)) - 30, y = Math.min(0, ...d.nodes.map(n => n.position.y)) - 30, w = Math.max(300, ...d.nodes.map(n => n.position.x + Number(n.style?.width || 150))) - x + 30, h = Math.max(200, ...d.nodes.map(n => n.position.y + Number(n.style?.height || 64))) - y + 30; const center = (id: string) => { const n = d.nodes.find(n => n.id === id); return n ? [n.position.x + Number(n.style?.width || 150) / 2, n.position.y + Number(n.style?.height || 64) / 2] : [0, 0]; }; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}"><defs><marker id="a" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto"><path d="M0,0 L9,3 L0,6" fill="#a4ad9d"/></marker></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#101310"/>${d.edges.map(e => { const [a, b] = center(e.source), [c, f] = center(e.target); return `<path d="${e.type === 'smoothstep' ? `M${a} ${b} H${(a + c) / 2} V${f} H${c}` : e.type === 'default' ? `M${a} ${b} C${(a + c) / 2} ${b},${(a + c) / 2} ${f},${c} ${f}` : `M${a} ${b} L${c} ${f}`}" fill="none" stroke="#a4ad9d" marker-end="url(#a)"/><text x="${(a + c) / 2}" y="${(b + f) / 2 - 5}" fill="#edf0e9" font-size="11">${esc(String(e.label || ''))}</text>`; }).join('')}${d.nodes.map(n => { const w = Number(n.style?.width || 150), h = Number(n.style?.height || 64); return `<rect x="${n.position.x}" y="${n.position.y}" width="${w}" height="${h}" rx="8" fill="#20291d" stroke="${esc(n.data.color)}"/><text x="${n.position.x + w / 2}" y="${n.position.y + h / 2 + 4}" text-anchor="middle" font-family="sans-serif" font-size="12" fill="${esc(n.data.color)}">${esc(n.data.label)}</text>`; }).join('')}</svg>`; }
export function exportDiagram(d: Diagram, format: string) {
    const name = d.name.replace(/[^a-z0-9-]+/gi, '-');
    if (format === 'JSON') {
        download(name + '.json', JSON.stringify(d, null, 2), 'application/json');
        return;
    }
    const svg = svgFor(d);
    if (format === 'SVG') {
        download(name + '.svg', svg, 'image/svg+xml');
        return;
    }
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })), img = new Image();
    img.onload = () => {
        const c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        c.getContext('2d')?.drawImage(img, 0, 0);
        c.toBlob(b => {
            if (b)
                download(name + '.png', b, 'image/png');
        });
        URL.revokeObjectURL(url);
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
}
export function validateDiagram(x: unknown): x is Diagram {
    if (!x || typeof x !== 'object')
        return false;
    const d = x as Diagram;
    return typeof d.name === 'string' && Array.isArray(d.nodes) && Array.isArray(d.edges) && d.nodes.length <= 500 && d.edges.length <= 1000 && d.nodes.every(n => typeof n.id === 'string' && Number.isFinite(n.position?.x) && Number.isFinite(n.position?.y) && typeof n.data?.label === 'string' && typeof n.data?.kind === 'string' && /^#[0-9a-f]{6}$/i.test(n.data?.color)) && d.edges.every(e => d.nodes.some(n => n.id === e.source) && d.nodes.some(n => n.id === e.target));
}
