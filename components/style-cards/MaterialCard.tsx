'use client';

export function MaterialCard() {
  return (
    <div
      className="bg-white p-0 h-full flex flex-col overflow-hidden"
      style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.1), 0 8px 16px rgba(0,0,0,0.1)' }}
    >
      {/* Colored top accent bar */}
      <div className="h-2 bg-[#6200EA] w-full" />

      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-3">
          <span className="text-xs font-bold bg-[#6200EA] text-white px-2 py-1 uppercase tracking-widest rounded-sm">2014</span>
        </div>

        <h3 className="text-xl font-black text-gray-900 mb-1">Material Design</h3>
        <p className="text-xs text-gray-500 mb-4">Design inspired by the physical world</p>

        <div className="flex flex-wrap gap-1 mb-4">
          {['Elevation', 'Ripple', 'Bold color'].map((t) => (
            <span key={t} className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded font-medium">{t}</span>
          ))}
        </div>

        <button
          className="mt-auto w-full py-2 bg-[#6200EA] text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-[#7C4DFF] transition-colors"
          style={{ boxShadow: '0 2px 8px rgba(98,0,234,0.4)' }}
        >
          Contained Button
        </button>
      </div>
    </div>
  );
}
