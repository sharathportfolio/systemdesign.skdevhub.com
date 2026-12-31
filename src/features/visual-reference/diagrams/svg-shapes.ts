export const escapeSvg = (v: string) =>
  v.replace(
    /[&<>"']/g,
    (c) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&apos;',
      })[c] ?? c,
  );
export const defs = `<defs><linearGradient id="face" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c7ddfa"/><stop offset="1" stop-color="#7c9bc8"/></linearGradient><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#73816c" stroke-width="1.2"/></marker></defs>`;
export function node(
  x: number,
  y: number,
  label: string,
  sub: string,
  type: string,
  off = false,
) {
  label = escapeSvg(label);
  sub = escapeSvg(sub);
  let shape = '';
  let color = off
    ? '#ee8c86'
    : type === 'cache'
      ? '#c2f36c'
      : type === 'queue'
        ? '#f1c18b'
        : '#c5d8ee';
  if (type === 'server' || type === 'db') {
    shape =
      type === 'db'
        ? `<path d="M-30 -18V18C-30 35 30 35 30 18V-18" fill="#4b6687" stroke="${color}"/><ellipse cy="-18" rx="30" ry="12" fill="${color}"/><path d="M-30 1C-30 15 30 15 30 1M-30 12C-30 26 30 26 30 12" stroke="${color}" fill="none"/>`
        : `<path d="M-31 -13L0 -31L31 -13L0 5Z" fill="${color}"/><path d="M-31 -13V17L0 35V5Z" fill="#6c88b0"/><path d="M0 5L31 -13V17L0 35Z" fill="#466289"/><path d="M-24 -4L-7 6M-24 4L-7 14M-24 12L-7 22" stroke="#bed7f6" stroke-width="2"/><circle cx="22" cy="11" r="2.5" fill="${off ? '#ff7575' : '#8af0aa'}"/>`;
  } else if (type === 'client') {
    shape = `<rect x="-29" y="-25" width="58" height="41" rx="5" fill="#253829" stroke="#a4bf94" stroke-width="1.5"/><rect x="-22" y="-18" width="44" height="26" rx="2" fill="#a7c0a1"/><path d="M0 16V26M-13 26H13" stroke="#a4bf94" stroke-width="3" stroke-linecap="round"/>`;
  } else {
    shape =
      `<path d="M-34 -12L0 -32L34 -12L0 8Z" fill="${color}"/><path d="M-34 -12V7L0 27V8Z" fill="#708875"/><path d="M0 8L34 -12V7L0 27Z" fill="#465e4c"/>` +
      (type === 'queue'
        ? '<path d="M-14 -12L0 -20L14 -12M-14 -6L0 2L14 -6" fill="none" stroke="#283021" stroke-width="2"/>'
        : type === 'cache'
          ? '<path d="M4 -22L-9 -9H1L-4 1L13 -13H2Z" fill="#334b24"/>'
          : '<path d="M-13 -11L0 -19L13 -11M0 -19V-3" stroke="#243324" fill="none" stroke-width="2.5"/><circle cx="-13" cy="-11" r="3.5" fill="#243324"/><circle cx="13" cy="-11" r="3.5" fill="#243324"/><circle cy="-3" r="3.5" fill="#243324"/>');
  }
  return `<g transform="translate(${x} ${y})" ${off ? 'opacity=".65"' : ''}><title>${label}: ${sub}</title>${shape}<text y="54" text-anchor="middle" fill="#edf0e9" font-size="13" font-weight="700">${label}</text><text y="70" text-anchor="middle" fill="${off ? '#f48b85' : '#a2b09b'}" font-size="10">${sub}</text>${off ? '<circle cx="29" cy="-24" r="10" fill="#6a302e" stroke="#f47777"/><path d="M25 -28L33 -20M33 -28L25 -20" stroke="#fff" stroke-width="2"/>' : ''}</g>`;
}
export function edge(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  active = true,
  back = true,
  label = '',
  speed = 1,
) {
  label = escapeSvg(label);
  let d = `M${x1} ${y1} C${(x1 + x2) / 2} ${y1},${(x1 + x2) / 2} ${y2},${x2} ${y2}`,
    r = `M${x2} ${y2 + 9} C${(x1 + x2) / 2} ${y2 + 9},${(x1 + x2) / 2} ${y1 + 9},${x1} ${y1 + 9}`;
  let s = `<path d="${d}" fill="none" stroke="${active ? '#74836d' : '#815352'}" stroke-width="1.6" ${active ? 'marker-end="url(#arrow)"' : 'stroke-dasharray="5 5"'}/>`;
  if (active) {
    for (let i = 0; i < 2; i++)
      s += `<circle class="packet" r="4" fill="#ffac68"><animateMotion path="${d}" dur="${(2.5 + i * 0.35) / speed}s" begin="${-i * 1.1}s" repeatCount="indefinite"/></circle>`;
    if (back)
      s += `<path d="${r}" stroke="#435e49" fill="none" stroke-width="1" stroke-dasharray="3 4"/><circle class="packet" r="3.5" fill="#66d7a0"><animateMotion path="${r}" dur="${3.2 / speed}s" repeatCount="indefinite"/></circle>`;
  }
  if (label)
    s += `<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 11}" text-anchor="middle" font-size="10" fill="${active ? '#aab8a4' : '#ee8c86'}">${label}</text>`;
  return s;
}
