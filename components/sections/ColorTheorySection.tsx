'use client';

import { motion } from 'framer-motion';

const colorSchemes = [
  {
    name: 'Monochromatic',
    description: 'Shades, tints & tones of one hue',
    swatches: ['#1a0066', '#3300cc', '#6633ff', '#9966ff', '#ccaaff'],
  },
  {
    name: 'Analogous',
    description: 'Neighbors on the color wheel',
    swatches: ['#ff0066', '#ff3300', '#ff6600', '#ff9900', '#ffcc00'],
  },
  {
    name: 'Complementary',
    description: 'Opposites attract — maximum contrast',
    swatches: ['#0066ff', '#0044cc', '#ffffff', '#ff6600', '#cc4400'],
  },
  {
    name: 'Split-Complementary',
    description: 'One + two neighbors of its opposite',
    swatches: ['#3300ff', '#ffffff', '#ffcc00', '#ff6600'],
  },
  {
    name: 'Triadic',
    description: '3 colors equally spaced (120°)',
    swatches: ['#ff3300', '#33ff00', '#0033ff'],
  },
  {
    name: 'Tetradic',
    description: '4 colors forming a rectangle on the wheel',
    swatches: ['#ff0066', '#ff6600', '#00ccff', '#33ff99'],
  },
];

const colorPsychology = [
  { color: '#E63030', name: 'Red', emotions: 'Energy, passion, urgency, danger' },
  { color: '#1C5CE8', name: 'Blue', emotions: 'Trust, calm, intelligence, corporate' },
  { color: '#F5C800', name: 'Yellow', emotions: 'Optimism, creativity, warning, youth' },
  { color: '#2ECC71', name: 'Green', emotions: 'Nature, health, growth, money' },
  { color: '#1a1a1a', name: 'Black', emotions: 'Luxury, power, mystery, sophistication' },
  { color: '#f5f5f5', name: 'White', emotions: 'Purity, space, minimalism, cleanliness' },
  { color: '#9B59B6', name: 'Purple', emotions: 'Royalty, spirituality, creativity, wisdom' },
  { color: '#FF6B35', name: 'Orange', emotions: 'Enthusiasm, fun, affordable, warmth' },
];

// SVG color wheel segments
const wheelColors = [
  '#FF0000', '#FF4000', '#FF8000', '#FFBF00', '#FFFF00', '#80FF00',
  '#00FF00', '#00FF80', '#00FFFF', '#0080FF', '#0000FF', '#8000FF',
];

export function ColorTheorySection() {
  return (
    <div className="min-h-screen bg-[#0D0D1A] text-white py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-20 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#A855F7] mb-4">Section 03</p>
        <h1 className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight leading-none mb-6">
          COLOR ISN&apos;T<br />
          <span className="text-[#A855F7]">DECORATION.</span><br />
          IT&apos;S COMMUNICATION.
        </h1>
        <p className="text-lg text-gray-400 max-w-xl mx-auto">
          Every color triggers an emotion. Every palette tells a story. Learn to speak the language.
        </p>
      </motion.div>

      {/* Color Wheel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="flex justify-center mb-20"
      >
        <div className="relative">
          <svg viewBox="0 0 240 240" width={240} height={240} className="drop-shadow-2xl">
            {wheelColors.map((color, i) => {
              const angle = (i * 360) / 12;
              const rad = (angle * Math.PI) / 180;
              const nextRad = (((angle + 30) * Math.PI) / 180);
              const r1 = 60, r2 = 110;
              const x1 = 120 + r1 * Math.cos(rad - Math.PI / 12);
              const y1 = 120 + r1 * Math.sin(rad - Math.PI / 12);
              const x2 = 120 + r2 * Math.cos(rad - Math.PI / 12);
              const y2 = 120 + r2 * Math.sin(rad - Math.PI / 12);
              const x3 = 120 + r2 * Math.cos(nextRad - Math.PI / 12);
              const y3 = 120 + r2 * Math.sin(nextRad - Math.PI / 12);
              const x4 = 120 + r1 * Math.cos(nextRad - Math.PI / 12);
              const y4 = 120 + r1 * Math.sin(nextRad - Math.PI / 12);
              return (
                <path
                  key={i}
                  d={`M ${x1} ${y1} L ${x2} ${y2} A ${r2} ${r2} 0 0 1 ${x3} ${y3} L ${x4} ${y4} A ${r1} ${r1} 0 0 0 ${x1} ${y1}`}
                  fill={color}
                  stroke="#0D0D1A"
                  strokeWidth={2}
                />
              );
            })}
            <circle cx={120} cy={120} r={55} fill="#0D0D1A" />
            <text x={120} y={115} textAnchor="middle" fill="white" fontSize={11} fontWeight="bold">COLOR</text>
            <text x={120} y={130} textAnchor="middle" fill="#A855F7" fontSize={11} fontWeight="bold">WHEEL</text>
          </svg>
        </div>
      </motion.div>

      {/* Color Schemes */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-3xl font-black uppercase mb-8 tracking-tight">Color Schemes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {colorSchemes.map((scheme, i) => (
            <motion.div
              key={scheme.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              whileHover={{ y: -4 }}
              className="bg-[#1a1a30] p-5 border border-white/10"
            >
              <div className="flex gap-2 mb-3">
                {scheme.swatches.map((c, j) => (
                  <div
                    key={j}
                    className="flex-1 h-8 rounded"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <h3 className="font-black text-sm uppercase tracking-wide text-white mb-1">{scheme.name}</h3>
              <p className="text-xs text-gray-400">{scheme.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 60-30-10 Rule */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="max-w-3xl mx-auto mb-20"
      >
        <h2 className="text-3xl font-black uppercase mb-6 tracking-tight">The 60-30-10 Rule</h2>
        <p className="text-gray-400 mb-6">Every balanced palette follows this ratio: dominant, secondary, accent.</p>
        <div className="flex h-16 w-full rounded overflow-hidden">
          <div className="flex items-center justify-center text-xs font-black text-white" style={{ width: '60%', background: '#1C3FA8' }}>
            60% DOMINANT
          </div>
          <div className="flex items-center justify-center text-xs font-black text-white" style={{ width: '30%', background: '#A855F7' }}>
            30% SECONDARY
          </div>
          <div className="flex items-center justify-center text-xs font-black text-[#0D0D1A]" style={{ width: '10%', background: '#F5C800' }}>
            10%
          </div>
        </div>
        <div className="flex mt-2 text-xs text-gray-500">
          <span style={{ width: '60%' }}>Dominant — background, main surfaces</span>
          <span style={{ width: '30%' }}>Secondary — supporting elements</span>
          <span style={{ width: '10%' }}>Accent</span>
        </div>
      </motion.div>

      {/* Color Psychology */}
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-black uppercase mb-8 tracking-tight">Color Psychology</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {colorPsychology.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.06 }}
              whileHover={{ y: -4 }}
              className="border border-white/10 overflow-hidden"
            >
              <div className="h-16" style={{ background: item.color }} />
              <div className="p-3 bg-[#1a1a30]">
                <p className="font-black text-sm text-white mb-1">{item.name}</p>
                <p className="text-xs text-gray-400 leading-snug">{item.emotions}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
