import Link from 'next/link';
import { sections } from '@/data/sections';

const cardSizes = [
  'col-span-2 row-span-1 md:col-span-2 md:row-span-2', // Core Principles
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1 md:col-span-1 md:row-span-2', // Typography — tall on desktop
  'col-span-2 row-span-1',                              // Layout — wide
  'col-span-2 row-span-1 md:col-span-2 md:row-span-2', // Design Styles
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f5f0] font-sans">
      {/* Header */}
      <header className="bg-black px-5 md:px-10 py-4 flex items-center justify-between gap-4">
        <span className="text-white font-black text-sm md:text-base tracking-widest uppercase whitespace-nowrap">
          Design Styles for Beginners
        </span>
        <span className="text-[#f5f100] font-bold text-[10px] uppercase tracking-widest opacity-70 whitespace-nowrap">
          12 Chapters · Free
        </span>
      </header>

      {/* Hero */}
      <section className="px-5 md:px-10 py-12 md:py-24 bg-white border-b-4 border-black">
        <div className="max-w-5xl mx-auto">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/40 mb-5">
            The Complete UX/UI Design Guide
          </p>
          <h1 className="text-5xl sm:text-7xl md:text-[9rem] font-black uppercase leading-[0.9] tracking-tighter text-black mb-6">
            EVERY<br/>THING<br/>DESIGN.
          </h1>
          <p className="text-base md:text-xl text-black/50 max-w-xl mb-8 leading-relaxed font-medium">
            Principles, color theory, typography, layout, 12 design styles, UX laws, components, accessibility, motion, process, and tools.
          </p>
          <Link
            href={`/section/${sections[0].slug}`}
            className="btn-neu inline-flex items-center gap-3 bg-black text-white px-6 py-3 md:px-8 md:py-4 font-black text-sm uppercase tracking-widest border-4 border-black"
          >
            Start Reading
            <span className="text-[#f5f100]">→</span>
          </Link>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-10 py-10">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-black/30 mb-6">12 Chapters</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[150px] md:auto-rows-[170px]">
            {sections.map((section, i) => (
              <Link
                key={section.id}
                href={`/section/${section.slug}`}
                className={`card-neu ${cardSizes[i] || 'col-span-1 row-span-1'} group relative flex flex-col justify-between p-5 border-4 border-black cursor-pointer overflow-hidden`}
                style={{
                  backgroundColor: section.color,
                  color: getLabelColor(section.color),
                }}
              >
                {/* Number badge */}
                <div className="flex items-start justify-between">
                  <span className="text-2xl">{section.emoji}</span>
                  <span className="text-[10px] font-black opacity-50 tabular-nums">
                    {String(section.sectionNumber).padStart(2, '0')}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <div className="font-black uppercase leading-tight text-base md:text-lg tracking-tight">
                    {section.title}
                  </div>
                  <div className="text-[11px] opacity-50 font-medium mt-1 normal-case tracking-normal line-clamp-1">
                    {section.subtitle}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-4 px-6 md:px-10 py-8 border-t-4 border-black flex items-center justify-between">
        <span className="font-black text-xs uppercase tracking-widest text-black/40">
          Design Styles for Beginners
        </span>
        <span className="text-xs text-black/30 font-medium">
          Made with 💛 from DzidziQ
        </span>
      </footer>
    </main>
  );
}

function getLabelColor(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55 ? '#000000' : '#ffffff';
}
