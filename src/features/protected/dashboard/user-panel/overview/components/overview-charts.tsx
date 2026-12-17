"use client";

import { useState, type ReactNode } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import type { Overview } from "../data/overview.mock";

const ORANGE = "#DD5123";
const GOLD = "#EEA820";

function Card({ title, className = "", children }: { title?: string; className?: string; children: ReactNode }) {
  return (
    <section className={`min-w-0 rounded-2xl bg-white p-5 shadow-[0_4px_20px_rgba(16,29,58,0.08)] ${className}`}>
      {title && <h2 className="mb-4 text-sm font-bold text-[#101D3A]">{title}</h2>}
      {children}
    </section>
  );
}

/** الرسوم تُعرض LTR حتى داخل الصفحة العربية */
function Chart({ height, children }: { height: number; children: React.ReactElement }) {
  return (
    <div dir="ltr">
      <ResponsiveContainer width="100%" height={height} initialDimension={{ width: 300, height }}>{children}</ResponsiveContainer>
    </div>
  );
}

function Center({ value, label }: { value: string; label?: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
      <strong className="text-2xl text-[#101D3A]">{value}</strong>
      {label && <span className="text-xs text-gray-500">{label}</span>}
    </div>
  );
}

export function RevenueChart({ data }: { data: Overview["revenue"] }) {
  return (
    <Card title="إجمالي الإيرادات" className="xl:col-span-2">
      <Chart height={300}>
        <BarChart data={data}>
          <CartesianGrid vertical={false} strokeDasharray="8 8" stroke="#E5E7EB" />
          <XAxis dataKey="month" axisLine={false} tickLine={false} />
          <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => `${v}K`} />
          <Tooltip formatter={(v) => `${v}K`} />
          <Bar dataKey="value" name="الإيرادات" stackId="a" fill={ORANGE} barSize={8} radius={4} />
          <Bar dataKey="rest" name="المتبقي" stackId="a" fill="#D1D5DB" barSize={8} radius={4} />
        </BarChart>
      </Chart>
    </Card>
  );
}

export function GrowthCard({ growth }: { growth: Overview["growth"] }) {
  const [year, setYear] = useState<keyof Overview["growth"]>("2022");
  const { percent } = growth[year];
  const segments = Array.from({ length: 40 }, (_, i) => ({ value: 1, on: i < (percent / 100) * 40 }));

  return (
    <Card className="text-center">
      <select aria-label="السنة" value={year} onChange={(e) => setYear(e.target.value as typeof year)}
        className="rounded-lg border border-gray-200 px-2 py-1 text-xs">
        <option>2022</option>
        <option>2021</option>
      </select>
      <div className="relative">
        <Chart height={220}>
          <PieChart>
            <Pie data={segments} dataKey="value" innerRadius={82} outerRadius={104} startAngle={90} endAngle={-270} paddingAngle={2} stroke="none">
              {segments.map((s, i) => <Cell key={i} fill={s.on ? ORANGE : "#FBE9E4"} />)}
            </Pie>
          </PieChart>
        </Chart>
        <Center value={`${percent}%`} label="نمو" />
      </div>
      <p className="text-sm font-bold text-[#101D3A]">نمو الشركة {percent}%</p>
      <div className="mt-4 grid grid-cols-2 divide-x divide-gray-100 border-t border-gray-100 pt-3 text-xs">
        {Object.entries(growth).map(([y, g]) => (
          <p key={y}>{y} <strong className="ms-2 text-[#DD5123]">{g.amount.toLocaleString("en-US")} ر.س</strong></p>
        ))}
      </div>
    </Card>
  );
}

export function CompaniesCard({ companies, total, subscribers }: { companies: Overview["companies"]; total: number; subscribers: string }) {
  return (
    <Card title="نظرة عامة على الإيرادات" className="xl:col-span-2">
      <div className="grid items-center gap-6 sm:grid-cols-2">
        <div>
          <p className="text-xs text-gray-500">عدد الإيرادات</p>
          <p className="mb-4 border-b border-gray-100 pb-4 text-2xl font-bold text-[#101D3A]">${total.toLocaleString("en-US")}</p>
          <ul className="space-y-2 text-xs">
            {companies.map((c) => (
              <li key={c.name} className="flex items-center gap-2">
                <span className="size-2 rounded-full" style={{ backgroundColor: c.color }} />
                {c.name}
                <span dir="ltr" className={`ms-auto ${c.change < 0 ? "text-red-600" : "text-green-600"}`}>
                  {c.change < 0 ? "↓" : "↑"} {Math.abs(c.change)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <Chart height={220}>
            <PieChart>
              <Pie data={companies} dataKey="share" nameKey="name" innerRadius={82} outerRadius={104} startAngle={90} endAngle={-270} stroke="none" cornerRadius={10}>
                {companies.map((c) => <Cell key={c.name} fill={c.color} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </Chart>
          <Center value={subscribers} label="مشترك" />
        </div>
      </div>
    </Card>
  );
}

export function UnitsCard({ units }: { units: Overview["units"] }) {
  const data = [
    { name: "غير مباعة", value: units.unsold, fill: GOLD },
    { name: "المباعة", value: units.sold, fill: ORANGE },
  ];

  return (
    <Card title="عدد الوحدات">
      <div className="relative">
        <Chart height={200}>
          <RadialBarChart data={data} innerRadius="65%" outerRadius="100%" barSize={8} startAngle={90} endAngle={-270}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar dataKey="value" cornerRadius={8} />
          </RadialBarChart>
        </Chart>
        <Center value={`${units.sold}%`} />
      </div>
      <div className="mt-3 flex justify-center gap-6 text-xs">
        {[...data].reverse().map((d) => (
          <span key={d.name} className="flex items-center gap-2">
            <span className="size-2 rounded-full" style={{ backgroundColor: d.fill }} />
            {d.name}
          </span>
        ))}
      </div>
    </Card>
  );
}

export function AverageSalesCard({ sales }: { sales: Overview["averageSales"] }) {
  return (
    <Card title="متوسط المبيعات">
      <p className="mb-6 text-2xl font-bold text-[#101D3A]">{sales.value.toLocaleString("en-US")} ر.س</p>
      <Chart height={180}>
        <AreaChart data={sales.points}>
          <Area type="monotone" dataKey="value" stroke={GOLD} strokeWidth={2} fill={GOLD} fillOpacity={0.2} />
        </AreaChart>
      </Chart>
    </Card>
  );
}
