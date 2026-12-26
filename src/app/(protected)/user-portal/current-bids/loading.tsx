export default function CurrentBidsLoading() {
  return (
    <div role="status" aria-label="جاري تحميل السومات" className="space-y-8">
      <div className="h-12 w-44 animate-pulse rounded-lg bg-gray-100" />
      <div className="h-96 animate-pulse rounded-2xl bg-gray-100" />
    </div>
  );
}
