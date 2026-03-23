'use client';

export function VaporwaveCard() {
  return (
    <div
      className="p-6 h-full flex flex-col relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1a0030 0%, #2d0050 40%, #1a0040 100%)' }}
    >
      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(#FF71CE 1px, transparent 1px), linear-gradient(90deg, #FF71CE 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="mb-3">
          <span
            className="text-xs font-bold px-2 py-1 uppercase tracking-widest"
            style={{ color: '#01CDFE', border: '1px solid #01CDFE' }}
          >
            1980s revival
          </span>
        </div>

        <h3
          className="text-xl font-black mb-1"
          style={{
            color: '#FF71CE',
            textShadow: '0 0 10px #FF71CE, 0 0 20px #FF71CE',
            fontFamily: 'Georgia, serif',
          }}
        >
          V A P O R W A V E
        </h3>
        <p className="text-xs mb-4" style={{ color: '#01CDFE' }}>
          ａ ｅ ｓ ｔ ｈ ｅ ｔ ｉ ｃ
        </p>

        <div className="flex flex-wrap gap-1 mb-4">
          {['Retro', 'Neon', 'Nostalgic'].map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 font-medium"
              style={{ color: '#B967FF', border: '1px solid #B967FF' }}
            >
              {t}
            </span>
          ))}
        </div>

        <button
          className="mt-auto w-full py-2 font-bold text-sm uppercase tracking-widest"
          style={{
            background: 'linear-gradient(90deg, #FF71CE, #01CDFE)',
            color: '#1a0030',
          }}
        >
          AESTHETIC
        </button>
      </div>
    </div>
  );
}
