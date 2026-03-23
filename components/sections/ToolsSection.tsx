'use client';

import { motion } from 'framer-motion';

type PricingTier = 'FREE' | 'PAID' | 'FREEMIUM';

interface Tool {
  name: string;
  desc: string;
  pricing: PricingTier;
}

interface Category {
  label: string;
  emoji: string;
  tools: Tool[];
}

const categories: Category[] = [
  {
    label: 'Design',
    emoji: '🎨',
    tools: [
      { name: 'Figma', desc: 'Industry standard for UI/UX design and collaboration', pricing: 'FREEMIUM' },
      { name: 'Sketch', desc: 'Mac-only vector design tool — dominated before Figma', pricing: 'PAID' },
      { name: 'Adobe XD', desc: 'Adobe\'s prototyping and design tool (legacy, declining)', pricing: 'PAID' },
      { name: 'Framer', desc: 'Code-powered design with real components and CMS', pricing: 'FREEMIUM' },
    ],
  },
  {
    label: 'Prototyping',
    emoji: '🔄',
    tools: [
      { name: 'Figma Prototyping', desc: 'Built-in flow prototyping — good for 80% of cases', pricing: 'FREEMIUM' },
      { name: 'ProtoPie', desc: 'Advanced interactions with sensors and variables', pricing: 'PAID' },
      { name: 'Principle', desc: 'Mac-only, animation-first prototyping tool', pricing: 'PAID' },
      { name: 'InVision', desc: 'Classic clickable prototype tool (legacy, sunsetting)', pricing: 'FREEMIUM' },
    ],
  },
  {
    label: 'Research',
    emoji: '🔍',
    tools: [
      { name: 'Maze', desc: 'Unmoderated usability testing at scale', pricing: 'FREEMIUM' },
      { name: 'Hotjar', desc: 'Heatmaps, session recordings, and surveys', pricing: 'FREEMIUM' },
      { name: 'Lookback', desc: 'Moderated research with screen sharing and recording', pricing: 'PAID' },
      { name: 'UserTesting', desc: 'On-demand panel of testers for quick studies', pricing: 'PAID' },
    ],
  },
  {
    label: 'Handoff',
    emoji: '📦',
    tools: [
      { name: 'Zeplin', desc: 'Design-to-dev handoff with specs, tokens, and notes', pricing: 'FREEMIUM' },
      { name: 'Figma Dev Mode', desc: 'Built-in inspect mode for developers in Figma', pricing: 'FREEMIUM' },
      { name: 'Storybook', desc: 'Component library documentation for developers', pricing: 'FREE' },
    ],
  },
  {
    label: 'Assets',
    emoji: '🖼️',
    tools: [
      { name: 'Unsplash', desc: 'High-quality free stock photography', pricing: 'FREE' },
      { name: 'Noun Project', desc: 'Massive library of icons and symbols', pricing: 'FREEMIUM' },
      { name: 'Google Fonts', desc: '1,400+ free web fonts with easy embedding', pricing: 'FREE' },
      { name: 'Lucide', desc: 'Open-source, consistent icon set (used in this app!)', pricing: 'FREE' },
    ],
  },
  {
    label: 'Color',
    emoji: '🎨',
    tools: [
      { name: 'Coolors', desc: 'Generate, save, and share color palettes fast', pricing: 'FREEMIUM' },
      { name: 'Adobe Color', desc: 'Color wheel + harmony rules from Adobe', pricing: 'FREE' },
      { name: 'Huemint', desc: 'AI-generated brand color palettes', pricing: 'FREE' },
      { name: 'Randoma11y', desc: 'Random accessible color pairs that pass WCAG', pricing: 'FREE' },
    ],
  },
  {
    label: 'Typography',
    emoji: '🔤',
    tools: [
      { name: 'Google Fonts', desc: 'Free web font hosting — just add a link tag', pricing: 'FREE' },
      { name: 'Fontpair', desc: 'Curated font pairing suggestions', pricing: 'FREE' },
      { name: 'Type Scale', desc: 'Visual type scale generator based on a ratio', pricing: 'FREE' },
      { name: 'Archetype', desc: 'Advanced type system and variable font explorer', pricing: 'FREE' },
    ],
  },
  {
    label: 'AI Design',
    emoji: '🤖',
    tools: [
      { name: 'Google Stitch', desc: 'AI-powered UI design — describe a screen, get a working Figma-ready layout instantly', pricing: 'FREE' },
      { name: 'Galileo AI', desc: 'Generate polished UI designs from a text prompt in seconds', pricing: 'FREEMIUM' },
      { name: 'Uizard', desc: 'Turn sketches or screenshots into editable wireframes with AI', pricing: 'FREEMIUM' },
      { name: 'Figma AI', desc: 'Built-in AI in Figma — auto-fill content, rename layers, generate designs', pricing: 'FREEMIUM' },
      { name: 'Relume', desc: 'AI sitemap and wireframe generator for web projects', pricing: 'FREEMIUM' },
      { name: 'Locofy', desc: 'Convert Figma designs to production-ready React/Next.js code with AI', pricing: 'FREEMIUM' },
    ],
  },
  {
    label: 'Inspiration',
    emoji: '✨',
    tools: [
      { name: 'Dribbble', desc: 'Designer portfolio and showcase community', pricing: 'FREEMIUM' },
      { name: 'Mobbin', desc: 'Real app screenshots organized by pattern', pricing: 'FREEMIUM' },
      { name: 'Awwwards', desc: 'Award-winning web design gallery', pricing: 'FREE' },
      { name: 'Behance', desc: 'Adobe\'s portfolio platform for all creative work', pricing: 'FREE' },
      { name: 'Muzli', desc: 'Browser extension that shows design inspiration daily', pricing: 'FREE' },
    ],
  },
];

