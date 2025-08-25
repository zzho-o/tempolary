import * as T from "./type";

export type TExample = {
  user: Array<{ type: string; user: T.TExampleType }>;
};

export interface PaginationResDto<T> {
  items: T[];
  meta: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemCount: number;
    itemPerPage: number;
  };
}

export interface PaginationReqDto {
  limit?: number;
  page?: number;
}

export interface CursorPaginationReqDto {
  cursorId: number;
  cursorSize: number;
}

export interface CursorPaginationResDto<T> {
  rawData: T[];
  metaData: {
    cursorSize: number;
    total: number;
    itemCount: number;
    hasNextPage: boolean;
  };
}