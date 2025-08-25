export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errorCode?: string;
}

export interface PreSignedUrlResDto {
  url: string;
  method: string;
  preSignedUrl: string;
  key: string;
  contentType: string;
}

export enum SortOrder {
  ASC = "ASC",
  DESC = "DESC"
}