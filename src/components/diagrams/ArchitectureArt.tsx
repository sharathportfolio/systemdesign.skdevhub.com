export default function ArchitectureArt({ feed = false }: {
    feed?: boolean;
}) {
    const labels = feed ? ['Post', 'Queue', 'Feed A', 'Feed B'] : ['Client', 'API', 'Redis', 'DB'];
    return <div className="diagramart"><svg viewBox="0 0 260 100" role="img" aria-label="Architecture diagram"><path d="M65 50H91M160 50H183V25H199M183 50V75H199" stroke="#9cab90" strokeDasharray="4 4" fill="none"/>{[[5, 34, 60], [91, 34, 69], [199, 9, 56], [199, 59, 56]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height="32" rx="6" fill="#24351d" stroke="#a6d66b"/><text x={x + w / 2} y={y + 20} textAnchor="middle" fill="#c2f36c" fontSize="10">{labels[i]}</text></g>)}</svg></div>;
}
