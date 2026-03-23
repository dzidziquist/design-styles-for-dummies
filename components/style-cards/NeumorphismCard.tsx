'use client';

export function NeumorphismCard() {
  return (
    <div
      className="p-6 h-full flex flex-col"
      style={{ background: '#e0e5ec', boxShadow: '9px 9px 18px #b8bec7, -9px -9px 18px #ffffff' }}
    >
      <div className="mb-3">
        <span
          className="text-xs font-bold px-2 py-1 uppercase tracking-widest text-gray-500"
          style={{ background: '#e0e5ec', boxShadow: '3px 3px 6px #b8bec7, -3px -3px 6px #ffffff', borderRadius: 4 }}
        >
          2020
        </span>
      </div>

      <h3 className="text-xl font-black text-gray-600 mb-1">Neumorphism</h3>
      <p className="text-xs text-gray-400 mb-4">Extruded from the surface</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {['Soft shadows', 'Monochrome', 'Extruded'].map((t) => (
          <span
            key={t}
            className="text-xs text-gray-500 px-3 py-1"
            style={{ background: '#e0e5ec', boxShadow: '2px 2px 4px #b8bec7, -2px -2px 4px #ffffff', borderRadius: 20 }}
          >
            {t}
          </span>
        ))}
      </div>

      <button
        className="mt-auto w-full py-2 text-gray-500 font-bold text-sm"
        style={{
          background: '#e0e5ec',
          boxShadow: '4px 4px 8px #b8bec7, -4px -4px 8px #ffffff',
          borderRadius: 8,
          border: 'none',
        }}
      >
        Soft Button
      </button>
    </div>
  );
}
