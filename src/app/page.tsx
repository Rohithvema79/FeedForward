'use client';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { FoodCard } from '@/components/food/FoodCard';
import { MapPreview } from '@/components/food/MapPreview';
import { StatsRow } from '@/components/ui/StatsRow';
import { Button } from '@/components/ui';
import { useAppStore } from '@/store/appStore';

export default function FeedPage() {
  const listings = useAppStore((s) => s.listings);
  const active = listings.filter((l) => l.status === 'active');

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <div className="bg-white border-b border-[#e8e8e4]">
        <div className="max-w-2xl mx-auto px-4 py-10 text-center">
          <div className="inline-flex items-center gap-1.5 bg-[#E1F5EE] text-[#085041] text-[12px] font-medium px-3 py-1 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75] pulse-dot" />
            Live in Hyderabad
          </div>
          <h1 className="font-display font-extrabold text-[36px] leading-tight mb-3 text-[#1a1a18]" style={{letterSpacing:'-1.5px'}}>
            Every meal<br /><span className="text-[#1D9E75]">saved matters.</span>
          </h1>
          <p className="text-[15px] text-[#888780] max-w-sm mx-auto mb-6 leading-relaxed">
            Connect surplus food from businesses with volunteers who deliver it to those who need it most.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/donate"><Button variant="primary" size="lg">Share food now</Button></Link>
            <Link href="/volunteer"><Button variant="outline" size="lg">Join as volunteer</Button></Link>
          </div>
        </div>
      </div>
      <StatsRow stats={[{num:'1,240',label:'Meals saved'},{num:'84',label:'Volunteers'},{num:String(active.length),label:'Active now'}]} />
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-[16px] text-[#1a1a18]">Available near you</h2>
            <Link href="/donate" className="text-[13px] text-[#1D9E75] font-medium hover:underline">+ Add listing</Link>
          </div>
          <MapPreview listings={active} />
        </div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-[16px] text-[#1a1a18]">Active listings</h2>
            <span className="bg-[#E1F5EE] text-[#085041] text-[11px] font-medium px-2 py-0.5 rounded">{active.length} nearby</span>
          </div>
          {active.length === 0 ? (
            <div className="text-center py-12 text-[#888780]">
              <div className="text-4xl mb-3">🍽️</div>
              <div className="font-medium mb-1">No active listings right now</div>
              <div className="text-[13px]">Be the first to share food in your area</div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 stagger-children">
              {active.map((listing, i) => (
                <FoodCard key={listing.id} listing={listing} index={i} showActions />
              ))}
            </div>
          )}
        </div>
        <div className="bg-white rounded-[12px] border border-[#e8e8e4] p-5">
          <h2 className="font-display font-bold text-[16px] mb-4 text-[#1a1a18]">How it works</h2>
          <div className="space-y-3">
            {[
              {step:'01',title:'Post food',desc:'Donor uploads available food with quantity and location.',color:'#E1F5EE',text:'#085041'},
              {step:'02',title:'Volunteers notified',desc:'Nearby volunteers get instant notifications to pick up.',color:'#FAEEDA',text:'#854F0B'},
              {step:'03',title:'Pickup & delivery',desc:'Volunteer accepts, picks up and delivers to homeless or orphanage.',color:'#E6F1FB',text:'#0C447C'},
              {step:'04',title:'Acknowledge',desc:'Volunteer confirms delivery. Ratings updated for both.',color:'#E1F5EE',text:'#085041'},
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[11px] font-bold flex-shrink-0" style={{background:s.color,color:s.text}}>{s.step}</div>
                <div>
                  <div className="text-[13px] font-medium text-[#1a1a18]">{s.title}</div>
                  <div className="text-[12px] text-[#888780]">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
