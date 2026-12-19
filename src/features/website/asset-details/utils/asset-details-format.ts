const moneyFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const plainFormatter = new Intl.NumberFormat("en-US", {
  useGrouping: false,
  maximumFractionDigits: 2,
});
const bidFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

// 4623240 -> 4.623.240.00 (same look as the Figma)
export function formatMoney(value: number) {
  return moneyFormatter.format(value).replace(/,/g, ".");
}

// 2049 -> 2049, 75.5 -> 75.5
export function formatPlain(value: number) {
  return plainFormatter.format(value);
}

// 4623250 -> 4,623,250 (the bid stepper)
export function formatBidAmount(value: number) {
  return bidFormatter.format(value);
}

// "منذ 5 دقائق"
export function formatTimeAgo(isoDate: string, now = Date.now()) {
  const minutes = Math.max(1, Math.floor((now - new Date(isoDate).getTime()) / 60_000));

  if (minutes < 60) {
    if (minutes === 1) return "منذ دقيقة";
    if (minutes === 2) return "منذ دقيقتين";
    return minutes <= 10 ? `منذ ${minutes} دقائق` : `منذ ${minutes} دقيقة`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    if (hours === 1) return "منذ ساعة";
    if (hours === 2) return "منذ ساعتين";
    return hours <= 10 ? `منذ ${hours} ساعات` : `منذ ${hours} ساعة`;
  }

  const days = Math.floor(hours / 24);
  if (days === 1) return "منذ يوم";
  if (days === 2) return "منذ يومين";
  return days <= 10 ? `منذ ${days} أيام` : `منذ ${days} يومًا`;
}
