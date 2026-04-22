'use client';
import { cn } from '@/lib/cn';

type TagVariant = 'green' | 'amber' | 'coral' | 'blue' | 'gray';

const TAG_STYLES: Record<TagVariant, string> = {
  green: 'bg-[#E1F5EE] text-[#085041]',
  amber: 'bg-[#FAEEDA] text-[#854F0B]',
  coral: 'bg-[#FAECE7] text-[#993C1D]',
  blue: 'bg-[#E6F1FB] text-[#0C447C]',
  gray: 'bg-[#F1EFE8] text-[#5F5E5A]',
};

export function Tag({ variant = 'green', children, className }: {
  variant?: TagVariant;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium', TAG_STYLES[variant], className)}>
      {children}
    </span>
  );
}

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center px-3 py-1 rounded-full text-[12px] font-medium', className)}>
      {children}
    </span>
  );
}

type BtnVariant = 'primary' | 'outline' | 'accept' | 'danger' | 'urgent' | 'ghost';

const BTN_STYLES: Record<BtnVariant, string> = {
  primary: 'bg-[#1D9E75] text-white hover:bg-[#085041] active:scale-[0.98]',
  outline: 'bg-transparent border border-[#d3d1c7] text-[#444441] hover:bg-[#f1efe8] active:scale-[0.98]',
  accept: 'bg-[#E1F5EE] text-[#085041] border border-[#1D9E75] hover:bg-[#9FE1CB]/30 active:scale-[0.98]',
  danger: 'bg-[#FAECE7] text-[#993C1D] border border-[#D85A30] hover:bg-[#F5C4B3]/50 active:scale-[0.98]',
  urgent: 'bg-[#FAECE7] text-[#993C1D] border border-[#D85A30] hover:bg-[#F5C4B3]/50 active:scale-[0.98]',
  ghost: 'bg-transparent text-[#1D9E75] hover:bg-[#E1F5EE] active:scale-[0.98]',
};

export function Button({
  variant = 'outline',
  size = 'md',
  children,
  onClick,
  disabled,
  className,
  type = 'button',
}: {
  variant?: BtnVariant;
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}) {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-[13px]',
    md: 'px-4 py-2 text-[14px]',
    lg: 'px-6 py-3 text-[15px]',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'rounded-[8px] font-medium font-sans transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
        BTN_STYLES[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </button>
  );
}
