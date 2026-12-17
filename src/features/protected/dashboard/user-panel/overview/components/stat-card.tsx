import type { LucideIcon } from "lucide-react";

export function StatCard({ label, value, icon: Icon, color }: { label: string; value: string; icon: LucideIcon; color: string }) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-white p-5 shadow-[0_4px_20px_rgba(16,29,58,0.08)]">
      <h2 className="text-sm font-bold text-[#101D3A]">{label}</h2>
      <span className="mt-2 block h-1 w-11 rounded" style={{ backgroundColor: color }} />
      <p className="mt-6 text-2xl font-bold text-[#101D3A]">{value}</p>
      <Icon aria-hidden size={64} className="absolute bottom-2 left-4 opacity-15" style={{ color }} />
    </div>
  );
}
