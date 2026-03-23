'use client';

export function CyberpunkCard() {
  return (
    <div
      className="p-6 h-full flex flex-col relative overflow-hidden"
      style={{ background: '#000', border: '1px solid #00FFFF' }}
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-8 h-8" style={{ borderTop: '2px solid #FF0080', borderRight: '2px solid #FF0080' }} />
      <div className="absolute bottom-0 left-0 w-8 h-8" style={{ borderBottom: '2px solid #00FFFF', borderLeft: '2px solid #00FFFF' }} />

      <div className="mb-3">
        <span
          className="text-xs font-bold px-2 py-1 uppercase tracking-widest"
          style={{ color: '#00FFFF', border: '1px solid #00FFFF', fontFamily: 'monospace' }}
        >
          2077
        </span>
      </div>

      <h3
        className="text-xl font-black mb-1 uppercase"
        style={{
          color: '#FF0080',
          fontFamily: 'monospace',
          textShadow: '0 0 10px #FF0080, 2px 0 0 #00FFFF',
          letterSpacing: '0.1em',
        }}
      >
        CYBERPUNK
      </h3>
      <p
        className="text-xs mb-4"
        style={{ color: '#00FFFF', fontFamily: 'monospace' }}
      >
        &gt; JACK IN. JACK OUT.
      </p>

      <div className="flex flex-wrap gap-1 mb-4">
        {['Neon glow', 'Monospace', 'Glitch'].map((t) => (
          <span
            key={t}
            className="text-xs px-2 py-0.5"
            style={{ color: '#FF0080', border: '1px solid #FF0080', fontFamily: 'monospace' }}
          >
            {t}
          </span>
        ))}
      </div>

      <button
        className="mt-auto w-full py-2 font-bold text-sm uppercase tracking-widest"
        style={{
          background: 'transparent',
          color: '#00FFFF',
          border: '2px solid #00FFFF',
          fontFamily: 'monospace',
          textShadow: '0 0 10px #00FFFF',
          boxShadow: '0 0 10px rgba(0,255,255,0.3), inset 0 0 10px rgba(0,255,255,0.05)',
        }}
      >
        [ ACTIVATE ]
      </button>
    </div>
  );
}
