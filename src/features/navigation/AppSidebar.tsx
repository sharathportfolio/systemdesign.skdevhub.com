'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  Calculator,
  Network,
  FolderOpen,
  Library,
  ChevronRight,
  PanelLeftClose,
  FileText,
  Search,
  Link2,
  Instagram,
  ArrowLeftRight,
  Sigma,
  Folder,
  SquareCheck,
} from 'lucide-react';
import {
  Sidebar,
  SidebarMenuButton,
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@/components/ui/sidebar';
import {
  catalog,
  byId,
  childrenOf,
  pathFor,
  fromPath,
} from '@/lib/content/catalog';
import { useWorkspace } from '@/stores/workspace.store';
import { Bell } from 'lucide-react';
const sections = [
  ['Workspace', 'home', 'framework', 'concepts', 'calculators'],
[
  'System designs',
  'url',
  'feed',
  'case-1',
  'sd-airbnb',
  'sd-search',
  'case-4', 'sd6-root-distributed-logging', 'case-0', 'case-10'],
  [
    'Engineering studio',
    'architecture'
  ]
];
const labels: Record<string, string> = {
  decisions: 'Decision guide',
};
const icons = {
  home: LayoutDashboard,
  framework: BookOpen,
  concepts: Layers,
  calculators: Calculator,
  architecture: Network,
  feed: Instagram,
  url: Link2,
  technologies: Layers,
  decisions: ArrowLeftRight,
  cheatsheets: Sigma,
  formulas: Sigma,
  'case-1': Bell,
};
function Branch({ id, depth = 0 }: { id: string; depth?: number }) {
  const path = usePathname();
  const current = fromPath(path)?.id;
  const e = byId(id);
  const kids =
    id === 'concepts'
      ? catalog.filter(
          (x) => x.id.startsWith('group-') || x.parent === 'concepts',
        )
      : id === 'calculators'
        ? catalog.filter((x) => x.id.startsWith('calc-'))
        : childrenOf(id);
  const [open, setOpen] = useState<boolean | null>(null);
  const expanded =
    open ?? !!kids.find((x) => current === x.id || path.startsWith(x.path));
  const count =
    id === 'concepts'
      ? catalog.filter((x) => x.id.startsWith('concept-')).length
      : id === 'case-library'
        ? 18
        : kids.length;
  const Icon =
    icons[id as keyof typeof icons] ||
    (id.startsWith('group-') ? Folder : FileText);
  if (!e) return null;
  return (
    <Collapsible open={expanded} onOpenChange={setOpen}>
      <div className={'sb-row ' + (current === id ? 'current' : '')}>
        <SidebarMenuButton asChild>
          <Link
            className="sb-link"
            href={e.path}
            aria-current={current === id ? 'page' : undefined}
            title={e.title}
          >
            <Icon size={16} />
            <span className="sb-text">{labels[id] ?? e.title}</span>
            {kids.length > 0 && <span className="sb-count">{count}</span>}
          </Link>
        </SidebarMenuButton>
        {kids.length > 0 && (
          <CollapsibleTrigger
            className="sb-toggle"
            aria-label={'Expand ' + e.title}
          >
            <ChevronRight
              size={15}
              style={{ transform: expanded ? 'rotate(90deg)' : '' }}
            />
          </CollapsibleTrigger>
        )}
      </div>
      <CollapsibleContent className="sb-children">
        {kids.map((k) => (
          <Branch key={k.id} id={k.id} depth={depth + 1} />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}
export default function AppSidebar() {
  const setWidth = useWorkspace((s) => s.setWidth),
    setCollapsed = useWorkspace((s) => s.setCollapsed),
    collapsed = useWorkspace((s) => s.collapsed);
  return (
    <Sidebar id="sidebar">
      <div className="sb-header">
        <Link className="sb-brand" href="/">
          <span className="sb-logo">
            <Network size={22} />
          </span>
          <div>
            <b>
              SystemCraft<span className="accent">.</span>
            </b>
            <div className="small">System design handbook</div>
          </div>
        </Link>
        <button
          className="sb-search"
          onClick={() => window.dispatchEvent(new Event('systemcraft-search'))}
        >
          <Search size={16} />
          <span>Search anything...</span>
          <kbd>⌘ K</kbd>
        </button>
      </div>
      <nav className="sb-content">
        {sections.map(([label, ...ids], i) => (
          <div key={label}>
            {i > 0 && <div className="sb-sep" />}
            {i === 2 && <div className="sb-sep" />}
            <div className="sb-label">{label}</div>
            {ids.map((id) => (
              <Branch id={id} key={id} />
            ))}
          </div>
        ))}
      </nav>
      <div className="sb-footer">
        <span className="sb-status" />
        <div>
          <b>Local knowledge base</b>
          <br />
          V7 · System design reference
        </div>
        <button
          aria-label="Toggle sidebar"
          title="Toggle sidebar"
          onClick={() => setCollapsed(!collapsed)}
        >
          <PanelLeftClose size={16} />
        </button>
      </div>
      <div
        id="resizeHandle"
        role="separator"
        aria-label="Resize sidebar"
        aria-orientation="vertical"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
            setWidth(
              useWorkspace.getState().width +
                (e.key === 'ArrowRight' ? 10 : -10),
            );
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) setWidth(e.clientX);
        }}
      />
    </Sidebar>
  );
}
