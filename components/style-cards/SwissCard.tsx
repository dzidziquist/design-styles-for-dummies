'use client';

export function SwissCard() {
  return (
    <div className="bg-white p-6 h-full flex flex-col" style={{ border: '1px solid #e0e0e0' }}>
      <div className="mb-3">
        <span className="text-xs font-bold bg-[#E63030] text-white px-2 py-1 uppercase tracking-widest">1950s</span>
      </div>

      {/* Strict Swiss grid line */}
      <div className="h-[3px] bg-[#E63030] mb-4 w-full" />

      <h3
        className="text-2xl font-black uppercase text-black mb-1 leading-none"
        style={{ fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif', letterSpacing: '-0.02em' }}
      >
        SWISS / INTERNATIONAL
      </h3>
      <p className="text-xs text-gray-500 mb-4 font-medium uppercase tracking-widest">Clarity above all</p>

      <div className="flex flex-wrap gap-1 mb-4">
        {['Grid-based', 'Helvetica', 'Red + Black'].map((t) => (
          <span key={t} className="text-xs border border-gray-300 px-2 py-0.5 text-gray-700 uppercase tracking-wide text-[10px]">{t}</span>
        ))}
      </div>

      {/* Mini Swiss button */}
      <button
        className="mt-auto w-full py-2 bg-[#E63030] text-white font-bold uppercase tracking-widest text-xs hover:bg-black transition-colors"
        style={{ fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif' }}
      >
        ORDNUNG
      </button>
    </div>
  );
}
