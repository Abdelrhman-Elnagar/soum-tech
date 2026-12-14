
import Link from "next/link";

type AssetsPaginationProps = {
  auctionId: string;
  currentPage: number;
  totalPages: number;
};

export function AssetsPagination({
  auctionId,
  currentPage,
  totalPages,
}: AssetsPaginationProps) {
  if (totalPages <= 1) return null;

  const basePath = `/auctions/${auctionId}/assets`;

  return (
    <nav
      aria-label="التنقل بين صفحات الأصول"
      className="mt-8 flex items-center justify-center gap-2"
    >
      {currentPage > 1 ? (
        <Link
          href={`${basePath}?page=${currentPage - 1}`}
          className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
        >
          السابق
        </Link>
      ) : (
        <span className="rounded-lg border px-4 py-2 text-sm text-gray-300">
          السابق
        </span>
      )}

      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <Link
            key={page}
            href={`${basePath}?page=${page}`}
            aria-current={currentPage === page ? "page" : undefined}
            className={`flex size-9 items-center justify-center rounded-lg text-sm ${
              currentPage === page
                ? "bg-[#101D3A] text-white"
                : "border text-gray-600 hover:bg-gray-50"
            }`}
          >
            {page}
          </Link>
        ),
      )}

      {currentPage < totalPages ? (
        <Link
          href={`${basePath}?page=${currentPage + 1}`}
          className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
        >
          التالي
        </Link>
      ) : (
        <span className="rounded-lg border px-4 py-2 text-sm text-gray-300">
          التالي
        </span>
      )}
    </nav>
  );
}
