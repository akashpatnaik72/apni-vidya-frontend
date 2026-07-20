import React from 'react';

export const CustomChartTooltip = ({ active, payload, label, unit = '' }) => {
  if (active && payload && payload.length) {
    return (
      <div className="backdrop-blur-xl bg-slate-950/90 border border-slate-800 text-white p-3 rounded-2xl shadow-2xl text-xs space-y-1 z-50">
        <p className="font-extrabold text-slate-300 border-b border-slate-800/80 pb-1 mb-1.5">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center justify-between gap-4 font-semibold">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color || entry.fill }} />
              <span className="text-slate-400 capitalize">{entry.name}:</span>
            </div>
            <span className="font-black text-white">
              {typeof entry.value === 'number' && entry.name.toLowerCase().includes('revenue')
                ? `₹${(entry.value / 100000).toFixed(2)} Lakhs`
                : `${entry.value} ${unit}`}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};
