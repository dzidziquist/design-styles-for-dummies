'use client';

export function GlassmorphismCard() {
  return (
    <div
      className="p-6 h-full flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a0533 0%, #2d1b69 50%, #0f3460 100%)',
      }}
    >
      {/* Background blobs */}
      <div className="absolute w-24 h-24 rounded-full top-2 right-2 opacity-60"
        style={{ background: 'radial-gradient(circle, #a855f7, #7c3aed)' }} />
      <div className="absolute w-16 h-16 rounded-full bottom-8 left-4 opacity-40"
        style={{ background: 'radial-gradient(circle, #ec4899, #9333ea)' }} />

      {/* Frosted glass panel */}
      <div
        className="relative z-10 flex-1 flex flex-col p-4 rounded-xl"
        style={{
          background: 'rgba(255,255,255,0.12)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.2)',
        }}
      >
        <div className="mb-3">
          <span
            className="text-xs font-bold px-2 py-1 uppercase tracking-widest text-white rounded"
            style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)' }}
          >
            2021
          </span>
        </div>

        <h3 className="text-xl font-black text-white mb-1">Glassmorphism</h3>
        <p className="text-xs text-purple-200 mb-4">Frosted glass for the digital age</p>

        <div className="flex flex-wrap gap-1 mb-4">
          {['Blur', 'Translucent', 'Layered'].map((t) => (
            <span
              key={t}
              className="text-xs text-white px-2 py-0.5 rounded"
              style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}
            >
              {t}
            </span>
          ))}
        </div>

        <button
          className="mt-auto w-full py-2 text-white font-bold text-sm rounded-lg"
          style={{
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.3)',
          }}
        >
          Frosted Button
        </button>
      </div>
    </div>
  );
}
