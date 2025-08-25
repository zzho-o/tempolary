import { z } from "zod";
import { PaginationResDto } from "../../dto";

// ========================================
// 응답 DTO (Response DTOs)
// ========================================

// 교수자용 러닝 저널 제출물 아이템 DTO
export interface ProfessorLearningJournalSubmissionItemDto {
  userId: string;
  userName: string;
  subjectName: string;
  journalId: string;
  submissionId: string;
  title: string;
  endDate: string;
  evaluation: string | null;
  status: "PENDING" | "NOT_SUBMITTED" | "SAVED" | "SUBMITTED" | "LATED";
  type: "LEARNING_JOURNAL";
}

// 러닝 저널 상태 타입
export type LearningJournalStatus =
  | "PENDING"
  | "NOT_SUBMITTED"
  | "SAVED"
  | "SUBMITTED"
  | "LATED";

// 제출 여부를 구분하는 타입
export type SubmissionStatus = "NOT_SUBMITTED" | "SUBMITTED";

// 제출하지 않은 상태들
export const NOT_SUBMITTED_STATUSES: LearningJournalStatus[] = [
  "PENDING",
  "NOT_SUBMITTED",
  "SAVED",
];
// 제출한 상태들
export const SUBMITTED_STATUSES: LearningJournalStatus[] = [
  "SUBMITTED",
  "LATED",
];

// 교수자용 러닝 저널 제출물 조회 응답 DTO
export interface ProfessorLearningJournalSubmissionListDto {
  journalId: string;
  isEditable: boolean;
  isCreatable: boolean;
  submissions: ProfessorLearningJournalSubmissionItemDto[];
}

// 학습자용 러닝 저널 제출물 조회 응답 DTO
export interface StudentLearningJournalSubmissionDto {
  journalId: string;
  submissionId: string;
  title: string;
  subjectName: string;
  endDate: string;
  evaluation: string | null;
  status: "PENDING" | "NOT_SUBMITTED" | "SAVED" | "SUBMITTED" | "LATED";
  type: "LEARNING_JOURNAL";
}

// 기존 호환성을 위한 타입 별칭 (deprecated)
export type LearningJournalSubmissionItemDto =
  ProfessorLearningJournalSubmissionItemDto;
export type LearningJournalSubmissionListDto =
  ProfessorLearningJournalSubmissionListDto;

// 러닝 저널 아이템 DTO
export interface LearningJournalItemDto {
  journalId: string;
  submissionId: string;
  title: string;
  week: number;
  startDate: string;
  endDate: string;
  status: "PENDING" | "NOT_SUBMITTED" | "SAVED" | "SUBMITTED" | "LATED";
  type: "LEARNING_JOURNAL" | "JOURNAL_SUBMISSION";
}

// 러닝 저널 삭제 응답 DTO
export interface DeleteLearningJournalResponseDto {
  journalId: number;
  submissionId: number;
  title: string;
  week: number;
  evaluationType: string;
  startDate: string;
  endDate: string;
  type: "LEARNING_JOURNAL";
}

// 러닝 저널 상세 DTO (편집 가능한 상태)
export interface LearningJournalDetailDto {
  id: string;
  title: string;
  week: number;
  evaluationType: string;
  startDate: string;
  endDate: string;
  courseName: string;
  items: {
    id: number;
    order: number;
    questionType:
      | "LONG_TEXT"
      | "SHORT_TEXT"
      | "EVALUATION_SCORE"
      | "FILE_OR_IMAGE"
      | "VIDEO";
    question: string;
  }[];
  isEditable: boolean;
  isDeletable: boolean;
  isSubmitable: boolean;
}

// 러닝 저널 생성 응답 DTO
export type CreateLearningJournalResponseDto = {
  id: string;
  title: string;
  week: number;
  evaluationType: string;
  startDate: string;
  endDate: string;
};

