export type Company = {
  id: string;
  name: string;
  ownerName: string;
  phone: string;
  email: string;
  commercialRegisterNumber: string;
};

export type CompaniesFilters = {
  name: string;
  phone: string;
  email: string;
  commercialRegister: string;
};

export type PaginatedResult<T> = {
  items: T[];
  page: number;
  pageCount: number;
  total: number;
};