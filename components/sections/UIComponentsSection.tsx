'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type Tab = 'Buttons' | 'Inputs' | 'Cards' | 'Navigation' | 'Feedback';
const TABS: Tab[] = ['Buttons', 'Inputs', 'Cards', 'Navigation', 'Feedback'];

function ButtonsTab() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="space-y-6">
      <h3 className="font-black text-lg uppercase tracking-wide text-[#1a1a2e]">Button Variants</h3>
      <div className="flex flex-wrap gap-3">
        <button className="px-5 py-2 bg-[#4F46E5] text-white font-semibold rounded-md hover:bg-[#4338CA] transition-colors">
          Primary
        </button>
        <button className="px-5 py-2 bg-white text-[#4F46E5] font-semibold rounded-md border-2 border-[#4F46E5] hover:bg-[#EEF2FF] transition-colors">
          Secondary
        </button>
        <button className="px-5 py-2 bg-transparent text-[#4F46E5] font-semibold rounded-md hover:bg-[#EEF2FF] transition-colors">
          Ghost
        </button>
        <button className="px-5 py-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 transition-colors">
          Destructive
        </button>
        <button className="p-2 bg-[#4F46E5] text-white rounded-md hover:bg-[#4338CA] transition-colors">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
        <button
          onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}
          disabled={loading}
          className="px-5 py-2 bg-[#4F46E5] text-white font-semibold rounded-md flex items-center gap-2 disabled:opacity-70"
        >
          {loading ? (
            <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Loading...</>
          ) : 'Click to Load'}
        </button>
        <button disabled className="px-5 py-2 bg-gray-200 text-gray-400 font-semibold rounded-md cursor-not-allowed">
          Disabled
        </button>
      </div>
    </div>
  );
}

function InputsTab() {
  const [showPass, setShowPass] = useState(false);
  const [toggled, setToggled] = useState(false);
  const [checked, setChecked] = useState(false);
  return (
    <div className="space-y-5 max-w-md">
      <div>
        <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Text Input</label>
        <input type="text" placeholder="Enter text..." className="w-full border-2 border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#4F46E5] transition-colors" />
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Email</label>
        <input type="email" placeholder="you@example.com" className="w-full border-2 border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#4F46E5] transition-colors" />
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Password</label>
        <div className="relative">
          <input type={showPass ? 'text' : 'password'} placeholder="••••••••" className="w-full border-2 border-gray-300 rounded-md px-3 py-2 pr-10 text-sm focus:outline-none focus:border-[#4F46E5] transition-colors" />
          <button onClick={() => setShowPass(!showPass)} className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-[#4F46E5] font-bold">
            {showPass ? 'HIDE' : 'SHOW'}
          </button>
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Textarea</label>
        <textarea rows={3} placeholder="Write something..." className="w-full border-2 border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#4F46E5] transition-colors resize-none" />
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Select</label>
        <select className="w-full border-2 border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-[#4F46E5] bg-white">
          <option>Option A</option>
          <option>Option B</option>
          <option>Option C</option>
        </select>
      </div>
      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} className="w-4 h-4 accent-[#4F46E5]" />
          <span className="text-sm font-medium">Checkbox</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="radio" className="w-4 h-4 accent-[#4F46E5]" />
          <span className="text-sm font-medium">Radio A</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="radio" className="w-4 h-4 accent-[#4F46E5]" />
          <span className="text-sm font-medium">Radio B</span>
        </label>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setToggled(!toggled)}
          className="relative w-12 h-6 rounded-full transition-colors duration-200"
          style={{ background: toggled ? '#4F46E5' : '#D1D5DB' }}
        >
          <span
            className="absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200"
            style={{ left: toggled ? 'calc(100% - 20px)' : 4 }}
          />
        </button>
        <span className="text-sm font-medium">{toggled ? 'On' : 'Off'}</span>
      </div>
    </div>
  );
}

function CardsTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
        <h4 className="font-bold text-gray-900 mb-2">Basic Card</h4>
        <p className="text-sm text-gray-600">A simple card with padding, a subtle border, and a drop shadow. The workhorse of UI design.</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="h-28 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED]" />
        <div className="p-4">
          <h4 className="font-bold text-gray-900 mb-1">Card with Image</h4>
          <p className="text-xs text-gray-500">Header image card — common in blog posts, product listings.</p>
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Revenue</p>
        <p className="text-4xl font-black text-[#1a1a2e]">$48,295</p>
        <p className="text-xs text-green-600 font-semibold mt-1">↑ 12.5% vs last month</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white font-black text-lg">
          AZ
        </div>
        <div>
          <p className="font-bold text-gray-900">Alex Zhang</p>
          <p className="text-xs text-gray-500">Lead Product Designer</p>
          <p className="text-xs text-[#4F46E5] mt-0.5">alex@company.com</p>
        </div>
      </div>
    </div>
  );
}

