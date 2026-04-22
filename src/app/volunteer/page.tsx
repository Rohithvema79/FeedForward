'use client';
import { useState } from 'react';
import { CheckCircle, Clock, MapPin, Star } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Button, Badge } from '@/components/ui';
import { useAppStore } from '@/store/appStore';
import { useTimer, useNow } from '@/hooks/useTimer';
import { FoodListing } from '@/types';
import { foodEmoji, getDistanceLabel } from '@/lib/utils';

import { DynamicRouteMap } from '@/components/ui/DynamicRouteMap';
import { ChatRoom } from '@/components/ui/ChatRoom';

function NotifCard({ listing, index, onAccept, onAcknowledge, isAccepted, isAcknowledged }: {
  listing: FoodListing;
  index: number;
  onAccept: (id: string) => void;
  onAcknowledge: (id: string) => void;
  isAccepted: boolean;
  isAcknowledged: boolean;
}) {
  const timer = useTimer(listing.expiresAt);
  const now = useNow();
  const dist = getDistanceLabel(index);

  return (
    <div className={`flex gap-3 py-4 border-b border-[#f0efe9] last:border-none ${isAcknowledged ? 'opacity-40' : ''}`}>
      <div className="w-10 h-10 rounded-[8px] bg-[#FAEEDA] flex items-center justify-center text-[18px] flex-shrink-0">
        {foodEmoji(listing.category)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-medium text-[#1a1a18] mb-0.5 flex justify-between">
          <span>{listing.foodName} — {listing.servings} servings</span>
          <div
            className="flex items-center gap-1 text-[11px] font-medium flex-shrink-0"
            style={{ color: timer.isUrgent ? '#D85A30' : '#888780' }}
          >
            <Clock size={11} />
            {timer.label}
          </div>
        </div>
        <div className="text-[12px] text-[#888780]">
          {listing.location.area} · {dist} ·{' '}
          {listing.isRebroadcast
            ? 'Re-broadcast (missed first attempt)'
            : `Posted ${Math.floor(((now || listing.createdAt.getTime()) - listing.createdAt.getTime()) / 60000)} min ago`}
        </div>
        {listing.isRebroadcast && (
          <span className="text-[11px] text-[#D85A30] font-semibold mt-1 inline-block">⚡ URGENT</span>
        )}

        {isAcknowledged ? (
          <div className="flex items-center gap-1.5 mt-2 text-[12px] text-[#1D9E75] font-medium">
            <CheckCircle size={13} />
            Delivery acknowledged — thank you!
          </div>
        ) : isAccepted ? (
          <div className="mt-4 space-y-4">
            <div className="text-[12px] text-[#1D9E75] font-medium flex items-center gap-1.5">
              <MapPin size={12} /> Heading to {listing.location.address}
            </div>
            
            <DynamicRouteMap donorLocation={listing.location} />
            <ChatRoom listingId={listing.id} />

            <Button variant="primary" size="sm" className="w-full mt-2" onClick={() => onAcknowledge(listing.id)}>
              ✓ Acknowledge delivery
            </Button>
          </div>
        ) : (
          <div className="flex gap-2 mt-2">
            <Button
              variant={listing.isRebroadcast ? 'urgent' : 'accept'}
              size="sm"
              onClick={() => onAccept(listing.id)}
            >
              {listing.isRebroadcast ? '⚡ Accept urgent' : 'Accept pickup'}
            </Button>
            <Button variant="outline" size="sm">View details</Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VolunteerPage() {
  const { notifications, user, acceptedListings, acknowledgedListings, acceptListing, acknowledgeListing } = useAppStore();
  const [isOnline, setIsOnline] = useState(true);

  const activeNotifs = notifications.filter((n) => n.listing.status === 'active' || acceptedListings.has(n.listingId));

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-extrabold text-[26px] text-[#1a1a18]" style={{ letterSpacing: '-0.8px' }}>
              Volunteer dashboard
            </h1>
            <p className="text-[14px] text-[#888780] mt-0.5">Pick up food and change someone&apos;s day</p>
          </div>
          <button
            onClick={() => setIsOnline((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium transition-all ${
              isOnline
                ? 'bg-[#E1F5EE] text-[#085041] border border-[#1D9E75]'
                : 'bg-[#F1EFE8] text-[#888780] border border-[#d3d1c7]'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-[#1D9E75] pulse-dot' : 'bg-[#d3d1c7]'}`} />
            {isOnline ? 'Online' : 'Offline'}
          </button>
        </div>

        {/* Volunteer profile card */}
        <div className="bg-white rounded-[12px] border border-[#e8e8e4] overflow-hidden">
          <div className="bg-[#E1F5EE] px-4 py-4 flex items-center gap-3 border-b border-[#d4eee3]">
            <div className="w-12 h-12 rounded-full bg-[#1D9E75] text-white font-display font-bold text-[16px] flex items-center justify-center">
              {user.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-[15px] text-[#1a1a18]">{user.name}</div>
              <div className="text-[12px] text-[#888780]">
                Volunteer since Jan 2024 · {user.location?.area}
              </div>
              <div className="flex items-center gap-1 mt-1">
                {[1,2,3,4,5].map((s) => (
                  <Star
                    key={s}
                    size={12}
                    className={s <= Math.floor(user.rating) ? 'text-[#EF9F27]' : 'text-[#e8e8e4]'}
                    fill={s <= Math.floor(user.rating) ? '#EF9F27' : 'none'}
                  />
                ))}
                <span className="text-[12px] text-[#888780] ml-1">{user.rating.toFixed(1)} / 5</span>
              </div>
            </div>
          </div>

          <div className="p-4">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { n: String(user.totalPickups), l: 'Pickups done' },
                { n: '1.2k', l: 'Meals delivered' },
                { n: '8', l: 'This month' },
              ].map((s) => (
                <div key={s.l} className="text-center bg-[#f8f8f6] rounded-[8px] py-2.5 px-1">
                  <div className="font-display font-bold text-[20px] text-[#1D9E75]">{s.n}</div>
                  <div className="text-[11px] text-[#888780] mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {user.badges.map((b) => (
                <Badge
                  key={b}
                  className={b.includes('Top') || b.includes('Reliable') ? 'bg-[#E1F5EE] text-[#085041]' : 'bg-[#FAEEDA] text-[#854F0B]'}
                >
                  {b}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-[12px] border border-[#e8e8e4] p-4">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-display font-bold text-[15px] text-[#1a1a18]">Pickup requests</h2>
            {activeNotifs.length > 0 && (
              <span className="bg-[#D85A30] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {activeNotifs.length}
              </span>
            )}
          </div>

          {!isOnline ? (
            <div className="text-center py-8 text-[#888780]">
              <div className="text-3xl mb-2">😴</div>
              <div className="text-[13px]">You&apos;re offline. Go online to receive pickup requests.</div>
              <Button variant="primary" size="sm" className="mt-3" onClick={() => setIsOnline(true)}>
                Go online
              </Button>
            </div>
          ) : activeNotifs.length === 0 ? (
            <div className="text-center py-8 text-[#888780]">
              <div className="text-3xl mb-2">✅</div>
              <div className="text-[13px]">No pending requests right now. Check back soon.</div>
            </div>
          ) : (
            <div>
              {activeNotifs.map((notif, i) => (
                <NotifCard
                  key={notif.id}
                  listing={notif.listing}
                  index={i}
                  isAccepted={acceptedListings.has(notif.listingId)}
                  isAcknowledged={acknowledgedListings.has(notif.listingId)}
                  onAccept={acceptListing}
                  onAcknowledge={acknowledgeListing}
                />
              ))}
            </div>
          )}
        </div>

        {/* How pickup works */}
        <div className="bg-white rounded-[12px] border border-[#e8e8e4] p-4">
          <h2 className="font-display font-bold text-[14px] mb-3 text-[#1a1a18]">Pickup flow</h2>
          <div className="flex items-start gap-0">
            {[
              { icon: '🔔', label: 'Notified', color: '#E6F1FB' },
              { icon: '✋', label: 'Accept', color: '#E1F5EE' },
              { icon: '🚗', label: 'Pick up', color: '#FAEEDA' },
              { icon: '🤝', label: 'Deliver', color: '#E1F5EE' },
              { icon: '⭐', label: 'Rated', color: '#FAEEDA' },
            ].map((step, i, arr) => (
              <div key={step.label} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[16px]"
                    style={{ background: step.color }}
                  >
                    {step.icon}
                  </div>
                  <span className="text-[10px] text-[#888780] mt-1 font-medium">{step.label}</span>
                </div>
                {i < arr.length - 1 && (
                  <div className="w-4 h-px bg-[#e8e8e4] flex-shrink-0 mb-4" />
                )}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#aaa89e] mt-2 text-center">
            If unclaimed in 2 hours, request is re-broadcast to all volunteers
          </p>
        </div>

      </div>
    </div>
  );
}
