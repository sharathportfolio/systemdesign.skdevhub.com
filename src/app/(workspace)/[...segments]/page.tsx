import DesignIndex from '@/features/system-designs-six/components/DesignIndex';
import { designAtPath, chapterFor, chapterPath } from '@/features/system-designs-six/meta';
import SystemDesignIndex from '@/features/system-designs/components/SystemDesignIndex';
import { isSystemDesignIndex, systemDesignChapter } from '@/features/system-designs/design-meta';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { catalog, fromPath } from '@/lib/content/catalog';
import notes from '@/generated/notes.json';
import {topics} from '@/features/visual-reference/topic-registry';
import VisualReferencePage from '@/features/visual-reference/components/VisualReferencePage';
import NotePage from '@/features/notes/NotePage';
import CalculatorPage from '@/features/calculators/CalculatorPage';
import ReferencePage from '@/features/reference/ReferencePage';
import ArchitectureEditor from '@/features/architecture-editor/ArchitectureEditor';
import ArchitectureReference from '@/features/architecture-reference/ArchitectureReference';
import HomePage from '@/features/home/HomePage';
import NotificationIndex from '@/features/notification-system/components/NotificationIndex';
export const dynamicParams = false;
export function generateStaticParams() { return [...new Set(catalog.flatMap(x => [x.path, '/reference/' + x.id + '/']).filter(x => x !== '/'))].map(path => ({ segments: path.split('/').filter(Boolean) })); }
;
type Props = {
    params: Promise<{
        segments: string[];
    }>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { segments } = await params; const e = fromPath('/' + segments.join('/') + '/'); return { title: e?.title ?? 'Reference', description: e?.text?.slice(0, 160) ?? 'SystemCraft technical reference', alternates: e ? { canonical: (process.env.NEXT_PUBLIC_BASE_PATH||'')+e.path } : undefined }; }
;
export default async function Page({ params }: Props) {
    const { segments } = await params;
    const e = fromPath('/' + segments.join('/') + '/');
    if (!e)
        notFound();
    const note = notes[e.id as keyof typeof notes];
    if (designAtPath(e.path)) return <DesignIndex entry={e}/>;
    const sixChapter = chapterFor(e.id);
    if (sixChapter) {
        const sixTopic = topics[e.id];
        if (!sixTopic) notFound();
        return <VisualReferencePage key={e.id} topic={sixTopic} note={note}
          parent={sixChapter.design.path}
          previous={sixChapter.previous ? chapterPath(sixChapter.design, sixChapter.previous) : undefined}
          next={sixChapter.next ? chapterPath(sixChapter.design, sixChapter.next) : undefined}/>;
    }
    if (isSystemDesignIndex(e.id)) return <SystemDesignIndex entry={e} />;
    const designChapter = systemDesignChapter(e.id);
    if (designChapter) {
        const designTopic = topics[e.id];
        if (!designTopic) notFound();
        const designLink = (id: string | undefined) => id ? catalog.find(x => x.id === id)?.path : undefined;
        return <VisualReferencePage key={e.id} topic={designTopic} note={note}
            parent={designLink(e.parent) ?? designLink(designChapter.design.rootId) ?? '/'}
            previous={designLink(designChapter.previous)}
            next={designLink(designChapter.next)}/>;
    }

if (
  e.id === 'case-1' ||
  e.id.startsWith('ntf-group-')
) {
  return <NotificationIndex entry={e} />;
}

if (/^ntf-\d+$/.test(e.id)) {
  const notificationTopic = topics[e.id];

  if (!notificationTopic) {
    notFound();
  }

  const chapter = Number(e.id.slice(4));

  const link = (id: string) =>
    catalog.find(x => x.id === id)?.path;

  return (
    <VisualReferencePage
      key={e.id}
      topic={notificationTopic}
      note={note}
      parent={
        link(e.parent ?? 'case-1') ??
        '/system-designs/notification-system/'
      }
      previous={
        chapter > 0
          ? link('ntf-' + (chapter - 1))
          : undefined
      }
      next={
        chapter < 21
          ? link('ntf-' + (chapter + 1))
          : undefined
      }
    />
  );
}

    const topic=topics[e.id];
    if(topic){const prefix=e.id.startsWith('ig-')?'ig-':e.id.startsWith('step-')?'step-':'';const chapter=prefix?Number(e.id.slice(prefix.length)):-1;const limit=prefix==='step-'?5:25;const link=(id:string)=>catalog.find(x=>x.id===id)?.path;return <VisualReferencePage key={e.id} topic={topic} note={note} parent={link(e.parent??'concepts')??'/concepts/'} previous={chapter>0?link(prefix+(chapter-1)):undefined} next={chapter>=0&&chapter<limit?link(prefix+(chapter+1)):undefined}/>;}
    if (note)
        return <NotePage entry={e} note={note}/>;
    if (e.id.startsWith('calc-'))
        return <CalculatorPage id={Number(e.id.split('-')[1])}/>;
    if (e.id === 'architecture')
        return <ArchitectureEditor />;
    if (e.id === 'architecture-reference')
        return <ArchitectureReference />;
    if (e.id === 'home')
        return <HomePage />;
    return <ReferencePage entry={e}/>;
}
