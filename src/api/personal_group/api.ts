import { API } from "../api";
import { PaginationResDto } from "../dto";
import { FileUploadPreSignedUrlResponseDto } from "../learning_journal/dto/learning_journal.dto";
import { InviteeResDto } from "../user/dto/user.dto";
import {
  PersonalGroupNoticeDetailDto,
  PersonalGroupNoticeDto,
  PersonalGroupListDto,
  PersonalGroupDetailDto,
  PersonalGroupHashtagDto,
  PersonalGroupNoticeListDto,
  CreatePersonalGroupNoticeDto,
  CreatePersonalGroupDto,
  EditPersonalGroupResponseDto,
  PersonalGroupNoticeCommentDto,
  CreatePersonalGroupNoticeCommentDto,
  CreatePersonalGroupNoticeCommentResponseDto,
  CreatePersonalGroupNoticeReplyResponseDto,
} from "./dto/personal_group.dto";

export const PERSONAL_GROUP_NOTICE_URL = "/personal-group-notices";
export const PERSONAL_GROUP_URL = "/personal-groups";

export const personalGroupAPI = {
  // 퍼스널 그룹 전체 목록 조회
  getPersonalGroups: async (
    page?: number,
    limit?: number,
    keyword?: string,
    showOnlyMyGroups?: boolean,
    sortType?: "createdAt" | "viewCount",
    orderType?: "ASC" | "DESC",
  ): Promise<PaginationResDto<PersonalGroupListDto>> => {
    try {
      const url = `${PERSONAL_GROUP_URL}`;
      const response = await API.get<PaginationResDto<PersonalGroupListDto>>(url, {
        params: {
          page: page || undefined,
          limit: limit || undefined,
          keyword: keyword || undefined,
          showOnlyMyGroups: showOnlyMyGroups ?? undefined,
          sortType: sortType || undefined,
          orderType: orderType || undefined,
        },
      });

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "퍼스널 그룹 목록 조회에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 목록 조회 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 목록 조회 중 오류가 발생했습니다.");
    }
  },

  // 퍼스널 그룹 상세 조회
  getPersonalGroupDetail: async (id: string | null): Promise<PersonalGroupDetailDto> => {
    try {
      const response = await API.get<PersonalGroupDetailDto>(`${PERSONAL_GROUP_URL}/${id}`);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "퍼스널 그룹 목록 조회에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 상세 조회 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 상세 조회 중 오류가 발생했습니다.");
    }
  },

  // 퍼스널 그룹 초대 가능한 목록 조회
  getPersonalGroupInvitees: async (personalGroupId: number, keyword: string, page?: number, limit?: number): Promise<PaginationResDto<InviteeResDto>> => {
    try {
      const response = await API.get<PaginationResDto<InviteeResDto>>(`${PERSONAL_GROUP_URL}/management/members/find`, {
        params: {
          page: page || undefined,
          limit: limit || undefined,
          personalGroupId: personalGroupId,
          keyword: keyword || undefined,
        },
      });

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "초대 가능한 멤버 목록 조회에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`초대 가능한 멤버 목록 조회 실패: ${error.message}`);
      }
      throw new Error("초대 가능한 멤버 목록 조회 중 오류가 발생했습니다.");
    }
  },

  // 퍼스널 그룹 사용 가능한 해시태그 조회
  getPersonalGroupHashtags: async (): Promise<PersonalGroupHashtagDto[]> => {
    try {
      const response = await API.get<PersonalGroupHashtagDto[]>(`${PERSONAL_GROUP_URL}/management/hashtag/all`);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "퍼스널 그룹 사용 가능한 해시태그 조회에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 사용 가능한 해시태그 조회 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 사용 가능한 해시태그 조회 중 오류가 발생했습니다.");
    }
  },

  // 퍼스널 그룹 공지사항 목록 조회
  getPersonalGroupNotice: async (
    limit: number,
    page: number,
    categoryIds?: string,
    keyword?: string,
    showOnlyMyPosts?: boolean,
    sortType?: string,
    orderType?: string,
  ): Promise<PaginationResDto<PersonalGroupNoticeDto>> => {
    try {
      const url = `${PERSONAL_GROUP_NOTICE_URL}`;
      const response = await API.get<PaginationResDto<PersonalGroupNoticeDto>>(url, {
        params: {
          limit,
          page,
          categoryIds: categoryIds || undefined,
          keyword: keyword || undefined,
          showOnlyMyPosts: showOnlyMyPosts ?? undefined,
          sortType: sortType || undefined,
          orderType: orderType || undefined,
        },
      });

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "퍼스널 그룹 공지사항 목록 조회에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 공지사항 목록 조회 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 공지사항 목록 조회 중 오류가 발생했습니다.");
    }
  },

  // 퍼스널 그룹 공지사항 상세 조회
  getNoticeDetail: async (personalGroupId: number, noticeId: number): Promise<PersonalGroupNoticeDetailDto> => {
    try {
      const url = `${PERSONAL_GROUP_NOTICE_URL}/${personalGroupId}/${noticeId}`;
      const response = await API.get<PersonalGroupNoticeDetailDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "퍼스널 그룹 공지사항 상세 조회에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 공지사항 상세 조회 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 공지사항 상세 조회 중 오류가 발생했습니다.");
    }
  },

  // 특정 퍼스널 그룹 내 공지사항 목록 조회
  getNoticeInPersonalGroup: async (
    personalGroupId: number,
    page: number,
    limit: number,
    keyword?: string,
    showOnlyMyPosts?: boolean,
    sortType?: string,
    orderType?: string,
  ): Promise<PaginationResDto<PersonalGroupNoticeListDto>> => {
    try {
      const url = `${PERSONAL_GROUP_NOTICE_URL}/${personalGroupId}`;
      const response = await API.get<PaginationResDto<PersonalGroupNoticeListDto>>(url, {
        params: {
          page,
          limit,
          keyword: keyword || undefined,
          showOnlyMyPosts: showOnlyMyPosts ?? undefined,
          sortType: sortType || undefined,
          orderType: orderType || undefined,
        },
      });

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "퍼스널 그룹 내 공지사항 목록 조회에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 내 공지사항 목록 조회 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 내 공지사항 목록 조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 파일 업로드용 Pre-signed URL 발급
   * @param fileName 업로드할 파일명 (확장자 포함)
   * @param contentType 파일의 MIME 타입 (예: image/png, video/mp4)
   * @returns Pre-signed URL과 업로드 정보
   */
  getFileUploadPreSignedUrl: async (fileName: string, contentType: string): Promise<FileUploadPreSignedUrlResponseDto> => {
    try {
      const url = `${PERSONAL_GROUP_NOTICE_URL}/file/upload-url`;

      const response = await API.get<FileUploadPreSignedUrlResponseDto>(url, {
        params: {
          filename: fileName,
          contentType,
        },
      });

      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`파일 업로드 Pre-signed URL 발급 실패: ${error.message}`);
      }
      throw new Error("파일 업로드 Pre-signed URL 발급 중 오류가 발생했습니다.");
    }
  },

  /**
   * 퍼스널 그룹 공지사항 생성
   * @param data 공지사항 생성 데이터
   * @returns 공지사항 생성 결과
   */
  createPersonalGroupNotice: async (personalGroupId: number, data: CreatePersonalGroupNoticeDto): Promise<PersonalGroupNoticeDto> => {
    try {
      const url = `${PERSONAL_GROUP_NOTICE_URL}/${personalGroupId}`;
      const response = await API.post<PersonalGroupNoticeDto>(url, data);

      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 공지사항 생성 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 공지사항 생성 중 오류가 발생했습니다.");
    }
  },

  /**
   * 퍼스널 그룹 공지사항 수정
   * @param personalGroupId 퍼스널 그룹 ID
   * @param noticeId 공지사항 ID
   * @param data 공지사항 수정 데이터
   * @returns 공지사항 수정 결과
   */
  updatePersonalGroupNotice: async (personalGroupId: number, noticeId: number, data: CreatePersonalGroupNoticeDto): Promise<PersonalGroupNoticeDto> => {
    try {
      const url = `${PERSONAL_GROUP_NOTICE_URL}/${personalGroupId}/${noticeId}`;
      const response = await API.patch<PersonalGroupNoticeDto>(url, data);

      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 공지사항 수정 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 공지사항 수정 중 오류가 발생했습니다.");
    }
  },

  /**
   * 퍼스널 그룹 공지사항 댓글 목록 조회
   * @param personalGroupId 퍼스널 그룹 ID
   * @param noticeId 공지사항 ID
   * @returns 공지사항 댓글 목록
   */
  getNoticeComments: async (personalGroupId: number, noticeId: number): Promise<PersonalGroupNoticeCommentDto[]> => {
    try {
      const url = `${PERSONAL_GROUP_NOTICE_URL}/${personalGroupId}/${noticeId}/comments`;
      const response = await API.get<PersonalGroupNoticeCommentDto[]>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "공지사항 댓글 목록 조회에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`공지사항 댓글 목록 조회 실패: ${error.message}`);
      }
      throw new Error("공지사항 댓글 목록 조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 퍼스널 그룹 공지사항 댓글 생성
   * @param personalGroupId 퍼스널 그룹 ID
   * @param noticeId 공지사항 ID
   * @param data 댓글 생성 데이터
   * @returns 댓글 생성 결과
   */
  createNoticeComment: async (
    personalGroupId: number,
    noticeId: number,
    data: CreatePersonalGroupNoticeCommentDto,
  ): Promise<CreatePersonalGroupNoticeCommentResponseDto> => {
    try {
      const url = `${PERSONAL_GROUP_NOTICE_URL}/${personalGroupId}/${noticeId}/comments`;
      const response = await API.post<CreatePersonalGroupNoticeCommentResponseDto>(url, data);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "댓글 생성에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`댓글 생성 실패: ${error.message}`);
      }
      throw new Error("댓글 생성 중 오류가 발생했습니다.");
    }
  },

  /**
   * 퍼스널 그룹 공지사항 댓글의 댓글 생성
   * @param personalGroupId 퍼스널 그룹 ID
   * @param noticeId 공지사항 ID
   * @param parentCommentId 부모 댓글 ID
   * @param data 댓글 생성 데이터
   * @returns 댓글의 댓글 생성 결과
   */
  createNoticeReply: async (
    personalGroupId: number,
    noticeId: number,
    parentCommentId: number,
    data: CreatePersonalGroupNoticeCommentDto,
  ): Promise<CreatePersonalGroupNoticeReplyResponseDto> => {
    try {
      const url = `${PERSONAL_GROUP_NOTICE_URL}/${personalGroupId}/${noticeId}/comments/${parentCommentId}`;
      const response = await API.post<CreatePersonalGroupNoticeReplyResponseDto>(url, data);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "답글 생성에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`답글 생성 실패: ${error.message}`);
      }
      throw new Error("답글 생성 중 오류가 발생했습니다.");
    }
  },

  /**
   * 퍼스널 그룹 생성
   * @param data 퍼스널 그룹 생성 데이터
   * @returns 퍼스널 그룹 생성 결과
   */
  createPersonalGroup: async (data: CreatePersonalGroupDto): Promise<PersonalGroupDetailDto> => {
    try {
      const url = `${PERSONAL_GROUP_URL}`;
      const response = await API.post<PersonalGroupDetailDto>(url, data);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "퍼스널 그룹 생성에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 생성 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 생성 중 오류가 발생했습니다.");
    }
  },

  /**
   * 퍼스널 그룹 수정
   * @param personalGroupId 퍼스널 그룹 ID
   * @param data 퍼스널 그룹 수정 데이터
   * @returns 퍼스널 그룹 수정 결과
   */
  editPersonalGroup: async (personalGroupId: number, data: CreatePersonalGroupDto): Promise<EditPersonalGroupResponseDto> => {
    try {
      const url = `${PERSONAL_GROUP_URL}/${personalGroupId}`;
      const response = await API.patch<EditPersonalGroupResponseDto>(url, data);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "퍼스널 그룹 수정에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 수정 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 수정 중 오류가 발생했습니다.");
    }
  },

  /**
   * 퍼스널 그룹 삭제
   * @param personalGroupId 퍼스널 그룹 ID
   * @returns 퍼스널 그룹 삭제 결과
   */
  deletePersonalGroup: async (personalGroupId: number): Promise<PersonalGroupDetailDto> => {
    try {
      const url = `${PERSONAL_GROUP_URL}/${personalGroupId}`;
      const response = await API.delete<PersonalGroupDetailDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "퍼스널 그룹 삭제에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 삭제 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 삭제 중 오류가 발생했습니다.");
    }
  },

  /**
   * 퍼스널 그룹 가입 신청
   * @param data 가입 신청 데이터
   * @returns 가입 신청 결과
   */
  joinPersonalGroup: async (personalGroupId: number): Promise<EditPersonalGroupResponseDto> => {
    try {
      const url = `${PERSONAL_GROUP_URL}/management/members/join`;
      const response = await API.post<EditPersonalGroupResponseDto>(
        url,
        {},
        {
          params: {
            personalGroupId,
          },
        },
      );

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "퍼스널 그룹 가입 신청에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 가입 신청 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 가입 신청 중 오류가 발생했습니다.");
    }
  },

  /**
   * 퍼스널 그룹 파일 다운로드
   * @param fileId 파일 ID
   * @returns 파일 다운로드 응답
   */
  downloadPersonalGroupFile: async (fileId: number, fileName: string): Promise<{ blob: Blob; filename: string }> => {
    try {
      const url = `${PERSONAL_GROUP_NOTICE_URL}/file/download`;
      const response = await API.get<Blob>(url, {
        params: {
          fileid: fileId,
        },
        responseType: "blob",
      });

      return { blob: response.data, filename: fileName };
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`퍼스널 그룹 파일 다운로드 실패: ${error.message}`);
      }
      throw new Error("퍼스널 그룹 파일 다운로드 중 오류가 발생했습니다.");
    }
  },
};
