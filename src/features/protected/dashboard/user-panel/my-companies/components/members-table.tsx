"use client";

import { useState, type ReactNode } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { deleteMember, saveMember } from "../services/companies.service";

import { DeleteConfirmModal } from "./delete-confirm-modal";
import { MemberFormModal, roleLabels } from "./member-form-modal";

import type { CompanyMember, MemberFormValues } from "../types/companies.types";

const th = "px-4 py-3 text-start text-xs font-medium text-gray-600";
const td = "px-4 py-5 text-sm text-[#101D3A]";

type ModalState =
  | { type: "form"; member?: CompanyMember }
  | { type: "delete"; member: CompanyMember }
  | null;

export function MembersTable({
  companyId,
  members,
  children,
}: {
  companyId: string;
  members: CompanyMember[];
  /** the server-rendered pagination */
  children: ReactNode;
}) {
  const [rows, setRows] = useState(members);
  const [modal, setModal] = useState<ModalState>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (request: () => Promise<{ success: boolean }>, onSuccess: () => void) => {
    setIsSubmitting(true);
    try {
      if ((await request()).success) {
        onSuccess();
        setModal(null);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSave = (values: MemberFormValues, member?: CompanyMember) =>
    submit(
      () => saveMember({ companyId, memberId: member?.id, values }),
      () =>
        setRows((prev) =>
          member
            ? prev.map((row) => (row.id === member.id ? { ...row, ...values } : row))
            : [...prev, { id: `new-${Date.now()}`, ...values }],
        ),
    );

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
        <h2 className="text-lg font-bold text-[#101D3A]">الأعضاء</h2>
        <button type="button" onClick={() => setModal({ type: "form" })}
          className="inline-flex h-12 items-center gap-3 rounded-lg bg-[#EEA820] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90">
          <Plus size={20} />
          إضافة مستخدم
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse">
          <thead className="bg-gray-100/70">
            <tr>
              <th className={`${th} ps-6`}>اسم المستخدم</th>
              <th className={th}>البريد الالكتروني</th>
              <th className={th}>رقم الجوال</th>
              <th className={th}>الصلاحيات</th>
              <th className={`${th} pe-6`}><span className="sr-only">العمليات</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td colSpan={5} className="py-12 text-center text-sm text-gray-500">لا يوجد أعضاء بعد</td></tr>
            )}
            {rows.map((member) => (
              <tr key={member.id} className="border-b border-gray-100 last:border-b-0">
                <td className={`${td} ps-6`}>{member.name}</td>
                <td className={td}>{member.email}</td>
                <td className={td}><span dir="ltr">{member.phone}</span></td>
                <td className={td}>{roleLabels[member.role]}</td>
                <td className={`${td} pe-6`}>
                  <div className="flex justify-end gap-2">
                    <button type="button" aria-label={`تعديل ${member.name}`}
                      onClick={() => setModal({ type: "form", member })}
                      className="flex size-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100">
                      <Pencil size={18} />
                    </button>
                    <button type="button" aria-label={`حذف ${member.name}`}
                      onClick={() => setModal({ type: "delete", member })}
                      className="flex size-9 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {children}

      {modal?.type === "form" && (
        <MemberFormModal member={modal.member} isLoading={isSubmitting}
          onCancel={() => setModal(null)} onSubmit={(values) => handleSave(values, modal.member)} />
      )}

      {modal?.type === "delete" && (
        <DeleteConfirmModal title="حذف المستخدم" message={`هل أنت متأكد من حذف ${modal.member.name}؟`}
          isLoading={isSubmitting} onCancel={() => setModal(null)}
          onConfirm={() =>
            submit(
              () => deleteMember(companyId, modal.member.id),
              () => setRows((prev) => prev.filter((row) => row.id !== modal.member.id)),
            )
          } />
      )}
    </section>
  );
}
