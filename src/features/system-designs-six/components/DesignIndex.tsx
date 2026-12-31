import Link from 'next/link';
import {designAtPath,chapterPath} from '../meta';
import {presentation} from '../presentation';
import type {Key} from '../model';
import type {Entry} from '@/lib/content/catalog';
import {Heading} from '@/components/common/PageParts';
import './design-index.css';
export default function DesignIndex({entry}:{entry:Entry}){
 const d=designAtPath(entry.path);
 if(!d)return null;
 const p=presentation[d.key as Key];
 if(!p)return null;
 return <>
  <Heading eyebrow="SYSTEM DESIGN" title={d.title} description={d.description}/>
  <section className="panel section sd6-overview">
   <div className="sd6-overview-metrics">
    {[[d.chapters.length,'Chapters'],[d.chapters.length*2,'Visual scenes'],[p.pages,'Source PDF pages']].map(([n,label])=><div key={label}><small>{label}</small><strong>{n}</strong></div>)}
   </div>
   <h2>Architecture at a glance</h2>
   <p>{d.description}</p>
   <div className="sd6-overview-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>
   <div className="sd6-overview-actions">
    <Link className="primary" href={chapterPath(d,d.chapters[0])}>Start reading →</Link>
    <Link className="secondary" href={chapterPath(d,d.chapters[p.final])}>Final architecture</Link>
   </div>
  </section>
  {p.groups.map(([title,indices])=><section className="section" key={title}>
   <h2>{title}</h2>
   <div className="sd6-chapter-grid">{indices.map(i=>{
    const c=d.chapters[i];
    return <Link className="tile sd6-chapter" key={c.id} href={chapterPath(d,c)}>
     <h3>{c.title} <span aria-hidden="true">↗</span></h3>
     <small>2 visual scenes · {c.source==='Extension'?'Engineering extension':'Source pp. '+c.source}</small>
    </Link>
   })}</div>
  </section>)}
 </>;
}
