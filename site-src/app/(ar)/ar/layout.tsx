import type { Metadata } from 'next';
import Document from '@/components/Document';
import SiteShell, { metadataFor, viewport } from '@/components/SiteShell';

export const metadata: Metadata = metadataFor('ar');
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Document lang="ar">
      <SiteShell lang="ar">{children}</SiteShell>
    </Document>
  );
}
