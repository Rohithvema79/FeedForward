'use client';

interface Stat {
  num: string;
  label: string;
}

export function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <div
      className="grid border-b border-[#e8e8e4]"
      style={{ gridTemplateColumns: `repeat(${stats.length}, 1fr)` }}
    >
      {stats.map((s, i) => (
        <div
          key={i}
          className={`py-4 text-center bg-white ${
            i < stats.length - 1 ? 'border-r border-[#e8e8e4]' : ''
          }`}
        >
          <div className="font-display font-extrabold text-[22px] text-[#1D9E75]">{s.num}</div>
          <div className="text-[12px] text-[#888780] mt-0.5">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
