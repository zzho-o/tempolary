export type NoticeCategoryResDto = {
  id: string;
  name: string;
  isDeletable: boolean;
};

export type CreateNoticeCategoryReqDto = {
  name: string;
};