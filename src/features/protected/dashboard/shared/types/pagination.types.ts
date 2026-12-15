export type PaginatedResult<T> = {
  items: T[];
  page: number;
  pageCount: number;
  total: number;
};