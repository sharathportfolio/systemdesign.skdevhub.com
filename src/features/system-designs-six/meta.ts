import data from './designs.json';
export const designs=data;
export type Design=(typeof data)[number];
export function designAtPath(path:string){return data.find(d=>d.path===path)}
export function chapterFor(id:string){
 for(const design of data){
  const index=design.chapters.findIndex(c=>c.id===id);
  if(index>=0)return {design,index,chapter:design.chapters[index],previous:design.chapters[index-1],next:design.chapters[index+1]};
 }
 return undefined;
}
export function chapterPath(d:Design,c:Design['chapters'][number]){return d.path+'guide/'+c.slug+'/'}
