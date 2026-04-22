'use client';
import { useState } from 'react';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<'donor' | 'volunteer'>('donor');
  const [mode, setMode] = useState<'phone' | 'email'>('phone');
  const [value, setValue] = useState('');
  const [step, setStep] = useState<'input' | 'otp'>('input');
  const [otp, setOtp] = useState('');

  const handleContinue = () => {
    if (!value) return;
    setStep('otp');
  };

  const handleVerify = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col items-center justify-center px-4 py-12">
      {/* Logo */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-1.5 mb-2">
          <div className="w-2 h-2 rounded-full bg-[#EF9F27] pulse-dot" />
          <span className="font-display font-extrabold text-[24px] text-[#1D9E75]" style={{ letterSpacing: '-0.5px' }}>
            FeedForward
          </span>
        </div>
        <p className="text-[13px] text-[#888780]">Every meal saved matters</p>
      </div>

      <div className="bg-white rounded-[16px] border border-[#e8e8e4] p-7 w-full max-w-sm shadow-sm">
        <h2 className="font-display font-bold text-[20px] text-[#1a1a18] mb-1" style={{ letterSpacing: '-0.5px' }}>
          {step === 'input' ? 'Welcome back' : 'Enter OTP'}
        </h2>
        <p className="text-[13px] text-[#888780] mb-5">
          {step === 'input'
            ? 'Sign in to donate food or volunteer'
            : `We sent a 6-digit code to ${value}`}
        </p>

        {step === 'input' ? (
          <>
            {/* Role toggle */}
            <div className="grid grid-cols-2 rounded-[8px] overflow-hidden border border-[#e8e8e4] mb-5">
              {(['donor', 'volunteer'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`py-2.5 text-[13px] font-medium transition-all ${
                    role === r
                      ? 'bg-[#1D9E75] text-white'
                      : 'bg-[#f8f8f6] text-[#888780] hover:bg-[#f1efe8]'
                  }`}
                >
                  {r === 'donor' ? '🍛 Food Donor' : '🚴 Volunteer'}
                </button>
              ))}
            </div>

            {/* Mode toggle */}
            <div className="flex gap-2 mb-4">
              {(['phone', 'email'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`flex-1 py-1.5 rounded-[6px] text-[12px] font-medium border transition-all ${
                    mode === m
                      ? 'border-[#1D9E75] bg-[#E1F5EE] text-[#085041]'
                      : 'border-[#e8e8e4] text-[#888780] bg-white hover:bg-[#f8f8f6]'
                  }`}
                >
                  {m === 'phone' ? '📱 Phone' : '✉️ Email'}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-1.5 mb-4">
              <label className="text-[12px] font-medium text-[#888780]">
                {mode === 'phone' ? 'Phone number' : 'Email address'}
              </label>
              <input
                className="px-3 py-2.5 rounded-[8px] border border-[#e8e8e4] text-[14px] bg-white focus:outline-none focus:border-[#1D9E75] transition-colors"
                placeholder={mode === 'phone' ? '+91 98765 43210' : 'you@example.com'}
                type={mode === 'phone' ? 'tel' : 'email'}
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </div>

            <Button variant="primary" size="lg" className="w-full mb-4" onClick={handleContinue}>
              Continue →
            </Button>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-[#e8e8e4]" />
              <span className="text-[12px] text-[#aaa89e]">or</span>
              <div className="flex-1 h-px bg-[#e8e8e4]" />
            </div>

            <button className="w-full flex items-center justify-center gap-2 py-2.5 border border-[#e8e8e4] rounded-[8px] text-[13px] font-medium text-[#444441] hover:bg-[#f8f8f6] transition-colors mb-2">
              <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Continue with Google
            </button>
          </>
        ) : (
          <>
            <div className="flex flex-col gap-1.5 mb-5">
              <label className="text-[12px] font-medium text-[#888780]">6-digit OTP</label>
              <input
                className="px-3 py-2.5 rounded-[8px] border border-[#e8e8e4] text-[18px] font-display font-bold tracking-[6px] text-center bg-white focus:outline-none focus:border-[#1D9E75] transition-colors"
                placeholder="000000"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              />
            </div>

            <Button variant="primary" size="lg" className="w-full mb-3" onClick={handleVerify}>
              Verify & sign in
            </Button>

            <button
              className="w-full text-[13px] text-[#1D9E75] hover:underline"
              onClick={() => setStep('input')}
            >
              ← Change number
            </button>
          </>
        )}
      </div>

      <p className="text-[12px] text-[#aaa89e] mt-6 text-center max-w-xs">
        By continuing you agree to our Terms of Service and Privacy Policy.
        Your location is used only to show nearby food listings.
      </p>
    </div>
  );
}