// 러닝 저널 피드백 작성 응답 DTO
export type CreateLearningJournalFeedbackResponseDto = {
  id: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

// 러닝 저널 템플릿 DTO (목록 조회용)
export interface LearningJournalTemplateDto {
  id: number;
  title: string;
  createdAt: string;
  updatedAt: string;
}

// 러닝 저널 템플릿 상세 조회 응답 DTO
export interface LearningJournalTemplateDetailDto {
  id: number;
  title: string;
  createdAt: string;
  updatedAt: string;
  items: {
    id: number;
    order: number;
    question: string;
    questionType:
      | "LONG_TEXT"
      | "SHORT_TEXT"
      | "EVALUATION_SCORE"
      | "FILE_OR_IMAGE"
      | "VIDEO";
  }[];
}

// 러닝 저널 템플릿 목록 응답 DTO
export type LearningJournalTemplateListResponseDto =
  PaginationResDto<LearningJournalTemplateDto>;

// 동료 피드백 목록 응답 DTO
export interface ColleagueFeedbackItemDto {
  id: number;
  userName: string;
  comment: string;
  createdAt: string;
}

// 러닝 저널 목록 응답 DTO
export type LearningJournalListResponseDto =
  PaginationResDto<LearningJournalItemDto>;

// 러닝 저널 상세 응답 DTO (편집 가능한 상태)
export type LearningJournalDetailResponseDto = LearningJournalDetailDto;

// 러닝 저널 제출물 상세조회 응답 DTO
export interface LearningJournalSubmissionDetailDto {
  id: string;
  userName: string;
  userId: string;
  subjectName: string;
  status: string;
  courseName: string;
  week: number;
  learningJournalTitle: string;
  instructorFeedback: string;
  evaluation: string;
  learningJournalId: string;
  feedbackAvailable: boolean;
  journalSubmissionItems: {
    id: number;
    order: number;
    questionType:
      | "LONG_TEXT"
      | "SHORT_TEXT"
      | "EVALUATION_SCORE"
      | "FILE_OR_IMAGE"
      | "VIDEO";
    question: string;
    answer: string;
    files: Array<{
      key: string;
      name: string;
      url: string;
    }>;
  }[];
}

// 러닝 저널 제출물 생성 요청 DTO
export interface CreateLearningJournalSubmissionRequestDto {
  status: "SAVED" | "SUBMITTED";
  items: Array<{
    order: number;
    questionType: string;
    question: string;
    answer: string | null;
    fileKeys: string[];
  }>;
}

// 러닝 저널 제출물 생성 응답 DTO
export interface CreateLearningJournalSubmissionResponseDto {
  id: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

// ========================================
// 요청 DTO (Request DTOs)
// ========================================

// 러닝 저널 제출물 조회 요청 DTO
export interface LearningJournalSubmissionListReqDto {
  journalId?: string;
  week?: number;
  courseId?: number;
}

// 러닝 저널 목록 조회 요청 DTO
export interface LearningJournalListReqDto {
  page?: number;
  limit?: number;
}

// 러닝 저널 피드백 작성 요청 DTO
export interface CreateLearningJournalFeedbackDto {
  instructorFeedback: string;
  evaluation: "PASS" | "NONPASS";
}

// 러닝 저널 생성 요청 DTO
export interface CreateLearningJournalDto {
  courseId: number;
  week: number;
  title: string;
  evaluationType: "PASS_OR_NONPASS" | "NONE";
  startDate: string; // "YYYY-MM-DD" 형식
  endDate: string; // "YYYY-MM-DD" 형식
  items: {
    order: number;
    questionType:
      | "LONG_TEXT"
      | "SHORT_TEXT"
      | "EVALUATION_SCORE"
      | "FILE_OR_IMAGE"
      | "VIDEO";
    question: string;
  }[];
}

// 러닝 저널 수정 요청 DTO
export interface UpdateLearningJournalDto {
  title: string;
  evaluationType: "PASS_OR_NONPASS" | "NONE";
  startDate: string; // "YYYY-MM-DD" 형식
  endDate: string; // "YYYY-MM-DD" 형식
  items: {
    order: number;
    questionType:
      | "LONG_TEXT"
      | "SHORT_TEXT"
      | "EVALUATION_SCORE"
      | "FILE_OR_IMAGE"
      | "VIDEO";
    question: string;
  }[];
}

// 러닝 저널 템플릿 생성 요청 DTO
export interface CreateLearningJournalTemplateDto {
  title: string;
  questionItems: {
    order: number;
    questionType:
      | "LONG_TEXT"
      | "SHORT_TEXT"
      | "EVALUATION_SCORE"
      | "FILE_OR_IMAGE"
      | "VIDEO";
    question: string;
  }[];
}

// ========================================
// 스키마 (Schemas)
// ========================================

// 러닝 저널 생성 요청 폼 스키마 (Zod)
export const createLearningJournalSchema = z.object({
  courseId: z.number(),
  week: z.number(),
  title: z.string().min(1, "제목을 입력해주세요"),
  evaluationType: z.enum(["PASS_OR_NONPASS", "NONE"]),
  startDate: z.string().min(1, "시작일을 선택해주세요"),
  endDate: z.string().min(1, "종료일을 선택해주세요"),
  items: z
    .array(
      z.object({
        order: z.number(),
        questionType: z.enum([
          "LONG_TEXT",
          "SHORT_TEXT",
          "EVALUATION_SCORE",
          "FILE_OR_IMAGE",
          "VIDEO",
        ]),
        question: z.string().min(1, "질문을 입력해주세요"),
      })
    )
    .min(1, "최소 1개의 질문이 필요합니다"),
});

// 러닝 저널 수정 요청 폼 스키마 (Zod)
export const updateLearningJournalSchema = z
  .object({
    title: z.string().min(1, "제목을 입력해주세요"),
    evaluationType: z.enum(["PASS_OR_NONPASS", "NONE"]),
    startDate: z.string().min(1, "시작일을 선택해주세요"),
    endDate: z.string().min(1, "종료일을 선택해주세요"),
    items: z
      .array(
        z.object({
          order: z.number(),
          questionType: z.enum([
            "LONG_TEXT",
            "SHORT_TEXT",
            "EVALUATION_SCORE",
            "FILE_OR_IMAGE",
            "VIDEO",
          ]),
          question: z.string().min(1, "질문을 입력해주세요"),
        })
      )
      .min(1, "최소 1개의 질문이 필요합니다"),
  })
  .strict();

// 러닝 저널 템플릿 생성 요청 폼 스키마 (Zod)
export const createLearningJournalTemplateSchema = z.object({
  title: z.string().min(1, "템플릿 제목을 입력해주세요"),
  questionItems: z
    .array(
      z.object({
        order: z.number(),
        questionType: z.enum([
          "LONG_TEXT",
          "SHORT_TEXT",
          "EVALUATION_SCORE",
          "FILE_OR_IMAGE",
          "VIDEO",
        ]),
        question: z.string().min(1, "질문을 입력해주세요"),
      })
    )
    .min(1, "최소 1개의 질문이 필요합니다"),
});

// ========================================
// 러닝 저널 제출물 댓글 관련 DTO
// ========================================

// 러닝 저널 제출물 댓글 DTO
export interface LearningJournalSubmissionCommentDto {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string;
    role: string;
  };
}

// 러닝 저널 제출물 댓글 목록 응답 DTO
export type LearningJournalSubmissionCommentListResponseDto =
  PaginationResDto<LearningJournalSubmissionCommentDto>;

// 러닝 저널 제출물 댓글 생성 요청 DTO
export interface CreateLearningJournalSubmissionCommentDto {
  comment: string;
}

// 러닝 저널 제출물 댓글 생성 응답 DTO
export interface CreateLearningJournalSubmissionCommentResponseDto {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string;
}

// 러닝 저널 제출물 댓글 아이템 DTO (API 응답 구조에 맞춤)
export interface LearningJournalSubmissionCommentItemDto {
  id: number;
  comment: string;
  writerId: string;
  userName: string;
  createdAt: string;
  subjectName: string;
}

// 러닝 저널 제출물 댓글 목록 조회 응답 DTO (API 응답 구조에 맞춤)
export type LearningJournalSubmissionCommentListDto =
  PaginationResDto<LearningJournalSubmissionCommentItemDto>;

// ========================================
// 파일 업로드 관련 DTO
// ========================================

// 파일 업로드 Pre-signed URL 응답 DTO
export interface FileUploadPreSignedUrlResponseDto {
  preSignedUrl: string;
  uploadUrl: string;
  key: string;
  method: string;
  url: string;
  contentType: string;
}

// ========================================
// 기타 응답 DTO
// ========================================

// 학생용 러닝 저널 목록 응답 DTO
export interface StudentLearningJournalItemDto {
  journalId?: number;
  courseId?: number;
  week?: number;
  submissionId?: number;
  title: string;
  type: "LEARNING_JOURNAL" | "JOURNAL_SUBMISSION";
}

export interface CourseItemDto {
  courseId: number;
  courseName: string;
  totalLearningJournals: StudentLearningJournalItemDto[];
  submittedLearningJournals: StudentLearningJournalItemDto[];
}

export interface LearningJournalResDto {
  success: boolean;
  courseItem: CourseItemDto[];
}

// 교수용 러닝 저널 목록 응답 DTO
export interface ProfessorLearningJournalItemDto {
  journalId: string;
  title: string;
  createdAt: string;
  submissionTotalCount: number;
  submissionCompletedCount: number;
  submissionPendingCount: number;
}

export interface ProfessorCourseItemDto {
  courseId: number;
  courseName: string;
  learningJournals: ProfessorLearningJournalItemDto[];
}

export interface ProfessorLearningJournalResDto {
  success: boolean;
  courseItem: ProfessorCourseItemDto[];
}

// 러닝 저널 피드백 응답 DTO
export interface LearningJournalFeedbackResponseDto {
  success: boolean;
  message: string;
  data: CreateLearningJournalFeedbackResponseDto;
}

// 러닝 저널 제출물 상세 응답 DTO
export type LearningJournalSubmissionDetailResponseDto =
  LearningJournalSubmissionDetailDto;

// 제출 완료된 러닝 저널 상세 응답 DTO
export type SubmittedLearningJournalDetailResponseDto =
  LearningJournalSubmissionDetailDto;
