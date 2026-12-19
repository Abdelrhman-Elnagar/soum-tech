"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";

import {
  DashboardModal,
  DashboardModalActions,
} from "../../../shared/components/dashboard-modal";
import { ExportButtons } from "../../../../../features/protected/dashboard/shared/components/export-buttonsboard/shared/components/export-buttons";
import {
  acceptAuctionResult,
  documentAuction,
  exportMyAuctions,
  importMyProperties,
  reAuction,
  rejectAuctionResult,
} from "../services/my-auctions.service";
import { formatRemainingTime, myAuctionStatusConfig } from "../utils/my-auctions-format";
import { buildNewAuctionHref } from "../utils/my-auctions-search-params";

import { AddAuctionModal } from "./add-auction-modal";
import { AuctionRowActions } from "./auction-row-actions";

import type {
  MyAuction,
  MyAuctionAction,
  MyAuctionStatus,
  MyAuctionsTab,
} from "../types/my-auctions.types";

type MyAuctionsTableProps = {
  tab: MyAuctionsTab;
  auctions: MyAuction[];
  /** total of the open tab (not only this page) */
  total: number;
  auctionNames: string[];
  /** the server-rendered pagination */
  children: ReactNode;
};

type RowAction = Exclude<MyAuctionAction, "edit">;

type ModalState =
  | { type: "add" }
  | { type: RowAction; auction: MyAuction }
  | null;

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";

const titles: Record<MyAuctionsTab, string> = {
  mine: "اجمالي عقاراتي",
  companies: "اجمالي عقارات الشركات",
};

/** What each confirm modal says, which request it sends and the status the row gets after it. */
const confirmConfig: Record<
  Exclude<RowAction, "view-rejection">,
  {
    title: string;
    message: string;
    confirmLabel: string;
    loadingLabel: string;
    request: (id: string) => Promise<{ success: boolean }>;
    nextStatus: MyAuctionStatus;
  }
> = {
  "accept-result": {
    title: "اعتماد نتيجة المزاد",
    message: "هل انت متاكد من اعتماد نتيجة المزاد ؟",
    confirmLabel: "اعتماد",
    loadingLabel: "جاري الاعتماد...",
    request: acceptAuctionResult,
    nextStatus: "approved",
  },
  "reject-result": {
    title: "رفض نتيجة المزاد",
    message: "هل انت متاكد من رفض نتيجة المزاد ؟",
    confirmLabel: "رفض",
    loadingLabel: "جاري الرفض...",
    request: rejectAuctionResult,
    nextStatus: "rejected",
  },
  "re-auction": {
    title: "إعادة طرح المزاد",
    message: "هل تريد إعادة طرح المزاد ؟",
    confirmLabel: "إعادة طرح",
    loadingLabel: "جاري إعادة الطرح...",
    request: reAuction,
    nextStatus: "awaiting-approval",
  },
  document: {
    title: "توثيق العقار",
    message: "هل تريد توثيق العقار ؟",
    confirmLabel: "توثيق",
    loadingLabel: "جاري التوثيق...",
    request: documentAuction,
    nextStatus: "awaiting-approval",
  },
};

