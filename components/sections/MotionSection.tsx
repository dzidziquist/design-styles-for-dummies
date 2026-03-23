'use client';

import { useState } from 'react';
import {
  motion,
  useAnimationControls,
  AnimatePresence,
} from 'framer-motion';

const timingRules = [
  { range: '< 100ms', label: 'Feels Instant', color: '#00C896', desc: 'Hover states, button press feedback. No animation needed.' },
  { range: '100–400ms', label: 'Feels Responsive', color: '#FF6B35', desc: 'Modals, transitions, reveals. Sweet spot for most UI animation.' },
  { range: '> 400ms', label: 'Needs Feedback', color: '#FF4D8D', desc: 'Network requests, processing. Show a spinner or skeleton.' },
];

const easingGuide = [
  { name: 'linear', points: 'M 0 80 L 80 0', desc: 'Mechanical — good for opacity fades' },
  { name: 'ease-in', points: 'M 0 80 C 20 80, 60 0, 80 0', desc: 'Starts slow, ends fast — exiting elements' },
  { name: 'ease-out', points: 'M 0 80 C 20 80, 40 0, 80 0', desc: 'Starts fast, ends slow — entering elements' },
  { name: 'ease-in-out', points: 'M 0 80 C 20 80, 60 0, 80 0', desc: 'Smooth both ends — most natural feeling' },
  { name: 'spring', points: 'M 0 80 C 10 80, 30 -20, 55 5, 80 0', desc: 'Overshoots then settles — feels alive' },
  { name: 'bouncy', points: 'M 0 80 C 5 80, 25 -30, 50 8, 70 -4, 80 0', desc: 'Multiple overshoots — playful' },
];

function FadeDemo() {
  return (
    <motion.div
      className="w-20 h-20 bg-[#FF4D8D] rounded-lg flex items-center justify-center text-white font-black text-xs"
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 2, repeat: Infinity, times: [0, 0.3, 0.7, 1] }}
    >
      FADE
    </motion.div>
  );
}

function SpringDemo() {
  return (
    <motion.div
      className="w-12 h-12 bg-[#A855F7] rounded-full"
      animate={{ y: [0, -60, 0] }}
      transition={{ duration: 1.2, repeat: Infinity, ease: [0.34, 1.56, 0.64, 1] }}
    />
  );
}

function StaggerDemo() {
  return (
    <div className="flex gap-2">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className="w-8 h-8 bg-[#00C896] rounded-full"
          animate={{ scale: [0, 1, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15, times: [0, 0.3, 0.7, 1] }}
        />
      ))}
    </div>
  );
}

function ScaleDemo() {
  return (
    <motion.div
      className="w-20 h-20 bg-[#FF6B35] rounded-xl flex items-center justify-center text-white font-black text-xs"
      animate={{ scale: [1, 1.15, 1] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      BREATHE
    </motion.div>
  );
}

function LayoutDemo() {
  const [left, setLeft] = useState(false);
  return (
    <div className="relative w-40 h-20 flex items-center" onClick={() => setLeft(!left)}>
      <motion.div
        layout
        className="w-16 h-16 bg-[#4F46E5] rounded-lg cursor-pointer flex items-center justify-center text-white text-xs font-bold"
        style={{ marginLeft: left ? 0 : 'auto' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        CLICK
      </motion.div>
    </div>
  );
}

function GestureDemo() {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -60, right: 60, top: -30, bottom: 30 }}
      dragElastic={0.2}
      whileDrag={{ scale: 1.1 }}
      className="w-20 h-20 bg-gradient-to-br from-[#FF4D8D] to-[#A855F7] rounded-xl cursor-grab active:cursor-grabbing flex items-center justify-center text-white font-black text-xs select-none"
    >
      DRAG ME
    </motion.div>
  );
}

const demos = [
  { name: 'Fade In', desc: 'Opacity: 0 → 1 on a loop', component: FadeDemo },
  { name: 'Spring', desc: 'Bouncy spring physics — overshoots then settles', component: SpringDemo },
  { name: 'Stagger', desc: '5 dots appear one after another with delay', component: StaggerDemo },
  { name: 'Scale', desc: 'Element breathes — pulses between 1× and 1.15×', component: ScaleDemo },
  { name: 'Layout', desc: 'Click to smoothly reposition with layout animation', component: LayoutDemo },
  { name: 'Gesture', desc: 'Drag within bounds — snaps back on release', component: GestureDemo },
];

export function MotionSection() {
  return (
    <div className="min-h-screen bg-[#0D0D20] text-white py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-20 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#FF4D8D] mb-4">Section 10</p>
        <h1 className="text-3xl sm:text-4xl md:text-7xl font-black tracking-tight leading-none mb-6">
          MOTION IS THE<br />DIFFERENCE BETWEEN<br />
          <span className="text-[#FF4D8D]">DEAD AND ALIVE</span>
        </h1>
        <p className="text-lg text-white/60 max-w-xl mx-auto">
          Animation isn&apos;t decoration. It&apos;s a communication layer. Here are 6 live demos.
        </p>
      </motion.div>

      {/* Live animation demos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto mb-20">
        {demos.map((demo, i) => {
          const Demo = demo.component;
          return (
            <motion.div
              key={demo.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#1a1a30] border border-white/10 p-6 flex flex-col items-center"
            >
              <div className="flex-1 flex items-center justify-center min-h-[100px] w-full mb-4">
                <Demo />
              </div>
              <h3 className="font-black text-sm uppercase text-[#FF4D8D] mb-1">{demo.name}</h3>
              <p className="text-xs text-white/50 text-center">{demo.desc}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Easing guide */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-3xl font-black uppercase mb-8 tracking-tight">Easing Curves</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {easingGuide.map((ease, i) => (
            <motion.div
              key={ease.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="bg-[#1a1a30] border border-white/10 p-4"
            >
              <svg viewBox="0 0 80 80" width={60} height={60} className="mb-2">
                <line x1="0" y1="80" x2="80" y2="80" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <line x1="0" y1="0" x2="0" y2="80" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <path d={ease.points} fill="none" stroke="#FF4D8D" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <p className="text-xs font-black text-white uppercase">{ease.name}</p>
              <p className="text-xs text-white/40 mt-0.5">{ease.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Timing principles */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-black uppercase mb-8 tracking-tight">Timing Principles</h2>
        <div className="space-y-4">
          {timingRules.map((rule, i) => (
            <motion.div
              key={rule.range}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="flex items-center gap-6 bg-[#1a1a30] border border-white/10 p-5"
            >
              <span
                className="text-2xl font-black tabular-nums"
                style={{ color: rule.color }}
              >
                {rule.range}
              </span>
              <div>
                <p className="font-black text-white">{rule.label}</p>
                <p className="text-xs text-white/50">{rule.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
