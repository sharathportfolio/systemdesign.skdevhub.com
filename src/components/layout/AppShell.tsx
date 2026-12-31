'use client';
import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { PanelLeft } from 'lucide-react';
import { SidebarProvider } from '@/components/ui/sidebar';
import AppSidebar from '@/features/navigation/AppSidebar';
import CommandPalette from '@/features/search/CommandPalette';
import { useWorkspace } from '@/stores/workspace.store';
import { fromPath, catalog } from '@/lib/content/catalog';
import { migrateLegacyPreferences } from '@/services/storage/legacy';
export default function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname(),
    e = fromPath(path),
    id = e?.id ?? 'home';
  const s = useWorkspace();
  useEffect(() => {
    migrateLegacyPreferences();
    void useWorkspace.persist.rehydrate();
    if (window.innerWidth <= 760) useWorkspace.getState().setCollapsed(true);
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator)
      navigator.serviceWorker
        .register((process.env.NEXT_PUBLIC_BASE_PATH || '') + '/sw.js')
        .catch(() => {});
  }, []);
  useEffect(() => {
    useWorkspace.getState().visit(id);
    if (window.innerWidth <= 760) useWorkspace.getState().setCollapsed(true);
  }, [id]);
  useEffect(() => {
    document.documentElement.style.setProperty('--side-width', s.width + 'px');
    document.documentElement.style.setProperty('--read', s.font + 'px');
  }, [s.width, s.font]);
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <SidebarProvider
        id="app"
        className={
          'layout ' +
          (s.collapsed ? 'closed ' : '') +
          (s.focus ? 'focus-mode' : '')
        }
      >
        <AppSidebar />
        <div className="scrim" onClick={() => s.setCollapsed(true)} />
        <main className="main">
          <header>
            <button
              id="menu"
              className="icon"
              aria-label="Toggle navigation"
              aria-expanded={!s.collapsed}
              onClick={() => s.setCollapsed(!s.collapsed)}
            >
              <PanelLeft size={18} />
            </button>
            <details className="crumb">
              <summary>
                Workspace / {e?.title ?? 'Overview'}{' '}
                <span className="accent">▾</span>
              </summary>
              <div className="breadcrumb-menu">
                {catalog
                  .filter(
                    (x) =>
                      !x.file &&
                      !x.id.startsWith('calc-') &&
                      !x.id.startsWith('group-'),
                  )
                  .map((x) => (
                    <Link key={x.id} href={x.path}>
                      {x.title}
                    </Link>
                  ))}
              </div>
            </details>
            <CommandPalette />
          </header>
          <div className="content" id="content">
            {children}
            <div className="footer">
              <span>SystemCraft · Technical reference</span>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Back to top ↑
              </button>
            </div>
          </div>
        </main>
      </SidebarProvider>
    </>
  );
}
