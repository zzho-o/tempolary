import { SortOrder } from "@/api/dto/common";


export type PopupResDto = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  isUsed: boolean | string;
};

export type PopupFileResDto = {
  fileKey: string;
  fileUrl: string;
};

export type PopupDetailResDto = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  isUsed: boolean | string;
  openType: PopupOpenType;
  closeType: PopupCloseType;
  type: PopupType;
  file?: PopupFileResDto;
  startDate?: Date;
  endDate?: Date;
};

export type PopupSearchReqDto = {
  limit?: number;
  page?: number;
  keyword?: string;
  sortOrder?: SortOrder;
  sortType?: 'CREATED_AT';
};

export type PopupCreateReqDto = {
  title: string;
  content?: string;
  startDate?: Date;
  endDate?: Date;
  openType: PopupOpenType;
  closeType: PopupCloseType;
  type: PopupType;
  fileKey?: string;
};

export enum PopupOpenType {
  PERIOD = "PERIOD",
  ALWAYS = "ALWAYS",
  NEVER = "NEVER"
}

export enum PopupCloseType {
  ONE_DAY = "ONE_DAY",
  FOREVER = "FOREVER",
  NONE = "NONE"
}

export enum PopupType {
  IMAGE = "IMAGE",
  EDITOR = "EDITOR"
}