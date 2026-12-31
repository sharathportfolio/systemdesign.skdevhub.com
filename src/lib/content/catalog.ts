import raw from '@/generated/catalog.json';
export type Entry = {
    id: string;
    title: string;
    path: string;
    category: string;
    parent?: string;
    file?: string;
    text?: string;
};
export const catalog: Entry[] = raw;
export const byId = (id: string) => catalog.find(e => e.id === id);
export const childrenOf = (id: string) => catalog.filter(e => e.parent === id);
export const pathFor = (id: string) => byId(id)?.path ?? '/';
export const fromPath = (p: string) => catalog.find(e => e.path === ('/' + p.split('/').filter(Boolean).join('/') + '/').replace(/^\/\/$/, '/')) || (p.startsWith('/reference/') ? byId(p.split('/')[2]) : undefined);
