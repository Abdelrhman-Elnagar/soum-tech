"use client";

import dynamic from "next/dynamic";

// recharts يستخدم Math.random أثناء الرسم، وهذا يوقف الـ prerender مع cacheComponents
const loading = () => <div className="min-h-64 animate-pulse rounded-2xl bg-gray-100" />;
const load = () => import("./overview-charts");

export const RevenueChart = dynamic(() => load().then((m) => m.RevenueChart), { ssr: false, loading: () => <div className="min-h-64 animate-pulse rounded-2xl bg-gray-100 xl:col-span-2" /> });
export const GrowthCard = dynamic(() => load().then((m) => m.GrowthCard), { ssr: false, loading });
export const CompaniesCard = dynamic(() => load().then((m) => m.CompaniesCard), { ssr: false, loading: () => <div className="min-h-64 animate-pulse rounded-2xl bg-gray-100 xl:col-span-2" /> });
export const UnitsCard = dynamic(() => load().then((m) => m.UnitsCard), { ssr: false, loading });
export const AverageSalesCard = dynamic(() => load().then((m) => m.AverageSalesCard), { ssr: false, loading });