const pricingColor: Record<PricingTier, React.CSSProperties> = {
  FREE: { background: '#ECFDF5', color: '#065F46' },
  PAID: { background: '#FFF1F2', color: '#9F1239' },
  FREEMIUM: { background: '#EFF6FF', color: '#1E40AF' },
};

export function ToolsSection() {
  return (
    <div className="min-h-screen bg-[#F0FDF4] text-[#064E3B] py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#10B981] mb-4">Section 12</p>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-none mb-6 text-[#064E3B]">
          YOU&apos;RE EQUIPPED.<br />
          <span className="text-[#10B981]">NOW GO BUILD</span><br />
          SOMETHING.
        </h1>
        <p className="text-lg text-[#064E3B]/60 max-w-xl mx-auto">
          The full designer toolkit. Pick the right tool for the job — not the trendiest one.
        </p>
      </motion.div>

      {/* Categories */}
      <div className="max-w-6xl mx-auto space-y-12">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: ci * 0.08 }}
          >
            <h2 className="text-xl font-black uppercase tracking-wide mb-4 flex items-center gap-2 border-b-2 border-[#10B981]/30 pb-2">
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {cat.tools.map((tool, ti) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: ci * 0.08 + ti * 0.05 }}
                  whileHover={{ y: -2 }}
                  className="bg-white border border-[#10B981]/20 p-4 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-black text-[#064E3B] text-sm">{tool.name}</p>
                    <span
                      className="text-[10px] font-black px-1.5 py-0.5 rounded shrink-0"
                      style={{ background: pricingColor[tool.pricing].background, color: pricingColor[tool.pricing].color }}
                    >
                      {tool.pricing}
                    </span>
                  </div>
                  <p className="text-xs text-[#064E3B]/60 leading-snug">{tool.desc}</p>
                  <span
                    className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 self-start rounded-full"
                    style={{ background: '#ECFDF5', color: '#10B981' }}
                  >
                    {cat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Final message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-20 max-w-3xl mx-auto text-center"
      >
        <div className="bg-[#10B981] p-8 text-white">
          <p className="text-2xl font-black mb-2">You finished the book.</p>
          <p className="text-base opacity-80">
            Now the real work starts. Pick up Figma, open a browser, and build something for a real person.
            The best designers ship. Everything else is theory.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
