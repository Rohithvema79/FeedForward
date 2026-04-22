'use client';
import { useState } from 'react';
import { MapPin, CheckCircle, Trash2 } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Button, Tag } from '@/components/ui';
import { FoodCard } from '@/components/food/FoodCard';
import { useAppStore } from '@/store/appStore';
import { FoodListing, DietType, FoodCategory, Destination } from '@/types';
import { generateId, foodEmoji } from '@/lib/utils';

export default function DonatePage() {
  const { myListings, addListing, deleteListing, user } = useAppStore();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    foodName: '',
    servings: '',
    category: 'cooked-meal' as FoodCategory,
    dietType: 'veg' as DietType,
    destination: 'any' as Destination,
    description: '',
  });

  const handleSubmit = () => {
    if (!form.foodName || !form.servings) return;
    const now = new Date();
    const newListing: FoodListing = {
      id: generateId(),
      donorId: user.id,
      donorName: user.name,
      donorRating: user.rating,
      foodName: form.foodName,
      description: form.description || 'Fresh food available for pickup.',
      servings: parseInt(form.servings),
      category: form.category,
      dietType: form.dietType,
      destination: form.destination,
      location: user.location!,
      status: 'active',
      createdAt: now,
      expiresAt: new Date(now.getTime() + 2 * 60 * 60 * 1000),
      isRebroadcast: false,
    };
    addListing(newListing);
    setSubmitted(true);
    setForm({ foodName: '', servings: '', category: 'cooked-meal', dietType: 'veg', destination: 'any', description: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const completed = myListings.filter((l) => l.status === 'delivered');
  const active = myListings.filter((l) => l.status === 'active');

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">

        {/* Header */}
        <div>
          <h1 className="font-display font-extrabold text-[26px] text-[#1a1a18]" style={{ letterSpacing: '-0.8px' }}>
            Share available food
          </h1>
          <p className="text-[14px] text-[#888780] mt-1">
            Post surplus food and volunteers will pick it up within 2 hours.
          </p>
        </div>

        {/* Success toast */}
        {submitted && (
          <div className="flex items-center gap-2.5 bg-[#1D9E75] text-white px-4 py-3 rounded-[10px] text-[13px] font-medium animate-slide-up">
            <CheckCircle size={16} />
            Listing posted! Volunteers nearby are being notified.
          </div>
        )}

        {/* Upload form */}
        <div className="bg-white rounded-[12px] border border-[#e8e8e4] p-5 space-y-4">

          {/* Location row */}
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-[8px] border border-[#1D9E75] bg-[#E1F5EE] cursor-pointer">
            <MapPin size={14} className="text-[#1D9E75] flex-shrink-0" />
            <span className="text-[13px] font-medium text-[#085041]">
              📍 Auto-detected: {user.location?.area}, {user.location?.city} — tap to adjust
            </span>
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-medium text-[#888780]">Food type / name</label>
              <input
                className="px-3 py-2 rounded-[8px] border border-[#e8e8e4] text-[14px] bg-white focus:outline-none focus:border-[#1D9E75] transition-colors"
                placeholder="e.g. Rice, curry, snacks"
                value={form.foodName}
                onChange={(e) => setForm({ ...form, foodName: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-medium text-[#888780]">Number of servings</label>
              <input
                type="number"
                min="1"
                className="px-3 py-2 rounded-[8px] border border-[#e8e8e4] text-[14px] bg-white focus:outline-none focus:border-[#1D9E75] transition-colors"
                placeholder="e.g. 30"
                value={form.servings}
                onChange={(e) => setForm({ ...form, servings: e.target.value })}
              />
            </div>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-medium text-[#888780]">Category</label>
            <select
              className="px-3 py-2 rounded-[8px] border border-[#e8e8e4] text-[14px] bg-white focus:outline-none focus:border-[#1D9E75] transition-colors"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as FoodCategory })}
            >
              <option value="cooked-meal">Cooked Meal</option>
              <option value="packaged">Packaged Food</option>
              <option value="bakery">Bakery / Snacks</option>
              <option value="fruits-veg">Fruits & Vegetables</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-medium text-[#888780]">Diet type</label>
              <select
                className="px-3 py-2 rounded-[8px] border border-[#e8e8e4] text-[14px] bg-white focus:outline-none focus:border-[#1D9E75] transition-colors"
                value={form.dietType}
                onChange={(e) => setForm({ ...form, dietType: e.target.value as DietType })}
              >
                <option value="veg">Vegetarian</option>
                <option value="non-veg">Non-vegetarian</option>
                <option value="mixed">Mixed</option>
                <option value="vegan">Vegan</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-medium text-[#888780]">Preferred destination</label>
              <select
                className="px-3 py-2 rounded-[8px] border border-[#e8e8e4] text-[14px] bg-white focus:outline-none focus:border-[#1D9E75] transition-colors"
                value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value as Destination })}
              >
                <option value="homeless">Homeless / Street</option>
                <option value="orphanage">Orphanage</option>
                <option value="old-age-home">Old Age Home</option>
                <option value="any">Any — volunteer decides</option>
              </select>
            </div>
          </div>

          {/* Notes */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-medium text-[#888780]">Additional notes</label>
            <textarea
              rows={3}
              className="px-3 py-2 rounded-[8px] border border-[#e8e8e4] text-[14px] bg-white focus:outline-none focus:border-[#1D9E75] transition-colors resize-none leading-relaxed"
              placeholder="Packaging condition, access instructions, contact preference..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          {/* Info banner */}
          <div className="flex items-start gap-2.5 bg-[#E6F1FB] px-3 py-2.5 rounded-[8px] text-[12px] text-[#0C447C]">
            <span className="mt-0.5 flex-shrink-0">ℹ️</span>
            Volunteers nearby will be notified immediately. If unclaimed in 2 hours, the request will be re-broadcast automatically.
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={handleSubmit}
          >
            Post food listing
          </Button>
        </div>

        {/* Active listings */}
        {active.length > 0 && (
          <div>
            <h2 className="font-display font-bold text-[15px] mb-3 text-[#1a1a18]">Your active listings</h2>
            <div className="flex flex-col gap-3">
              {active.map((l, i) => (
                <FoodCard key={l.id} listing={l} index={i} showActions={false} showDelete />
              ))}
            </div>
          </div>
        )}

        {/* Previous listings */}
        {completed.length > 0 && (
          <div>
            <h2 className="font-display font-bold text-[15px] mb-3 text-[#1a1a18]">Previous listings</h2>
            <div className="flex flex-col gap-3">
              {completed.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-white rounded-[12px] border border-[#e8e8e4] p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-[8px] bg-[#E1F5EE] flex items-center justify-center text-lg flex-shrink-0">
                      {foodEmoji(listing.category)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-[14px] text-[#1a1a18]">
                        {listing.foodName} — {listing.servings} servings
                      </div>
                      <div className="text-[12px] text-[#888780] mt-0.5">
                        {listing.acceptedBy
                          ? `Picked up by volunteer ${listing.acceptedBy}`
                          : 'Delivered successfully'}
                        {listing.destination === 'orphanage' && ' · Delivered to orphanage'}
                      </div>
                    </div>
                    <Tag variant="green">Completed</Tag>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#f5f4f0]">
                    <span className="text-[11px] text-[#aaa89e]">
                      ★★★★★ <span className="text-[#888780]">Volunteer rated you 5 stars</span>
                    </span>
                    <button
                      onClick={() => deleteListing(listing.id)}
                      className="flex items-center gap-1 text-[12px] text-[#D85A30] hover:text-[#993C1D] transition-colors"
                    >
                      <Trash2 size={12} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
