'use client';

export function ClaymorphismCard() {
  return (
    <div
      className="p-6 h-full flex flex-col"
      style={{
        background: '#FF6B6B',
        borderRadius: 24,
        boxShadow: 'inset 0 -4px 0 rgba(0,0,0,0.15), inset 0 4px 8px rgba(255,255,255,0.4), 0 12px 24px rgba(255,107,107,0.4), 0 4px 8px rgba(0,0,0,0.1)',
      }}
    >
      <div className="mb-3">
        <span
          className="text-xs font-bold px-3 py-1 text-white uppercase tracking-widest"
          style={{
            background: 'rgba(255,255,255,0.3)',
            borderRadius: 20,
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
          }}
        >
          2022
        </span>
      </div>

      <h3 className="text-xl font-black text-white mb-1" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        Claymorphism
      </h3>
      <p className="text-xs text-red-100 mb-4">Chunky, playful, inflated</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {['Clay shadows', 'Rounded', 'Bright'].map((t) => (
          <span
            key={t}
            className="text-xs text-white px-3 py-1 font-medium"
            style={{
              background: 'rgba(255,255,255,0.25)',
              borderRadius: 20,
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4)',
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <button
        className="mt-auto w-full py-2 text-[#FF6B6B] font-black text-sm"
        style={{
          background: '#fff',
          borderRadius: 16,
          boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.1), inset 0 3px 6px rgba(255,255,255,0.8), 0 6px 12px rgba(0,0,0,0.1)',
        }}
      >
        Clay Button
      </button>
    </div>
  );
}
