import {
  getCompanies,
  getCompaniesTabCounts,
  getPartnershipRequests,
  getSupervisors,
} from "../../services/partnership-admin.service";
import {
  buildCompaniesHref,
  parseCompaniesSearchParams,
  type RawSearchParams,
} from "../../utils/companies-search-params";

import { CompaniesFilters } from "./companies-filters";
import { CompaniesPagination } from "./companies-pagination";
import { CompaniesTable } from "./companies-table";
import { CompaniesTabs } from "./companies-tabs";
import { PartnershipRequestsTable } from "../partnership-requests/partnership-requests-table";

type CompaniesPageProps = {
  searchParams: RawSearchParams;
};

export async function CompaniesPage({ searchParams }: CompaniesPageProps) {
  const query = parseCompaniesSearchParams(searchParams);
  const counts = await getCompaniesTabCounts();

  const isRequestsTab = query.tab === "requests";

  const [requests, supervisors, companies] = await Promise.all([
    isRequestsTab ? getPartnershipRequests({ page: query.page }) : null,
    isRequestsTab ? getSupervisors() : null,
    isRequestsTab
      ? null
      : getCompanies({ page: query.page, filters: query.filters }),
  ]);

  const pagination = requests ?? companies;

  return (
    <>
      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <h2 className="px-6 pt-6 pb-5 text-lg font-bold text-[#101D3A]">
          الشركات
        </h2>

        <CompaniesTabs activeTab={query.tab} counts={counts} />

        {requests && supervisors ? (
          // key remounts the table on page change so its local state resets
          <PartnershipRequestsTable
            key={requests.page}
            requests={requests.items}
            supervisors={supervisors}
          />
        ) : (
          companies && (
            <>
              <CompaniesFilters filters={query.filters} />
              <CompaniesTable companies={companies.items} />
            </>
          )
        )}
      </section>

      {pagination && (
        <CompaniesPagination
          page={pagination.page}
          pageCount={pagination.pageCount}
          buildHref={(page) =>
            buildCompaniesHref({
              tab: query.tab,
              page,
              filters: query.filters,
            })
          }
        />
      )}
    </>
  );
}