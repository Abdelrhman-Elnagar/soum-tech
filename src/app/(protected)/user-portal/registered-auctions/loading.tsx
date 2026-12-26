export default function RegisteredAuctionsLoading() {
  return (
    <div role="status" aria-label="جاري تحميل المزادات المسجلة" className="space-y-8">
      <div className="mx-auto h-15 w-full max-w-xl animate-pulse rounded-full bg-gray-100" />
      <div className="grid gap-5 xl:grid-cols-2">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-64 animate-pulse rounded-2xl bg-gray-100" />
        ))}
      </div>
    </div>
  );
}
