'use client';
import { FoodListing } from '@/types';
import { getDistanceLabel } from '@/lib/utils';

interface MapPreviewProps {
  listings: FoodListing[];
}

const PIN_COLORS = ['#1D9E75', '#EF9F27', '#D85A30', '#378ADD', '#9F77DD'];

export function MapPreview({ listings }: MapPreviewProps) {
  return (
    <div className="relative rounded-[12px] overflow-hidden bg-[#E1F5EE] border border-[#9FE1CB] h-44 flex flex-col items-center justify-center gap-2 cursor-pointer group">
      {/* Grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#1D9E75" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Ripple from center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border border-[#1D9E75]/30"
            style={{
              width: `${i * 60}px`,
              height: `${i * 60}px`,
              animation: `ping ${1.5 + i * 0.4}s cubic-bezier(0, 0, 0.2, 1) infinite`,
              animationDelay: `${i * 0.3}s`,
              opacity: 0.4 / i,
            }}
          />
        ))}
      </div>

      {/* Center pin (user location) */}
      <div className="relative z-10 flex flex-col items-center gap-1.5">
        <div className="w-8 h-8 bg-[#1D9E75] rounded-full rounded-br-none rotate-[-45deg] flex items-center justify-center shadow-md">
          <div className="w-3 h-3 bg-white rounded-full rotate-[45deg]" />
        </div>
        <span className="text-[13px] font-semibold text-[#085041]">Auto-detecting location</span>
        <span className="text-[11px] text-[#1D9E75]">GPS enabled · {listings.filter(l => l.status === 'active').length} listings nearby</span>
      </div>

      {/* Nearby pins */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 z-10">
        {listings.slice(0, 3).map((listing, i) => (
          <div key={listing.id} className="flex flex-col items-center gap-1">
            <div
              className="w-2.5 h-2.5 rounded-full border-2 border-white shadow-sm"
              style={{ background: PIN_COLORS[i] }}
            />
            <span
              className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
              style={{ background: 'rgba(255,255,255,0.85)', color: '#085041' }}
            >
              {getDistanceLabel(i)}
            </span>
          </div>
        ))}
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-[#1D9E75]/0 group-hover:bg-[#1D9E75]/5 transition-all duration-200 rounded-[12px] flex items-center justify-center">
        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[12px] font-medium text-[#085041] bg-white/90 px-3 py-1.5 rounded-full shadow">
          Open full map →
        </span>
      </div>
    </div>
  );
}
