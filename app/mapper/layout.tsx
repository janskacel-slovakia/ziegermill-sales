import type { Metadata } from 'next';

// An internal drawing tool (floor zones over the building picture): not for search engines.
export const metadata: Metadata = { title: 'Mapper', robots: { index: false, follow: false } };

export default function MapperLayout({ children }: { children: React.ReactNode }) {
  return children;
}
