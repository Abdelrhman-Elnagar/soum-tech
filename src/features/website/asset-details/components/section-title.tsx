export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-block">
      <h2 className="text-sm font-bold text-[#101D3A]">{children}</h2>
      <div className="mt-1 h-[3px] w-7 rounded-full bg-[#E2531F]" />
    </div>
  );
}