function NavigationTab() {
  const [activePg, setActivePg] = useState(3);
  const [activeTab, setActiveTabLocal] = useState('Overview');
  const navTabs = ['Overview', 'Analytics', 'Settings', 'Billing'];
  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase mb-2">Breadcrumb</p>
        <nav className="flex items-center gap-1 text-sm">
          <a href="#" className="text-[#4F46E5] hover:underline">Home</a>
          <span className="text-gray-400">/</span>
          <a href="#" className="text-[#4F46E5] hover:underline">Products</a>
          <span className="text-gray-400">/</span>
          <span className="text-gray-700 font-semibold">Detail</span>
        </nav>
      </div>

      {/* Tabs */}
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase mb-2">Tabs</p>
        <div className="flex gap-0 border-b-2 border-gray-200">
          {navTabs.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTabLocal(t)}
              className="px-4 py-2 text-sm font-semibold -mb-0.5 border-b-2 transition-colors"
              style={{
                borderBottomColor: t === activeTab ? '#4F46E5' : 'transparent',
                color: t === activeTab ? '#4F46E5' : '#6B7280',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase mb-2">Pagination</p>
        <div className="flex items-center gap-1">
          <button onClick={() => setActivePg(Math.max(1, activePg - 1))} className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50">←</button>
          {[1, 2, 3, 4, 5].map((pg) => (
            <button
              key={pg}
              onClick={() => setActivePg(pg)}
              className="px-3 py-1.5 text-sm border rounded transition-colors"
              style={{
                background: pg === activePg ? '#4F46E5' : 'white',
                color: pg === activePg ? 'white' : '#374151',
                borderColor: pg === activePg ? '#4F46E5' : '#D1D5DB',
              }}
            >
              {pg}
            </button>
          ))}
          <button onClick={() => setActivePg(Math.min(5, activePg + 1))} className="px-3 py-1.5 text-sm border border-gray-300 rounded hover:bg-gray-50">→</button>
        </div>
      </div>
    </div>
  );
}

function FeedbackTab() {
  const [progress, setProgress] = useState(65);
  return (
    <div className="space-y-6">
      {/* Alerts */}
      {[
        { type: 'success', color: '#166534', bg: '#F0FDF4', border: '#86EFAC', icon: '✓', msg: 'Changes saved successfully.' },
        { type: 'warning', color: '#92400E', bg: '#FFFBEB', border: '#FCD34D', icon: '⚠', msg: 'Storage is almost full (90%).' },
        { type: 'error', color: '#991B1B', bg: '#FEF2F2', border: '#FCA5A5', icon: '✕', msg: 'Failed to save. Please try again.' },
        { type: 'info', color: '#1E40AF', bg: '#EFF6FF', border: '#93C5FD', icon: 'ℹ', msg: 'Your plan renews on April 1, 2025.' },
      ].map((a) => (
        <div key={a.type} className="flex items-center gap-3 px-4 py-3 rounded-md border" style={{ background: a.bg, borderColor: a.border }}>
          <span className="font-black" style={{ color: a.color }}>{a.icon}</span>
          <p className="text-sm" style={{ color: a.color }}>{a.msg}</p>
        </div>
      ))}

      {/* Badges */}
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase mb-2">Badges</p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'New', bg: '#EEF2FF', text: '#4F46E5' },
            { label: 'Pro', bg: '#FEF3C7', text: '#92400E' },
            { label: 'Beta', bg: '#FCE7F3', text: '#9D174D' },
            { label: 'Free', bg: '#ECFDF5', text: '#065F46' },
          ].map((b) => (
            <span key={b.label} className="px-2.5 py-0.5 rounded-full text-xs font-bold" style={{ background: b.bg, color: b.text }}>
              {b.label}
            </span>
          ))}
        </div>
      </div>

      {/* Spinner */}
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 border-2 border-gray-200 border-t-[#4F46E5] rounded-full animate-spin" />
        <span className="text-sm text-gray-600">Loading...</span>
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Upload progress</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#4F46E5] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </div>
        <input type="range" min={0} max={100} value={progress} onChange={(e) => setProgress(Number(e.target.value))} className="mt-2 w-full accent-[#4F46E5]" />
      </div>

      {/* Skeleton */}
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase mb-2">Skeleton Loader</p>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-full" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3" />
        </div>
      </div>
    </div>
  );
}

export function UIComponentsSection() {
  const [activeTab, setActiveTab] = useState<Tab>('Buttons');

  return (
    <div className="min-h-screen bg-[#F8F8FF] text-[#1a1a2e] py-16 px-6 md:px-12">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#4F46E5] mb-4">Section 08</p>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-none mb-6 text-[#1a1a2e]">
          THE ATOMS OF<br />
          <span className="text-[#4F46E5]">EVERY INTERFACE</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mx-auto">
          Buttons, inputs, cards, navigation, feedback — these are the building blocks. Know them cold.
        </p>
      </motion.div>

      {/* Tab component gallery */}
      <div className="max-w-4xl mx-auto">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-gray-100 p-1 rounded-lg">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-2 px-3 text-sm font-semibold rounded-md transition-all duration-200"
              style={{
                background: activeTab === tab ? '#4F46E5' : 'transparent',
                color: activeTab === tab ? '#fff' : '#6B7280',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="bg-white border border-gray-200 rounded-xl p-8 min-h-[400px]"
        >
          {activeTab === 'Buttons' && <ButtonsTab />}
          {activeTab === 'Inputs' && <InputsTab />}
          {activeTab === 'Cards' && <CardsTab />}
          {activeTab === 'Navigation' && <NavigationTab />}
          {activeTab === 'Feedback' && <FeedbackTab />}
        </motion.div>
      </div>
    </div>
  );
}
