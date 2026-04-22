'use client';
import { useState } from 'react';
import { Clock } from 'lucide-react';
import { FoodListing } from '@/types';
import { Tag, Button } from '@/components/ui';
import { useTimer } from '@/hooks/useTimer';
import { getUrgencyPercent, foodEmoji, dietLabel, getDistanceLabel } from '@/lib/utils';
import { useAppStore } from '@/store/appStore';
import { ChatRoom } from '@/components/ui/ChatRoom';

interface FoodCardProps {
  listing: FoodListing;
  index?: number;
  showActions?: boolean;
  showDelete?: boolean;
  onAccept?: (id: string) => void;
}

export function FoodCard({ listing, index = 0, showActions = true, showDelete = false }: FoodCardProps) {
  const timer = useTimer(listing.expiresAt);
  const urgency = getUrgencyPercent(listing);
  const { acceptedListings, acceptListing } = useAppStore();
  const [deleted, setDeleted] = useState(false);

  const isAccepted = acceptedListings.has(listing.id);
  const dist = getDistanceLabel(index);

  if (deleted) return null;

  const urgencyColor =
    timer.isUrgent ? '#D85A30' :
    urgency > 60 ? '#EF9F27' : '#1D9E75';

  return (
    <div
      className={`card-hover bg-white rounded-[12px] p-4 flex flex-col gap-3 border transition-all ${
        listing.isRebroadcast ? 'border-[#D85A30]/40' : 'border-[#e8e8e4]'
      } ${listing.isRebroadcast ? 'opacity-90' : ''}`}
    >
      {/* Top row */}
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-[8px] bg-[#FAEEDA] flex items-center justify-center text-xl flex-shrink-0">
          {foodEmoji(listing.category)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-medium text-[14px] text-[#1a1a18] mb-0.5">
            {listing.foodName} — {listing.servings} portions
          </div>
          <div className="text-[12px] text-[#888780] leading-snug line-clamp-2">
            {listing.description}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex gap-1.5 flex-wrap">
        {listing.isRebroadcast && (
          <Tag variant="coral">Re-broadcast</Tag>
        )}
        <Tag variant="green">{dietLabel(listing.dietType)}</Tag>
        <Tag variant="amber">{listing.servings} servings</Tag>
        <Tag variant="blue">{listing.location.area}</Tag>
      </div>

      {/* Urgency bar */}
      <div className="urgency-bar">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${urgency}%`, background: urgencyColor }}
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-[#f0efe9]">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: urgencyColor }} />
          <span className="text-[12px] text-[#888780]">{dist} away</span>
        </div>

        <div className="flex items-center gap-1.5" style={{ color: urgencyColor }}>
          <Clock size={11} />
          <span className="text-[11px] font-medium">{timer.label}</span>
        </div>

        {showActions && (
          isAccepted ? (
            <span className="text-[12px] font-medium text-[#1D9E75] bg-[#E1F5EE] px-2 py-1 rounded">
              Accepted ✓
            </span>
          ) : (
            <Button
              variant={listing.isRebroadcast ? 'urgent' : 'accept'}
              size="sm"
              onClick={() => acceptListing(listing.id)}
            >
              {listing.isRebroadcast ? '⚡ Urgent pickup' : 'Accept pickup'}
            </Button>
          )
        )}

        {showDelete && (
          <Button
            variant="danger"
            size="sm"
            onClick={() => setDeleted(true)}
          >
            Delete
          </Button>
        )}
      </div>

      {/* Donor info */}
      <div className="flex items-center justify-between text-[11px] text-[#aaa89e] pt-1 border-t border-[#f5f4f0]">
        <span>By {listing.donorName}</span>
        <span className="flex items-center gap-1">
          <span className="text-[#EF9F27]">★</span>
          {listing.donorRating.toFixed(1)}
        </span>
      </div>

      {isAccepted && (
        <div className="mt-2 border-t border-[#f5f4f0] pt-3">
          <div className="text-[12px] text-[#1D9E75] font-medium mb-2">
            A volunteer has accepted this pickup! You can contact them below.
          </div>
          <ChatRoom listingId={listing.id} />
        </div>
      )}
    </div>
  );
}
