import { API } from "../api";
import {
  LearningJournalListReqDto,
  LearningJournalListResponseDto,
  LearningJournalTemplateDto,
  LearningJournalTemplateListResponseDto,
  LearningJournalTemplateDetailDto,
  CreateLearningJournalDto,
  CreateLearningJournalResponseDto,
  CreateLearningJournalTemplateDto,
  ProfessorLearningJournalSubmissionListDto,
  LearningJournalSubmissionListReqDto,
  LearningJournalSubmissionDetailResponseDto,
  CreateLearningJournalFeedbackDto,
  LearningJournalFeedbackResponseDto,
  LearningJournalResDto,
  ProfessorLearningJournalResDto,
  StudentLearningJournalSubmissionDto,
  FileUploadPreSignedUrlResponseDto,
  CreateLearningJournalSubmissionResponseDto,
  CreateLearningJournalSubmissionRequestDto,
  LearningJournalSubmissionCommentListDto,
  CreateLearningJournalSubmissionCommentDto,
  CreateLearningJournalSubmissionCommentResponseDto,
  LearningJournalDetailResponseDto,
  LearningJournalItemDto,
  UpdateLearningJournalDto,
  DeleteLearningJournalResponseDto,
} from "./dto/learning_journal.dto";

export const LEARNING_JOURNAL_URL = "/learning-journals";
// student
const SUDENT_LEARNING_JOURNAL_URL = "/learning-journals/journals/main/student";

// professor
const PROFESSOR_LEARNING_JOURNAL_URL =
  "/learning-journals/journals/main/professor";

