'use client';

import { motion } from 'framer-motion';
import { BauhausCard } from '@/components/style-cards/BauhausCard';
import { SwissCard } from '@/components/style-cards/SwissCard';
import { SkeuomorphismCard } from '@/components/style-cards/SkeuomorphismCard';
import { FlatDesignCard } from '@/components/style-cards/FlatDesignCard';
import { MaterialCard } from '@/components/style-cards/MaterialCard';
import { NeubrutalismCard } from '@/components/style-cards/NeubrutalismCard';
import { GlassmorphismCard } from '@/components/style-cards/GlassmorphismCard';
import { NeumorphismCard } from '@/components/style-cards/NeumorphismCard';
import { ClaymorphismCard } from '@/components/style-cards/ClaymorphismCard';
import { VaporwaveCard } from '@/components/style-cards/VaporwaveCard';
import { CyberpunkCard } from '@/components/style-cards/CyberpunkCard';
import { AuroraCard } from '@/components/style-cards/AuroraCard';

const styleCards = [
  { component: BauhausCard, label: 'Bauhaus' },
  { component: SwissCard, label: 'Swiss / Intl.' },
  { component: SkeuomorphismCard, label: 'Skeuomorphism' },
  { component: FlatDesignCard, label: 'Flat Design' },
  { component: MaterialCard, label: 'Material' },
  { component: NeubrutalismCard, label: 'Neubrutalism' },
  { component: GlassmorphismCard, label: 'Glassmorphism' },
  { component: NeumorphismCard, label: 'Neumorphism' },
  { component: ClaymorphismCard, label: 'Claymorphism' },
  { component: VaporwaveCard, label: 'Vaporwave' },
  { component: CyberpunkCard, label: 'Cyberpunk' },
  { component: AuroraCard, label: 'Aurora' },
];

export function DesignStylesSection() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#FF0080] mb-4">Section 06</p>
        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight leading-none mb-6">
          12 DESIGN STYLES.<br />
          <span className="text-[#FF0080]">12 VISUAL</span><br />
          UNIVERSES.
        </h1>
        <p className="text-lg text-gray-400 max-w-xl mx-auto">
          Each style is a complete philosophy. Learn them all — then break the rules with precision.
        </p>
      </motion.div>

      {/* Style cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
        {styleCards.map(({ component: Card, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            whileHover={{ scale: 1.02 }}
            className="min-h-[280px]"
          >
            <Card />
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-center text-xs text-gray-600 mt-16 tracking-widest uppercase"
      >
        Each card is rendered in its own style — that&apos;s the point
      </motion.p>
    </div>
  );
}
