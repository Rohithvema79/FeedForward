'use client';
import { useState, useEffect } from 'react';
import { getTimeRemaining } from '@/lib/utils';

let listeners: Array<() => void> = [];
let intervalId: ReturnType<typeof setInterval> | null = null;

function subscribe(listener: () => void) {
  listeners.push(listener);
  if (listeners.length === 1) {
    intervalId = setInterval(() => {
      listeners.forEach((l) => l());
    }, 30000);
  }
  return () => {
    listeners = listeners.filter((l) => l !== listener);
    if (listeners.length === 0 && intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };
}

export function useTimer(expiresAt: Date) {
  const [info, setInfo] = useState(() => getTimeRemaining(expiresAt));

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInfo(getTimeRemaining(expiresAt));
    const unsubscribe = subscribe(() => {
      setInfo(getTimeRemaining(expiresAt));
    });
    return unsubscribe;
  }, [expiresAt]);

  return info;
}

let nowListeners: Array<() => void> = [];
let nowIntervalId: ReturnType<typeof setInterval> | null = null;

function subscribeNow(listener: () => void) {
  nowListeners.push(listener);
  if (nowListeners.length === 1) {
    nowIntervalId = setInterval(() => {
      nowListeners.forEach((l) => l());
    }, 60000);
  }
  return () => {
    nowListeners = nowListeners.filter((l) => l !== listener);
    if (nowListeners.length === 0 && nowIntervalId) {
      clearInterval(nowIntervalId);
      nowIntervalId = null;
    }
  };
}

export function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());
    const unsubscribe = subscribeNow(() => setNow(Date.now()));
    return unsubscribe;
  }, []);
  return now;
}