export function MyAuctionsTable({
  tab,
  auctions,
  total,
  auctionNames,
  children,
}: MyAuctionsTableProps) {
  const router = useRouter();

  const [rows, setRows] = useState(auctions);
  const [modal, setModal] = useState<ModalState>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Runs a request with the shared loading flag and closes the modal on success.
  const submit = async (request: () => Promise<{ success: boolean }>, onSuccess?: () => void) => {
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

  const handleConfirm = (action: Exclude<RowAction, "view-rejection">, auction: MyAuction) => {
    const { request, nextStatus } = confirmConfig[action];

    return submit(
      () => request(auction.id),
      () =>
        setRows((prev) =>
          prev.map((row) => (row.id === auction.id ? { ...row, status: nextStatus } : row)),
        ),
    );
  };

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
        <h2 className="text-lg font-bold text-[#101D3A]">
          {titles[tab]} <span className="text-[#E5482D]">({total.toLocaleString("en-US")})</span>
        </h2>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setModal({ type: "add" })}
            className="inline-flex h-12 items-center gap-3 rounded-lg bg-[#EEA820] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            اضافة مزاد
            <Plus size={20} />
          </button>

          <ExportButtons onExport={(format) => exportMyAuctions(tab, format)} />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse">
          <thead className="bg-gray-100/70">
            <tr>
              <th className={`${th} ps-6`}>رقم المزاد</th>
              <th className={th}>اسم المزاد</th>
              <th className={th}>عدد الاصول</th>
              <th className={th}>الوقت المتبقي</th>
              <th className={th}>الحالة</th>
              <th className={`${th} pe-6`}>
                <span className="sr-only">العمليات</span>
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="py-12 text-center text-sm text-gray-400">
                  لا توجد مزادات حاليًا
                </td>
              </tr>
            )}

            {rows.map((auction) => {
              const status = myAuctionStatusConfig[auction.status];

              return (
                <tr key={auction.id} className="border-b border-gray-100 last:border-b-0">
                  <td className={`${td} ps-6`}>{auction.number}</td>
                  <td className={td}>{auction.name}</td>
                  <td className={td}>{auction.assetsCount}</td>
                  <td className={td}>
                    {auction.remainingTime ? (
                      <span dir="ltr">{formatRemainingTime(auction.remainingTime)}</span>
                    ) : (
                      formatRemainingTime(null)
                    )}
                  </td>
                  <td className={td}>
                    <span
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ${status.badgeClass}`}
                    >
                      <span className={`size-1.5 rounded-full ${status.dotClass}`} />
                      {status.label}
                    </span>
                  </td>
                  <td className={`${td} pe-6`}>
                    <AuctionRowActions
                      auction={auction}
                      onAction={(action) => setModal({ type: action, auction })}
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
      {modal?.type === "add" && (
        <AddAuctionModal
          auctionNames={auctionNames}
          isLoading={isSubmitting}
          onCancel={() => setModal(null)}
          onSingle={(selection) => router.push(buildNewAuctionHref(selection))}
          onMultiple={(input) =>
            submit(
              () => importMyProperties(input),
              () => router.refresh(),
            )
          }
        />
      )}

      {modal && modal.type !== "add" && modal.type !== "view-rejection" && (
        <DashboardModal
          key={modal.auction.id}
          titleId="my-auction-confirm-title"
          title={confirmConfig[modal.type].title}
          isLoading={isSubmitting}
          onCancel={() => setModal(null)}
        >
          <p className="mt-14 text-center text-2xl font-bold leading-snug text-brand-navy">
            {confirmConfig[modal.type].message}
          </p>

          <DashboardModalActions
            confirmLabel={confirmConfig[modal.type].confirmLabel}
            loadingLabel={confirmConfig[modal.type].loadingLabel}
            isLoading={isSubmitting}
            onConfirm={() =>
              handleConfirm(modal.type as Exclude<RowAction, "view-rejection">, modal.auction)
            }
            onCancel={() => setModal(null)}
            className="mt-14"
          />
        </DashboardModal>
      )}

      {modal?.type === "view-rejection" && (
        <DashboardModal
          key={modal.auction.id}
          titleId="my-auction-rejection-title"
          title="سبب الرفض"
          isLoading={false}
          onCancel={() => setModal(null)}
        >
          <p className="mt-10 text-center text-base leading-8 text-[#101D3A]">
            {modal.auction.rejectionReason ?? "لم يتم تحديد سبب للرفض."}
          </p>

          <button
            type="button"
            onClick={() => setModal(null)}
            className="mt-10 h-12 w-full rounded-lg border border-gray-300 bg-white text-sm text-gray-500 transition-colors hover:bg-gray-50"
          >
            إغلاق
          </button>
        </DashboardModal>
      )}
    </section>
  );
}
