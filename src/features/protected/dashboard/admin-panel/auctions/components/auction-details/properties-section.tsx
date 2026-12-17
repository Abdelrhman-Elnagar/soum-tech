"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Building2, Eye, Gavel, Pencil, Plus, Trash2 } from "lucide-react";

import { deleteProperty } from "../../services/auction-details-admin.service";
import { AUCTIONS_BASE_PATH } from "../../utils/auctions-search-params";
import {
  formatPropertyPrice,
  propertyBidStatusConfig,
} from "../../utils/property-format";
import { ConfirmModal } from "../confirm-modal";

import type { AuctionProperty } from "../../types/auction-details.types";

type PropertiesSectionProps = {
  auctionId: string;
  properties: AuctionProperty[];
  /** the server-rendered pagination */
  children: ReactNode;
};

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-4 text-sm text-[#101D3A]";
const iconAction =
  "rounded-lg p-1.5 text-gray-600 transition-colors hover:bg-gray-100 hover:text-[#101D3A]";

export function PropertiesSection({
  auctionId,
  properties,
  children,
}: PropertiesSectionProps) {
  const [rows, setRows] = useState(properties);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const basePath = `${AUCTIONS_BASE_PATH}/${auctionId}`;

  const handleDelete = async () => {
    if (!deletingId) return;

    setIsSubmitting(true);
    try {
      const response = await deleteProperty(auctionId, deletingId);

      if (response.success) {
        setRows((prev) => prev.filter((row) => row.id !== deletingId));
        setDeletingId(null);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex items-center justify-between gap-4 px-6 py-5">
        <h2 className="text-lg font-bold text-[#101D3A]">تفاصيل العقارات</h2>

        <Link
          href={`${basePath}/properties/new`}
          className="inline-flex h-11 items-center gap-3 rounded-lg bg-[#EEA820] px-6 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          اضافة عقار
          <Plus size={18} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse">
          <thead className="bg-gray-100/70">
            <tr>
              <th className={`${th} ps-6`}>الاسم</th>
              <th className={th}>رقم الطلب</th>
              <th className={th}>سعر السوم</th>
              <th className={th}>الوقت المتبقي</th>
              <th className={th}>حالة السوم</th>
              <th className={`${th} pe-6`}>
                <span className="sr-only">العمليات</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="py-12 text-center text-sm text-gray-400">
                  لا توجد عقارات في هذا المزاد
                </td>
              </tr>
            )}

            {rows.map((property) => {
              const status = propertyBidStatusConfig[property.bidStatus];
              const isEnded = property.bidStatus === "ended";

              return (
                <tr key={property.id} className="border-b border-gray-100 last:border-b-0">
                  <td className={`${td} ps-6`}>
                    <div className="flex items-center gap-3">
                      {/* TODO: show the property image from the API */}
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                        <Building2 size={20} />
                      </span>

                      <div>
                        <p className="font-medium">{property.name}</p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          <span dir="ltr">{property.area}</span> م²
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className={td}>
                    <span dir="ltr">{property.requestNumber}</span>
                  </td>
                  <td className={td}>
                    <span dir="ltr">{formatPropertyPrice(property.currentPrice)}</span>{" "}
                    ر.س
                  </td>
                  <td className={td}>
                    <span dir="ltr">{property.remainingTime}</span>
                  </td>
                  <td className={td}>
                    <span
                      className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium ${status.badgeClass}`}
                    >
                      <span className={`size-1.5 rounded-full ${status.dotClass}`} />
                      {status.label}
                    </span>
                  </td>
                  <td className={`${td} pe-6`}>
                    <div className="flex items-center gap-2">
                      {isEnded ? (
                        <>
                          {/* TODO: confirm where "المزايدات" of a property should go */}
                          <Link
                            href="/admin-portal/bids"
                            aria-label="المزايدات"
                            className={iconAction}
                          >
                            <Gavel size={20} />
                          </Link>
                          <Link
                            href={`/auctions/${auctionId}/assets/${property.id}`}
                            aria-label="عرض العقار"
                            className={iconAction}
                          >
                            <Eye size={20} />
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link
                            href={`${basePath}/properties/${property.id}/edit`}
                            aria-label="تعديل العقار"
                            className={iconAction}
                          >
                            <Pencil size={20} />
                          </Link>
                          <button
                            type="button"
                            aria-label="حذف العقار"
                            onClick={() => setDeletingId(property.id)}
                            className={iconAction}
                          >
                            <Trash2 size={20} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {children}

      {deletingId && (
        <ConfirmModal
          key={deletingId}
          title="حذف العقار"
          message="هل انت متاكد من حذف العقار ؟"
          confirmLabel="حذف"
          loadingLabel="جاري الحذف..."
          isLoading={isSubmitting}
          onConfirm={handleDelete}
          onCancel={() => setDeletingId(null)}
        />
      )}
    </section>
  );
}
