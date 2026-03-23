'use client';

export function NeubrutalismCard() {
  return (
    <div
      className="bg-[#F5F100] p-6 h-full flex flex-col"
      style={{ border: '3px solid #000', boxShadow: '4px 4px 0 #000' }}
    >
      <div className="mb-3">
        <span
          className="text-xs font-black px-2 py-1 uppercase tracking-widest bg-black text-[#F5F100]"
          style={{ border: '2px solid #000' }}
        >
          2020–present
        </span>
      </div>

      <h3 className="text-2xl font-black uppercase text-black mb-1 leading-tight" style={{ fontFamily: 'Arial Black, sans-serif' }}>
        NEO-BRUTALISM
      </h3>
      <p className="text-xs text-black font-bold mb-4">UGLY IS THE NEW BEAUTIFUL</p>

      <div className="flex flex-wrap gap-1 mb-4">
        {['Hard shadow', 'Bold borders', 'Raw type'].map((t) => (
          <span
            key={t}
            className="text-xs font-black px-2 py-0.5 bg-white text-black uppercase"
            style={{ border: '2px solid #000' }}
          >
            {t}
          </span>
        ))}
      </div>

      <button
        className="mt-auto w-full py-2 bg-white text-black font-black uppercase tracking-wider text-sm hover:bg-[#F5F100] transition-colors"
        style={{ border: '3px solid #000', boxShadow: '3px 3px 0 #000' }}
      >
        CLICK ME!!
      </button>
    </div>
  );
}