export const learningJournalAPI = {
  /**
   * 학생용 러닝 저널 제출물 조회
   */
  getStudentLearningJournalSubmission: async (params?: {
    journalId?: string;
    courseId?: number;
    week?: number;
  }): Promise<StudentLearningJournalSubmissionDto> => {
    try {
      let url = `${LEARNING_JOURNAL_URL}/submissions/student`;

      // courseId와 week가 있으면 courseId, week로 요청
      if (params?.courseId && params?.week) {
        url = `${LEARNING_JOURNAL_URL}/submissions/student?courseId=${params.courseId}&week=${params.week}`;
      }
      // courseId, week가 없고 journalId가 있으면 journalId로 요청
      else if (params?.journalId) {
        url = `${LEARNING_JOURNAL_URL}/submissions/student?journalId=${params.journalId}`;
      }
      // params가 없으면 전체 제출물 조회

      const response = await API.get<StudentLearningJournalSubmissionDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "학생용 러닝 저널 제출물 조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`학생용 러닝 저널 제출물 조회 실패: ${error.message}`);
      }
      throw new Error("학생용 러닝 저널 제출물 조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 교수자용 러닝 저널 제출물 목록 조회
   */
  getLearningJournalSubmissions: async (
    params?: LearningJournalSubmissionListReqDto
  ): Promise<ProfessorLearningJournalSubmissionListDto> => {
    try {
      let url = `${LEARNING_JOURNAL_URL}/submissions/professor`;

      // journalId가 있으면 journalId로 요청
      if (params?.journalId) {
        url = `${LEARNING_JOURNAL_URL}/submissions/professor?journalId=${params.journalId}`;
      }
      // journalId가 없고 courseId, week가 있으면 courseId, week로 요청
      else if (params?.courseId && params?.week) {
        url = `${LEARNING_JOURNAL_URL}/submissions/professor?courseId=${params.courseId}&week=${params.week}`;
      }
      // params가 없으면 전체 제출물 조회

      const response =
        await API.get<ProfessorLearningJournalSubmissionListDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 제출물 목록 조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 제출물 목록 조회 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 제출물 목록 조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 제출물 상세조회
   */
  getLearningJournalSubmissionDetail: async (
    submissionId: string
  ): Promise<LearningJournalSubmissionDetailResponseDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/submissions/${submissionId}`;
      const response =
        await API.get<LearningJournalSubmissionDetailResponseDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 제출물 상세조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 제출물 상세조회 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 제출물 상세조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 목록 조회
   */
  getLearningJournals: async (
    params: LearningJournalListReqDto
  ): Promise<LearningJournalListResponseDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/journals`;
      const response = await API.get<LearningJournalListResponseDto>(url, {
        params,
      });

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 목록 조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 목록 조회 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 목록 조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 생성
   */
  createLearningJournal: async (
    data: CreateLearningJournalDto
  ): Promise<CreateLearningJournalResponseDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/journals`;
      const response = await API.post<CreateLearningJournalResponseDto>(
        url,
        data
      );

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "러닝 저널 생성에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 생성 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 생성 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 템플릿 상세 조회
   */
  getLearningJournalTemplate: async (
    templateId: number
  ): Promise<LearningJournalTemplateDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/templates/${templateId}`;
      const response = await API.get<LearningJournalTemplateDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 템플릿 조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 템플릿 조회 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 템플릿 조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 템플릿 목록 조회
   */
  getLearningJournalTemplates: async (params?: {
    page?: number;
    limit?: number;
  }): Promise<LearningJournalTemplateListResponseDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/templates`;
      const response = await API.get<LearningJournalTemplateListResponseDto>(
        url,
        {
          params,
        }
      );

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 템플릿 목록 조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 템플릿 목록 조회 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 템플릿 목록 조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 제출물 댓글 목록 조회
   */
  getLearningJournalSubmissionComments: async (
    submissionId: string,
    params?: {
      page?: number;
      limit?: number;
    }
  ): Promise<LearningJournalSubmissionCommentListDto> => {
    try {
      let url = `${LEARNING_JOURNAL_URL}/submissions/${submissionId}/comments`;

      // 페이지네이션 파라미터가 있으면 쿼리스트링 추가
      if (params?.page || params?.limit) {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append("page", params.page.toString());
        if (params.limit) queryParams.append("limit", params.limit.toString());
        url += `?${queryParams.toString()}`;
      }

      const response =
        await API.get<LearningJournalSubmissionCommentListDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 제출물 댓글 목록 조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(
          `러닝 저널 제출물 댓글 목록 조회 실패: ${error.message}`
        );
      }
      throw new Error(
        "러닝 저널 제출물 댓글 목록 조회 중 오류가 발생했습니다."
      );
    }
  },

  /**
   * 러닝 저널 제출물 댓글 작성
   */
  createLearningJournalSubmissionComment: async (
    submissionId: number,
    commentData: CreateLearningJournalSubmissionCommentDto
  ): Promise<CreateLearningJournalSubmissionCommentResponseDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/submissions/${submissionId}/comments`;
      const response =
        await API.post<CreateLearningJournalSubmissionCommentResponseDto>(
          url,
          commentData
        );

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 제출물 댓글 작성에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 제출물 댓글 작성 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 제출물 댓글 작성 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 제출물 피드백 작성
   */
  createLearningJournalFeedback: async (
    submissionId: string,
    feedbackData: CreateLearningJournalFeedbackDto
  ): Promise<LearningJournalFeedbackResponseDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/submissions/${submissionId}/feedback`;
      const response = await API.post<LearningJournalFeedbackResponseDto>(
        url,
        feedbackData
      );

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 피드백 작성에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 피드백 작성 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 피드백 작성 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 템플릿 생성
   */
  createLearningJournalTemplate: async (
    data: CreateLearningJournalTemplateDto
  ): Promise<LearningJournalTemplateDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/templates`;
      const response = await API.post<LearningJournalTemplateDto>(url, data);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 템플릿 생성에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 템플릿 생성 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 템플릿 생성 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 템플릿 상세 조회
   */
  getLearningJournalTemplateDetail: async (
    templateId: number
  ): Promise<LearningJournalTemplateDetailDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/templates/${templateId}`;
      const response = await API.get<LearningJournalTemplateDetailDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 템플릿 상세 조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 템플릿 상세 조회 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 템플릿 상세 조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 템플릿 수정
   */
  updateLearningJournalTemplate: async (
    templateId: number,
    data: CreateLearningJournalTemplateDto
  ): Promise<LearningJournalTemplateDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/templates/${templateId}`;
      const response = await API.put<LearningJournalTemplateDto>(url, data);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 템플릿 수정에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 템플릿 수정 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 템플릿 수정 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 템플릿 삭제
   */
  deleteLearningJournalTemplate: async (
    templateId: number
  ): Promise<LearningJournalTemplateDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/templates/${templateId}`;
      const response = await API.delete<LearningJournalTemplateDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 템플릿 삭제에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 템플릿 삭제 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 템플릿 삭제 중 오류가 발생했습니다.");
    }
  },

  /**
   * 교수가 생성한 러닝 저널 상세 조회
   */
  getProfessorLearningJournalDetail: async (
    journalId: string
  ): Promise<LearningJournalDetailResponseDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/journals/${journalId}`;
      const response = await API.get<LearningJournalDetailResponseDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "교수용 러닝 저널 상세 조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`교수용 러닝 저널 상세 조회 실패: ${error.message}`);
      }
      throw new Error("교수용 러닝 저널 상세 조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 수정
   */
  updateLearningJournal: async (
    journalId: string,
    data: UpdateLearningJournalDto
  ): Promise<LearningJournalItemDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/journals/${journalId}`;
      const response = await API.put<LearningJournalItemDto>(url, data);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "러닝 저널 수정에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 수정 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 수정 중 오류가 발생했습니다.");
    }
  },

  /**
   * 러닝 저널 삭제
   */
  deleteLearningJournal: async (
    journalId: string
  ): Promise<DeleteLearningJournalResponseDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/journals/${journalId}`;
      const response = await API.delete<DeleteLearningJournalResponseDto>(url);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(response.message || "러닝 저널 삭제에 실패했습니다.");
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 삭제 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 삭제 중 오류가 발생했습니다.");
    }
  },

  /**
   * 파일 업로드용 Pre-signed URL 발급
   * @param fileName 업로드할 파일명 (확장자 포함)
   * @param contentType 파일의 MIME 타입 (예: image/png, video/mp4)
   * @returns Pre-signed URL과 업로드 정보
   */
  getFileUploadPreSignedUrl: async (
    fileName: string,
    contentType: string
  ): Promise<FileUploadPreSignedUrlResponseDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/file/upload-url`;

      const response = await API.get<FileUploadPreSignedUrlResponseDto>(url, {
        params: {
          filename: fileName,
          contentType,
        },
      });

      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(
          `파일 업로드 Pre-signed URL 발급 실패: ${error.message}`
        );
      }
      throw new Error(
        "파일 업로드 Pre-signed URL 발급 중 오류가 발생했습니다."
      );
    }
  },

  /**
   * 러닝 저널 제출물 생성
   * @param journalId 러닝 저널 ID
   * @param data 제출물 데이터
   * @returns 생성된 제출물 정보
   */
  createLearningJournalSubmission: async (
    journalId: string,
    data: CreateLearningJournalSubmissionRequestDto
  ): Promise<CreateLearningJournalSubmissionResponseDto> => {
    try {
      const url = `${LEARNING_JOURNAL_URL}/journals/${journalId}/submissions`;
      const response =
        await API.post<CreateLearningJournalSubmissionResponseDto>(url, data);

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "러닝 저널 제출물 생성에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`러닝 저널 제출물 생성 실패: ${error.message}`);
      }
      throw new Error("러닝 저널 제출물 생성 중 오류가 발생했습니다.");
    }
  },
};

export const learningJournalMainStudentAPI = {
  getLearningJournal: async (): Promise<LearningJournalResDto> => {
    const res = await API.get<LearningJournalResDto>(
      SUDENT_LEARNING_JOURNAL_URL
    );
    return res.data;
  },
};

export const learningJournalMainProfessorAPI = {
  getLearningJournal: async (): Promise<ProfessorLearningJournalResDto> => {
    const res = await API.get<ProfessorLearningJournalResDto>(
      PROFESSOR_LEARNING_JOURNAL_URL
    );
    return res.data;
  },
};
