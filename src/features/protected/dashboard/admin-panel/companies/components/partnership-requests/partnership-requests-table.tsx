"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";

import {
  assignRequestSupervisor,
  updatePartnershipRequestStatus,
} from "../../services/partnership-admin.service";
import { partnershipRequestHref } from "../../utils/companies-search-params";
import {
  formatRequestDate,
  requestStatusConfig,
} from "../../utils/partnership-format";

import { PartnershipRequestMenu } from "./partnership-request-actions";
import { SupervisorSelect } from "./supervisor-select";

import type {
  PartnershipRequest,
  Supervisor,
} from "../../types/partnership-request.types";

type PartnershipRequestsTableProps = {
  requests: PartnershipRequest[];
  supervisors: Supervisor[];
};

const th = "px-4 py-3 text-start text-xs font-medium text-gray-500";
const td = "px-4 py-3 text-sm text-[#101D3A]";

export function PartnershipRequestsTable({
  requests,
  supervisors,
}: PartnershipRequestsTableProps) {
  const [rows, setRows] = useState(requests);

  const patchRow = (id: string, changes: Partial<PartnershipRequest>) =>
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...changes } : row)),
    );

  const handleStatus = async (id: string, status: "accepted" | "rejected") => {
    const response = await updatePartnershipRequestStatus(id, status);
    if (response.success) patchRow(id, { status });
  };

  const handleSupervisor = async (id: string, supervisorId: string) => {
    patchRow(id, { supervisorId });
    await assignRequestSupervisor(id, supervisorId);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[960px] border-collapse">
        <thead className="border-y border-gray-200 bg-gray-50">
          <tr>
            <th className={`${th} ps-6`}>اسم الشركة</th>
            <th className={th}>اسم المرسل</th>
            <th className={th}>المشرف على الطلب</th>
            <th className={th}>تاريخ ارسال الطلب</th>
            <th className={th}>حالة الطلب</th>
            <th className={th}>مسجل في سومتك</th>
            <th className={`${th} pe-6`}>العمليات</th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={7} className="py-12 text-center text-sm text-gray-400">
                لا توجد طلبات شراكة حاليًا
              </td>
            </tr>
          )}

          {rows.map((row) => {
            const status = requestStatusConfig[row.status];

            return (
              <tr key={row.id} className="border-b border-gray-100 last:border-b-0">
                <td className={`${td} ps-6`}>
                  <Link
                    href={partnershipRequestHref(row.id)}
                    className="font-medium text-[#1D8FE1] underline underline-offset-2 hover:opacity-80"
                  >
                    {row.companyName}
                  </Link>
                </td>

                <td className={td}>{row.senderName}</td>

                <td className={td}>
                  <SupervisorSelect
                    supervisors={supervisors}
                    value={row.supervisorId}
                    onChange={(supervisorId) =>
                      handleSupervisor(row.id, supervisorId)
                    }
                  />
                </td>

                <td className={td}>
                  <span dir="ltr">{formatRequestDate(row.submittedAt)}</span>
                </td>

                <td className={td}>
                  <span
                    className={`inline-flex items-center gap-2 ${status.textClass}`}
                  >
                    <span className={`size-2 rounded-full ${status.dotClass}`} />
                    {status.label}
                  </span>
                </td>

                <td className={td}>
                  {row.registeredInSoumtech ? (
                    <span className="inline-flex items-center gap-2 text-[#22A447]">
                      <span className="flex size-4 items-center justify-center rounded-full bg-[#22A447] text-white">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      نعم
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-[#F04438]">
                      <span className="flex size-4 items-center justify-center rounded-full bg-[#F04438] text-white">
                        <X size={11} strokeWidth={3} />
                      </span>
                      لا
                    </span>
                  )}
                </td>

                <td className={`${td} pe-6`}>
                  <PartnershipRequestMenu
                    status={row.status}
                    onAccept={() => handleStatus(row.id, "accepted")}
                    onReject={() => handleStatus(row.id, "rejected")}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}