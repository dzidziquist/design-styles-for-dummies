import { sections } from '@/data/sections';
import { notFound } from 'next/navigation';
import { SectionPage } from '@/components/SectionPage';

export function generateStaticParams() {
  return sections.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const section = sections.find((s) => s.slug === slug);
  return { title: section ? `${section.title} — Design Styles for Beginners` : 'Not Found' };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const section = sections.find((s) => s.slug === slug);
  if (!section) notFound();
  return <SectionPage section={section} />;
}
