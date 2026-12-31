import designs from './designs.json';
export { designs };
export type SystemDesign = (typeof designs)[number];
export type SystemDesignKey = 'airbnb' | 'search-systems' | 'whatsapp';
export function systemDesignFor(id:string) {
  return designs.find(d => d.rootId===id || d.groups.some(g=>g.id===id) || d.chapters.some(c=>c.id===id));
}
export function isSystemDesignIndex(id:string) {
  return designs.some(d=>d.rootId===id || d.groups.some(g=>g.id===id));
}
export function systemDesignChapter(id:string) {
  const design=systemDesignFor(id);
  if(!design) return undefined;
  const index=design.chapters.findIndex(c=>c.id===id);
  if(index<0) return undefined;
  return {design,index,chapter:design.chapters[index],previous:design.chapters[index-1]?.id,next:design.chapters[index+1]?.id};
}
