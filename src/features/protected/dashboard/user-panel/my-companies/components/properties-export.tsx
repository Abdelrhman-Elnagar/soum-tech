"use client";

import { ExportButtons } from "@/features/protected/dashboard/shared/components/export-buttons";

import { exportCompanyProperties } from "../services/companies.service";

export function PropertiesExport({ companyId }: { companyId: string }) {
  return <ExportButtons onExport={(format) => exportCompanyProperties(companyId, format)} />;
}
