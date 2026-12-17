import { Banknote, Building2, Gavel, Trophy, Users, Wallet } from "lucide-react";

import { getUserOverview } from "../services/overview.service";
import { AverageSalesCard, CompaniesCard, GrowthCard, RevenueChart, UnitsCard } from "./lazy-charts";
import { StatCard } from "./stat-card";

export async function OverviewPage() {
  const data = await getUserOverview();
  const { stats, totals } = data;
  const n = (value: number) => value.toLocaleString("en-US");
  const sar = (value: number) => `${n(value)} ر.س`;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="الرصيد المتاح" value={sar(stats.available)} icon={Banknote} color="#DD5123" />
        <StatCard label="مبالغ معلقة في المزاد" value={n(stats.held)} icon={Banknote} color="#EEA820" />
        <StatCard label="عدد عقاراتي المباعة" value={n(stats.soldProperties)} icon={Building2} color="#1F5BE0" />
        <StatCard label="عدد السومات" value={n(stats.bids)} icon={Gavel} color="#181D5A" />
        <StatCard label="عدد سوماتي الحالية" value={n(stats.currentBids)} icon={Gavel} color="#181D5A" />
        <StatCard label="عدد سوماتي الرابحة" value={n(stats.wonBids)} icon={Trophy} color="#1F65F0" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <RevenueChart data={data.revenue} />
        <GrowthCard growth={data.growth} />
        <CompaniesCard companies={data.companies} total={data.revenueTotal} subscribers={data.subscribers} />
        <div className="grid grid-cols-2 gap-4">
          <StatCard label="إجمالي قيمة المبيعات" value={sar(totals.salesValue)} icon={Banknote} color="#DD5123" />
          <StatCard label="عدد العقارات المغطاة" value={n(totals.coveredProperties)} icon={Building2} color="#EEA820" />
          <StatCard label="عدد المسجلين" value={n(totals.registered)} icon={Users} color="#2FB344" />
          <StatCard label="شحن المحفظة" value={sar(totals.walletTopUps)} icon={Wallet} color="#6B6BE0" />
        </div>
        <UnitsCard units={data.units} />
        <AverageSalesCard sales={data.averageSales} />
      </div>
    </div>
  );
}
