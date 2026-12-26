import { getCompanies } from "../services/companies.service";

import { CompaniesManager } from "./companies-manager";

export async function CompaniesPage() {
  return <CompaniesManager companies={await getCompanies()} />;
}
