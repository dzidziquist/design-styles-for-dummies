'use client';

export function AuroraCard() {
  return (
    <div className="aurora-bg p-6 h-full flex flex-col relative overflow-hidden">
      {/* Frosted overlay for readability */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.15)' }}
      />

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="mb-3">
          <span
            className="text-xs font-bold px-2 py-1 uppercase tracking-widest text-white rounded"
            style={{ background: 'rgba(255,255,255,0.25)', backdropFilter: 'blur(4px)' }}
          >
            2023
          </span>
        </div>

        <h3 className="text-xl font-black text-white mb-1" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.3)' }}>
          Aurora
        </h3>
        <p className="text-xs text-white/80 mb-4">Living color in motion</p>

        <div className="flex flex-wrap gap-1 mb-4">
          {['Animated', 'Gradient', 'Organic'].map((t) => (
            <span
              key={t}
              className="text-xs text-white px-2 py-0.5 rounded font-medium"
              style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)' }}
            >
              {t}
            </span>
          ))}
        </div>

        <button
          className="mt-auto w-full py-2 text-white font-black text-sm rounded-lg tracking-wide"
          style={{
            background: 'rgba(255,255,255,0.25)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.4)',
          }}
        >
          Watch it Move
        </button>
      </div>
    </div>
  );
}
