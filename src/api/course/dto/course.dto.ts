import { PaginationResDto } from "../../dto";

// ========================================
// 응답 DTO (Response DTOs)
// ========================================

// 이번 학기 수업 정보 DTO
export interface CourseItemDto {
  id: number;
  courseName: string;
}

// 이번 학기 수업 목록 응답 DTO
export type CourseListResDto = PaginationResDto<CourseItemDto>;

// ========================================
// 요청 DTO (Request DTOs)
// ========================================

// 이번 학기 수업 목록 조회 요청 DTO
export interface CourseListReqDto {
  page?: number;
  limit?: number;
}
