import { API } from "../api";
import { ApiResponse, PreSignedUrlResDto } from "../dto/common/common";
import { PaginationResDto } from "../dto";
import { CommentResDto, CreateCommentReqDto, CreateNoticeReqDto, NoticeDetailDto, NoticeResDto } from "./dto/notice.dto";
import { NoticeCategoryResDto } from "./dto";

export const NOTICE_URL = "/notices";

export const noticeAPI = {
  // 기존 공지사항 목록 조회
  getNotice: async (
    limit: number,
    page: number,
    categoryIds?: string,
    keyword?: string,
    showOnlyMyPosts?: boolean,
    sortType?: string,
    orderType?: string
  ): Promise<PaginationResDto<NoticeResDto>> => {
    const url = `${NOTICE_URL}`;
    const res = await API.get<PaginationResDto<NoticeResDto>>(url, {
      params: {
        limit,
        page,
        categoryIds: categoryIds || undefined,
        keyword: keyword || undefined,
        showOnlyMyPosts: showOnlyMyPosts ?? undefined,
        sortType: sortType || undefined,
        orderType: orderType || undefined,
      },
    })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  // 공지사항 상세 조회
  getNoticeDetail: async (id: number): Promise<NoticeDetailDto> => {
    const url = `${NOTICE_URL}/${id}`;
    const res = await API.get<NoticeDetailDto>(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  // 공지사항 생성
  createNotice: async (notice: CreateNoticeReqDto): Promise<string> => {
    const url = `${NOTICE_URL}`;
    const res = await API.post<string>(url, notice)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  // 공지사항 수정
  updateNotice: async (id: number, notice: CreateNoticeReqDto): Promise<string> => {
    const url = `${NOTICE_URL}/${id}`;
    const res = await API.patch<string>(url, notice)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  // 공지사항 삭제
  deleteNotice: async (id: number): Promise<string> => {
    const url = `${NOTICE_URL}/${id}`;
    const res = await API.delete<string>(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  // pre-signed url 발급
  getPreSignedUrl: async (filename: string, contentType: string): Promise<PreSignedUrlResDto> => {
    const url = `${NOTICE_URL}/file/upload-url`;
    const res = await API.get<PreSignedUrlResDto>(url, {
      params: {
        filename: filename,
        contentType: contentType,
      },
    });
    return res.data;
  },

  // 파일 다운로드
  downloadFile: async (fileId: string): Promise<string> => {
    const url = `${NOTICE_URL}/file/download`;
    const res = await API.get<string>(url, {
      params: {
        fileid: fileId,
      },
    });
    return res.data;
  },

  getCommentList: async (id: number): Promise<CommentResDto[]> => {
    const url = `${NOTICE_URL}/${id}/comments`;
    const res = await API.get<CommentResDto[]>(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  // 공지사항 댓글 작성
  createComment: async (id: number, comment: CreateCommentReqDto): Promise<string> => {
    const url = `${NOTICE_URL}/${id}/comments`;
    const res = await API.post<string>(url, comment)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  // 대댓글 작성
  createReply: async (id: number, commentId: number, reply: CreateCommentReqDto): Promise<string> => {
    const url = `${NOTICE_URL}/${id}/comments/${commentId}`;
    const res = await API.post<string>(url, reply)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },
};

const NOTICE_CATEGORY_URL = "/notices-categories";

export const noticeCategoryAPI = {
  getNoticeCategory: async (): Promise<NoticeCategoryResDto[]> => {
    const url = `${NOTICE_CATEGORY_URL}`;
    const res = await API.get<NoticeCategoryResDto[]>(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  createNoticeCategory: async (name: string): Promise<NoticeCategoryResDto> => {
    const url = `${NOTICE_CATEGORY_URL}`;
    const res = await API.post<NoticeCategoryResDto>(url, { name })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  updateNoticeCategory: async (id: string, name: string): Promise<NoticeCategoryResDto> => {
    const url = `${NOTICE_CATEGORY_URL}/${id}`;
    const res = await API.patch<NoticeCategoryResDto>(url, { name })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });

    return res;
  },

  deleteNoticeCategory: async (deleteId: string, replaceId: string): Promise<ApiResponse<string>> => {
    const url = `${NOTICE_CATEGORY_URL}/${deleteId}/${replaceId}`;
    const res = await API.delete<string>(url)
      .then((res) => res)
      .catch((e) => {
        throw e;
      });

    return res;
  },
};