import { API } from "../api";
import { CourseListReqDto, CourseListResDto } from "./dto";

/**
 * COURSE
 */
const COURSE_URL = "/courses";

export const apiCourse = {
  /**
   * 교수용 이번 학기 수업 목록 조회
   */
  getProfessorCourses: async (
    params?: CourseListReqDto
  ): Promise<CourseListResDto> => {
    try {
      const url = `${COURSE_URL}/professor`;
      const response = await API.get<CourseListResDto>(url, { params });

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "교수용 수업 목록 조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`교수용 수업 목록 조회 실패: ${error.message}`);
      }
      throw new Error("교수용 수업 목록 조회 중 오류가 발생했습니다.");
    }
  },

  /**
   * 학생용 이번 학기 수업 목록 조회
   */
  getStudentCourses: async (
    params?: CourseListReqDto
  ): Promise<CourseListResDto> => {
    try {
      const url = `${COURSE_URL}/student`;
      const response = await API.get<CourseListResDto>(url, { params });

      // 논리적 에러 처리 - success 필드 확인
      if (!response.success) {
        throw new Error(
          response.message || "학생용 수업 목록 조회에 실패했습니다."
        );
      }

      return response.data;
    } catch (error) {
      // HTTP 에러 (401, 500 등) 또는 논리적 에러 처리
      if (error instanceof Error) {
        throw new Error(`학생용 수업 목록 조회 실패: ${error.message}`);
      }
      throw new Error("학생용 수업 목록 조회 중 오류가 발생했습니다.");
    }
  },
};
