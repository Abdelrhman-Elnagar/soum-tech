"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";

import { deleteCompany, saveCompany } from "../services/companies.service";
import { buildCompanyHref } from "../utils/companies-search-params";

import { CompanyFormModal } from "./company-form-modal";
import { DeleteConfirmModal } from "./delete-confirm-modal";

import type { Company, CompanyFormValues } from "../types/companies.types";

type ModalState = { type: "form"; company?: Company } | { type: "delete"; company: Company } | null;

export function CompaniesManager({ companies }: { companies: Company[] }) {
  const [rows, setRows] = useState(companies);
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

  const handleSave = (values: CompanyFormValues, company?: Company) =>
    submit(
      () => saveCompany({ id: company?.id, values }),
      () => {
        const { logo, ...fields } = values;
        const next: Company = {
          ...company,
          ...fields,
          id: company?.id ?? `new-${Date.now()}`,
          logo: logo ? URL.createObjectURL(logo) : company!.logo,
        };
        setRows((prev) =>
          company ? prev.map((row) => (row.id === company.id ? next : row)) : [next, ...prev],
        );
      },
    );

  return (
    <div className="space-y-8">
      <button type="button" onClick={() => setModal({ type: "form" })}
        className="inline-flex h-12 items-center gap-3 rounded-lg bg-[#EEA820] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90">
        <Plus size={20} />
        إضافة شركة جديدة
      </button>

      {rows.length === 0 && (
        <p className="py-16 text-center text-sm text-gray-500">لا توجد شركات بعد. أضف شركتك الأولى.</p>
      )}

      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((company) => {
          const summary = (
            <>
              <span className="relative block aspect-[2/1] overflow-hidden rounded-xl bg-gray-100">
                <Image src={company.logo} alt="" fill unoptimized={typeof company.logo === "string"}
                  sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
              </span>
              <span className="mt-4 block truncate text-lg font-bold text-[#101D3A]">{company.name}</span>
            </>
          );

          return (
            <li key={company.id} className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_14px_rgba(16,29,58,0.08)]">
              {/* a company added now exists only in this screen until the API is ready */}
              {company.id.startsWith("new-") ? (
                <div className="p-4">{summary}</div>
              ) : (
                <Link href={buildCompanyHref(company.id)} className="block p-4">{summary}</Link>
              )}

              <div className="grid grid-cols-2 divide-x divide-x-reverse divide-gray-100 border-t border-gray-100">
                <button type="button" onClick={() => setModal({ type: "form", company })}
                  className="flex h-16 items-center justify-center gap-2 text-sm font-semibold text-[#1F5BE0] hover:bg-blue-50">
                  <Pencil size={18} />
                  تعديل
                </button>
                <button type="button" onClick={() => setModal({ type: "delete", company })}
                  className="flex h-16 items-center justify-center gap-2 text-sm font-semibold text-[#E5372E] hover:bg-red-50">
                  <Trash2 size={18} />
                  حذف
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {modal?.type === "form" && (
        <CompanyFormModal company={modal.company} isLoading={isSubmitting}
          onCancel={() => setModal(null)} onSubmit={(values) => handleSave(values, modal.company)} />
      )}

      {modal?.type === "delete" && (
        <DeleteConfirmModal title="حذف الشركة" message={`هل أنت متأكد من حذف ${modal.company.name}؟`}
          isLoading={isSubmitting} onCancel={() => setModal(null)}
          onConfirm={() =>
            submit(
              () => deleteCompany(modal.company.id),
              () => setRows((prev) => prev.filter((row) => row.id !== modal.company.id)),
            )
          } />
      )}
    </div>
  );
}
