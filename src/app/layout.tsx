import type { Metadata, Viewport } from 'next';
import './globals.css';
import '../styles/base.css';
import '../styles/sidebar.css';
import '../styles/workspaces.css';
import '../styles/editor.css';
import '../styles/visual-reference.css';
import '../styles/calculator-visualization.css';
import '../styles/react-adaptations.css';
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const metadata: Metadata = {
  title: {
    default: 'SystemCraft — System Design Reference',
    template: '%s | SystemCraft',
  },
  description:
    'Technical reference for system design, architecture diagrams and capacity estimation. 86 concepts, 18 system designs and 24 calculators.',
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  applicationName: 'SystemCraft',
  manifest: base + '/manifest.webmanifest',
  icons: { icon: base + '/icon.svg', apple: base + '/icon-192.png' },
  openGraph: {
    type: 'website',
    siteName: 'SystemCraft',
    title: 'SystemCraft — System Design Reference',
    description:
      'Technical notes, architecture editor and engineering calculators.',
  },
};
export const viewport: Viewport = {
  themeColor: '#101310',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
