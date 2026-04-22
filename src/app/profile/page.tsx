'use client';
import { Star, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { useAppStore } from '@/store/appStore';

const RATING_BREAKDOWN = [
  { stars: 5, count: 10 },
  { stars: 4, count: 2 },
  { stars: 3, count: 1 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
];

const BADGE_COLORS: Record<string, string> = {
  'Verified Donor': 'bg-[#E1F5EE] text-[#085041]',
  'Top Volunteer': 'bg-[#E1F5EE] text-[#085041]',
  '50+ Deliveries': 'bg-[#FAEEDA] text-[#854F0B]',
  'Reliable': 'bg-[#E1F5EE] text-[#085041]',
  '10+ Listings': 'bg-[#FAEEDA] text-[#854F0B]',
};

export default function ProfilePage() {
  const { user } = useAppStore();
  const totalRatings = RATING_BREAKDOWN.reduce((a, b) => a + b.count, 0);

  const impactStats = [
    { n: String(user.totalListings ?? 13), l: 'Listings posted' },
    { n: '340', l: 'Meals rescued' },
    { n: String(user.successfulListings ?? 11), l: 'Successful pickups' },
    { n: '2', l: 'Expired listings' },
  ];

  const volunteerStats = [
    { n: String(user.totalPickups), l: 'Pickups done' },
    { n: (user.totalMealsDelivered ?? 1240).toLocaleString(), l: 'Meals delivered' },
    { n: '8', l: 'This month' },
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">

        {/* Header */}
        <h1 className="font-display font-extrabold text-[26px] text-[#1a1a18]" style={{ letterSpacing: '-0.8px' }}>
          Your profile
        </h1>

        {/* Identity card */}
        <div className="bg-white rounded-[12px] border border-[#e8e8e4] p-4 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#E1F5EE] text-[#085041] font-display font-extrabold text-[18px] flex items-center justify-center flex-shrink-0">
            {user.name.split(' ').map((n) => n[0]).join('')}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[16px] text-[#1a1a18]">{user.name}</span>
              {user.isVerified && (
                <ShieldCheck size={14} className="text-[#1D9E75]" />
              )}
            </div>
            <div className="text-[12px] text-[#888780] mt-0.5">
              Food donor & volunteer · {user.location?.area} · Since {user.joinedAt.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {user.badges.map((b) => (
                <span
                  key={b}
                  className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${BADGE_COLORS[b] ?? 'bg-[#F1EFE8] text-[#5F5E5A]'}`}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Rating card */}
        <div className="bg-white rounded-[12px] border border-[#e8e8e4] p-5">
          <h2 className="font-display font-bold text-[15px] mb-4 text-[#1a1a18]">Donor trust rating</h2>
          <div className="flex items-start gap-6">
            {/* Big number */}
            <div className="flex-shrink-0 text-center">
              <div className="font-display font-extrabold text-[48px] text-[#1D9E75] leading-none">
                {user.rating.toFixed(1)}
              </div>
              <div className="text-[12px] text-[#888780] mt-1">out of 5</div>
              <div className="flex justify-center gap-0.5 mt-2">
                {[1,2,3,4,5].map((s) => (
                  <Star
                    key={s}
                    size={14}
                    fill={s <= Math.floor(user.rating) ? '#EF9F27' : 'none'}
                    className={s <= Math.floor(user.rating) ? 'text-[#EF9F27]' : 'text-[#e8e8e4]'}
                  />
                ))}
              </div>
              <div className="text-[11px] text-[#aaa89e] mt-1">
                {totalRatings} ratings
              </div>
            </div>

            {/* Bars */}
            <div className="flex-1 space-y-2">
              {RATING_BREAKDOWN.map(({ stars, count }) => {
                const pct = totalRatings > 0 ? Math.round((count / totalRatings) * 100) : 0;
                return (
                  <div key={stars} className="flex items-center gap-2">
                    <span className="text-[12px] text-[#888780] w-5 text-right">{stars}★</span>
                    <div className="flex-1 h-1.5 bg-[#f0efe9] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1D9E75] transition-all duration-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-[12px] text-[#aaa89e] w-4 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rating explanation */}
          <div className="mt-4 pt-4 border-t border-[#f5f4f0] text-[12px] text-[#aaa89e] leading-relaxed">
            Rating is calculated from: food quality consistency, accurate quantity descriptions, pickup accessibility, and volunteer feedback. Donors below 3.0 may be temporarily suspended.
          </div>
        </div>

        {/* Donor impact */}
        <div className="bg-white rounded-[12px] border border-[#e8e8e4] p-5">
          <h2 className="font-display font-bold text-[15px] mb-3 text-[#1a1a18]">Donor impact</h2>
          <div className="grid grid-cols-2 gap-2">
            {impactStats.map((s) => (
              <div key={s.l} className="bg-[#f8f8f6] rounded-[8px] p-3 text-center">
                <div className="font-display font-bold text-[22px] text-[#1D9E75]">{s.n}</div>
                <div className="text-[11px] text-[#888780] mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Volunteer impact */}
        <div className="bg-white rounded-[12px] border border-[#e8e8e4] p-5">
          <h2 className="font-display font-bold text-[15px] mb-3 text-[#1a1a18]">Volunteer impact</h2>
          <div className="grid grid-cols-3 gap-2">
            {volunteerStats.map((s) => (
              <div key={s.l} className="bg-[#f8f8f6] rounded-[8px] p-3 text-center">
                <div className="font-display font-bold text-[20px] text-[#1D9E75]">{s.n}</div>
                <div className="text-[11px] text-[#888780] mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact info */}
        <div className="bg-white rounded-[12px] border border-[#e8e8e4] p-4 space-y-3">
          <h2 className="font-display font-bold text-[15px] text-[#1a1a18]">Contact info</h2>
          {[
            { label: 'Email', value: user.email },
            { label: 'Phone', value: user.phone },
            { label: 'Location', value: `${user.location?.area}, ${user.location?.city}` },
          ].map((row) => (
            <div key={row.label} className="flex justify-between text-[13px]">
              <span className="text-[#888780]">{row.label}</span>
              <span className="text-[#1a1a18] font-medium">{row.value}</span>
            </div>
          ))}
        </div>

        {/* Sign out */}
        <button className="w-full py-3 text-[13px] font-medium text-[#D85A30] bg-[#FAECE7] border border-[#D85A30]/30 rounded-[10px] hover:bg-[#F5C4B3]/40 transition-colors">
          Sign out
        </button>

      </div>
    </div>
  );
}
