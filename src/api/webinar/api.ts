import { CreateWebinarDto, WebinarDto } from "./dto";
import { API } from "../api";
import { PaginationResDto } from "../dto";


const WEBINAR_URL = "/webinars";

export const apiWebinar = {
  /**
   * 웹세미나 업로드용 presigned URL 요청
   */
  getUploadUrl: async (filename: string, contentType: string) => {
    const url = `${WEBINAR_URL}/file/upload-url`;
    const response = await API.get(url, {
      params: { filename, contentType },
    });
    return response.data;
  },

  /**
   * 웨비나 등록
   */
  create: async (body: CreateWebinarDto) => {
    const url = `${WEBINAR_URL}`;
    try {
      const response = await API.post(url, {
        ...body,
        zoomPassword: body.zoomPassword === "" ? undefined : body.zoomPassword,
        panoptoUrl: body.panoptoUrl === "" ? undefined : body.panoptoUrl,
      });
      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  /**
   * 웨비나 목록 조회 (지금은 더미 사용)
   */
  getAll: async ({page, limit = 10, webinarType = "ALL", webinarDateType = "UPCOMING"}: {page: number, limit?: number, webinarType: "ALL" | "VOD" | "LIVE", webinarDateType: "UPCOMING" | "PAST"}): Promise<PaginationResDto<WebinarDto>> => {
    const url = `${WEBINAR_URL}`;
    try {
      const response = await API.get<PaginationResDto<WebinarDto>>(url, {
        params: {
          page,
          limit,
          webinarType,
          webinarDateType: webinarDateType,
        },
      });
      if (response.success) {
        return response.data;
      } else {
        return {
          items: [],
          meta: {
            currentPage: 0,
            totalPages: 0,
            totalItems: 0,
            itemCount: 0,
            itemPerPage: 0,
          },
        };
      }
    } catch (error) {
      console.error(error);
      return {
        items: [],
        meta: {
          currentPage: 0,
          totalPages: 0,
          totalItems: 0,
          itemCount: 0,
          itemPerPage: 0,
        },
      };
    }
  },

  /**
   * 웨비나 상세 조회
   */
  getDetail: async (id: number): Promise<WebinarDto> => {
    const url = `/api/v1/webinars/${id}`;
    const response = await API.get(url);
    return response.data;
  },
};
