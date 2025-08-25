export type NoticeResDto = {
  id: number;
  title: string;
  categoryName: string;
  createdBy: string;
  roleName: string;
  createdAt: string;
  viewCount: number;
  hasFile: boolean;
  pinned: boolean;
};

export type NoticeDetailDto = {
  id: number;
  title: string;
  content: string;
  allowComment: boolean;
  pinned: boolean;
  createdAt: string;
  viewCount: number;
  createdBy: string;
  roleName: string;
  files: {
    fileExt: string;
    fileId: number;
    fileKey: string;
    fileMimetype: string;
    fileName: string;
    fileSize: number;
  }[];
  prevId: number | null;
  nextId: number | null;
  categoryId: number;
  categoryName: string;
};

export type CreateNoticeReqDto = {
  title: string;
  content?: string;
  categoryId: number;
  pinned: boolean;
  allowComment: boolean;
  fileKeys: string[];
};

export type CreateCommentReqDto = {
  content: string;
  anonymous?: boolean;
  isSecret?: boolean;
};

export type CommentResDto = {
  id: number;
  content: string;
  writerName: string;
  anonymous: boolean;
  isSecret: boolean;
  createdAt: string;
  childComments?: CommentResDto[];
};