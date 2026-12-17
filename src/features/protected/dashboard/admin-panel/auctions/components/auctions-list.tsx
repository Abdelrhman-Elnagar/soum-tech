"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";

import { ExportButtons } from "@/features/protected/dashboard/shared/components/export-buttons";

import {
  cancelInfathFollow,
  deleteAuction,
  exportAuctionReport,
  exportAuctions,
  reinsureAuction,
  updateAuctionMap,
} from "../services/auctions-admin.service";
import {
  auctionStatusConfig,
  formatAuctionNumber,
  type AuctionAction,
} from "../utils/auction-format";
import { AUCTIONS_BASE_PATH } from "../utils/auctions-search-params";

import { AuctionActionsMenu } from "./auction-actions-menu";
import { ConfirmModal } from "./confirm-modal";
import { EditMapModal } from "./edit-map-modal";
import { ReinsureModal } from "./reinsure-modal";

import type { Auction, AuctionMapInput } from "../types/auction.types";

type AuctionsListProps = {
  auctions: Auction[];
  total: number;
  /** the server-rendered pagination */
  children: ReactNode;
};

type ModalState = {
  type: "delete" | "reinsure" | "cancel-infath" | "edit-map";
  auction: Auction;
} | null;

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";

export function AuctionsList({ auctions, total, children }: AuctionsListProps) {
  const [rows, setRows] = useState(auctions);
  const [totalCount, setTotalCount] = useState(total);
  const [modal, setModal] = useState<ModalState>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAction = (
    action: Exclude<AuctionAction, "edit-data">,
    auction: Auction,
  ) => {
    switch (action) {
      case "delete":
        return setModal({ type: "delete", auction });
      case "reinsure":
        return setModal({ type: "reinsure", auction });
      case "edit-infath":
        return setModal({ type: "cancel-infath", auction });
      case "edit-map":
        return setModal({ type: "edit-map", auction });
      case "export-report":
        return void exportAuctionReport(auction.id);
    }
  };

  // Runs a request with the shared loading flag and closes the modal on success.
  const submit = async (
    request: () => Promise<{ success: boolean }>,
    onSuccess?: () => void,
  ) => {
    setIsSubmitting(true);
    try {
      const response = await request();

      if (response.success) {
        onSuccess?.();
        setModal(null);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = (id: string) =>
    submit(
      () => deleteAuction(id),
      () => {
        setRows((prev) => prev.filter((row) => row.id !== id));
        setTotalCount((prev) => Math.max(0, prev - 1));
      },
    );

  const handleCancelInfath = (id: string) =>
    submit(
      () => cancelInfathFollow(id),
      () =>
        setRows((prev) =>
          prev.map((row) =>
            row.id === id ? { ...row, followsInfath: false } : row,
          ),
        ),
    );

  const handleEditMap = (id: string, input: AuctionMapInput) =>
    submit(() => updateAuctionMap(id, input));

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex items-center justify-between gap-4 px-6 py-5">
        <h2 className="text-lg font-bold text-[#101D3A]">
          اجمالي عدد العقارات{" "}
          <span className="text-[#E5482D]">
            ({totalCount.toLocaleString("en-US")})
          </span>
        </h2>

        <ExportButtons onExport={(format) => exportAuctions(format)} />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] border-collapse">
          <thead className="bg-gray-100/70">
            <tr>
              <th className={`${th} ps-6`}>رقم الصفقة</th>
              <th className={th}>الاسم</th>
              <th className={th}>المالك</th>
              <th className={th}>سعر السوم الحالي</th>
              <th className={th}>عدد الاصول</th>
              <th className={th}>الوقت المتبقي</th>
              <th className={th}>تابع لإنفاذ</th>
              <th className={th}>الحالة</th>
              <th className={`${th} pe-6`}>
                <span className="sr-only">العمليات</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={9} className="py-12 text-center text-sm text-gray-400">
                  لا توجد مزادات حاليًا
                </td>
              </tr>
            )}

            {rows.map((auction) => {
              const status = auctionStatusConfig[auction.status];

              return (
                <tr key={auction.id} className="border-b border-gray-100 last:border-b-0">
                  <td className={`${td} ps-6`}>{auction.dealNumber}</td>
                  <td className={td}>
                    <Link
                      href={`${AUCTIONS_BASE_PATH}/${auction.id}`}
                      className="hover:text-[#E5482D] hover:underline"
                    >
                      {auction.name}
                    </Link>
                  </td>
                  <td className={td}>{auction.owner}</td>
                  <td className={td}>
                    <span dir="ltr">{formatAuctionNumber(auction.currentBid)}</span>
                  </td>
                  <td className={td}>{auction.assetsCount}</td>
                  <td className={td}>
                    {auction.remainingTime ? (
                      <span dir="ltr">{auction.remainingTime}</span>
                    ) : (
                      "لم يبدأ"
                    )}
                  </td>
                  <td className={td}>{auction.followsInfath ? "تابع" : "غير تابع"}</td>
                  <td className={td}>
                    <span
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ${status.badgeClass}`}
                    >
                      <span className={`size-1.5 rounded-full ${status.dotClass}`} />
                      {status.label}
                    </span>
                  </td>
                  <td className={`${td} pe-6`}>
                    <AuctionActionsMenu
                      auction={auction}
                      onAction={(action) => handleAction(action, auction)}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {children}

      {/* Rendered only while open, so each opening starts with a clean state */}
      {modal?.type === "delete" && (
        <ConfirmModal
          key={modal.auction.id}
          title="حذف العقار"
          message="هل انت متاكد من حذف العقار ؟"
          confirmLabel="حذف"
          loadingLabel="جاري الحذف..."
          isLoading={isSubmitting}
          onConfirm={() => handleDelete(modal.auction.id)}
          onCancel={() => setModal(null)}
        />
      )}

      {modal?.type === "cancel-infath" && (
        <ConfirmModal
          key={modal.auction.id}
          title="تعديل انفاذ"
          message="إلغاء متابعة انفاذ"
          confirmLabel="موافق"
          loadingLabel="جاري الحفظ..."
          isLoading={isSubmitting}
          onConfirm={() => handleCancelInfath(modal.auction.id)}
          onCancel={() => setModal(null)}
        />
      )}

      {modal?.type === "reinsure" && (
        <ReinsureModal
          key={modal.auction.id}
          auction={modal.auction}
          isLoading={isSubmitting}
          onConfirm={() => submit(() => reinsureAuction(modal.auction.id))}
          onCancel={() => setModal(null)}
        />
      )}

      {modal?.type === "edit-map" && (
        <EditMapModal
          key={modal.auction.id}
          isLoading={isSubmitting}
          onConfirm={(input) => handleEditMap(modal.auction.id, input)}
          onCancel={() => setModal(null)}
        />
      )}
    </section>
  );
}
