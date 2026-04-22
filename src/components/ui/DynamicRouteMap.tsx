'use client';
import dynamic from 'next/dynamic';

export const DynamicRouteMap = dynamic(
  () => import('./RouteMap').then((mod) => mod.RouteMap),
  { ssr: false, loading: () => <div className="w-full h-[300px] rounded-[12px] border border-[#e8e8e4] bg-[#f8f8f6] animate-pulse" /> }
);
