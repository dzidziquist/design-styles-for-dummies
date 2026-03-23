'use client';

export function SkeuomorphismCard() {
  return (
    <div
      className="p-6 h-full flex flex-col"
      style={{
        background: 'linear-gradient(180deg, #f5f5f5 0%, #ddd 100%)',
        border: '1px solid #aaa',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.8)',
      }}
    >
      <div className="mb-3">
        <span
          className="text-xs font-bold px-2 py-1 uppercase tracking-widest"
          style={{
            background: 'linear-gradient(180deg, #888 0%, #555 100%)',
            color: '#fff',
            border: '1px solid #333',
            borderRadius: 3,
          }}
        >
          2000s
        </span>
      </div>

      {/* Leather-stitched header feel */}
      <h3 className="text-xl font-black text-gray-800 mb-1" style={{ textShadow: '0 1px 0 rgba(255,255,255,0.8)' }}>
        Skeuomorphism
      </h3>
      <p className="text-xs text-gray-600 mb-4">If it looks real, it feels trustworthy</p>

      <div className="flex flex-wrap gap-1 mb-4">
        {['Realistic', 'Gradients', 'Textures'].map((t) => (
          <span
            key={t}
            className="text-xs px-2 py-0.5 text-gray-700"
            style={{
              background: 'linear-gradient(180deg, #f0f0f0 0%, #d8d8d8 100%)',
              border: '1px solid #bbb',
              borderRadius: 3,
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <button
        className="mt-auto w-full py-2 font-bold text-sm"
        style={{
          background: 'linear-gradient(180deg, #e8e8e8 0%, #c0c0c0 100%)',
          border: '1px solid #888',
          borderRadius: 4,
          boxShadow: '0 2px 4px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.8)',
          color: '#333',
          textShadow: '0 1px 0 rgba(255,255,255,0.8)',
        }}
      >
        Click Me
      </button>
    </div>
  );
}
