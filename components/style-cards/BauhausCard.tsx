'use client';

export function BauhausCard() {
  return (
    <div className="bg-white border-3 border-black p-6 relative overflow-hidden h-full flex flex-col" style={{ border: '3px solid #000' }}>
      {/* Geometric decoration */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-[#E63030]" />
      <div className="absolute top-4 right-4 w-8 h-8 bg-[#1C3FA8] rounded-full" />
      <div className="absolute bottom-0 left-0 w-12 h-12 bg-[#F5C800]" style={{ clipPath: 'polygon(0 100%, 100% 100%, 0 0)' }} />

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="mb-3">
          <span className="text-xs font-bold bg-black text-white px-2 py-1 uppercase tracking-widest">1919</span>
        </div>
        <h3 className="text-2xl font-black uppercase tracking-tight text-black mb-1">BAUHAUS</h3>
        <p className="text-xs text-gray-600 mb-4 font-medium">Form follows function</p>

        <div className="flex flex-wrap gap-1 mb-4">
          {['Geometric', 'Primary colors', 'No ornament'].map((t) => (
            <span key={t} className="text-xs border border-black px-2 py-0.5 font-bold uppercase tracking-wide">{t}</span>
          ))}
        </div>

        {/* Mini Bauhaus button */}
        <button
          className="mt-auto w-full py-2 bg-black text-white font-black uppercase tracking-widest text-sm border-2 border-black hover:bg-[#E63030] transition-colors"
        >
          FORM = FUNCTION
        </button>
      </div>
    </div>
  );
}
