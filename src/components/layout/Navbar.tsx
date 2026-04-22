'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { cn } from '@/lib/cn';

const NAV_LINKS = [
  { href: '/', label: 'Feed' },
  { href: '/donate', label: 'Donate' },
  { href: '/volunteer', label: 'Volunteer' },
  { href: '/profile', label: 'Profile' },
];

export function Navbar() {
  const pathname = usePathname();
  const notifications = useAppStore((s) => s.notifications);
  const user = useAppStore((s) => s.user);

  const unread = notifications.filter(
    (n) => n.listing.status === 'active'
  ).length;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#e8e8e4] backdrop-blur-sm">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#EF9F27] pulse-dot" />
          <span
            className="font-display font-extrabold text-[18px] text-[#1D9E75] tracking-tight"
            style={{ letterSpacing: '-0.5px' }}
          >
            FeedForward
          </span>
        </Link>

        {/* Nav tabs */}
        <div className="flex gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'px-3 py-1.5 rounded-[8px] text-[13px] font-medium transition-all duration-150',
                  active
                    ? 'bg-[#E1F5EE] text-[#085041]'
                    : 'text-[#888780] hover:bg-[#f1efe8] hover:text-[#444441]'
                )}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Link href="/volunteer" className="relative">
            <Bell size={18} className="text-[#888780]" />
            {unread > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#D85A30] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {unread}
              </span>
            )}
          </Link>
          <Link href="/profile">
            <div className="w-8 h-8 rounded-full bg-[#E1F5EE] text-[#085041] text-[12px] font-bold flex items-center justify-center">
              {user.name.split(' ').map((n) => n[0]).join('')}
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}
