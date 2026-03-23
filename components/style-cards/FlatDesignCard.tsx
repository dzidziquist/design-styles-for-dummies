'use client';

export function FlatDesignCard() {
  return (
    <div className="bg-[#3B82F6] p-6 h-full flex flex-col">
      <div className="mb-3">
        <span className="text-xs font-bold bg-white text-[#3B82F6] px-2 py-1 uppercase tracking-widest">2013</span>
      </div>

      {/* Bold flat icon */}
      <div className="w-12 h-12 bg-white mb-3 flex items-center justify-center">
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
          <rect x="3" y="3" width="8" height="8" fill="#3B82F6" />
          <rect x="13" y="3" width="8" height="8" fill="#3B82F6" />
          <rect x="3" y="13" width="8" height="8" fill="#3B82F6" />
          <rect x="13" y="13" width="8" height="8" fill="#3B82F6" />
        </svg>
      </div>

      <h3 className="text-2xl font-black text-white mb-1 uppercase">Flat Design</h3>
      <p className="text-xs text-blue-100 mb-4">Simplicity is the ultimate sophistication</p>

      <div className="flex flex-wrap gap-1 mb-4">
        {['No shadows', 'Bold icons', 'Pure color'].map((t) => (
          <span key={t} className="text-xs bg-white/20 text-white px-2 py-0.5 font-medium">{t}</span>
        ))}
      </div>

      <button className="mt-auto w-full py-2 bg-white text-[#3B82F6] font-black uppercase tracking-widest text-sm hover:bg-blue-50 transition-colors">
        FLAT BUTTON
      </button>
    </div>
  );
}
