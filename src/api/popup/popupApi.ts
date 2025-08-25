import { API } from "../api";
import { ApiResponse, PreSignedUrlResDto } from "../dto/common/common";
import { PaginationResDto } from "../dto";
import { PopupCreateReqDto, PopupDetailResDto, PopupResDto, PopupSearchReqDto } from "./dto/popup.dto";
import { toast } from "sonner";


export const POPUP_URL = "/popup";

export const popupApi = {
  getPopup: async (props: PopupSearchReqDto): Promise<PaginationResDto<PopupResDto>> => {
    const url = `${POPUP_URL}`;
    const res = await API.get<PaginationResDto<PopupResDto>>(url, {
      params: {
        limit: props.limit,
        page: props.page,
        keyword: props.keyword || undefined,
        sortOrder: props.sortOrder || undefined,
        sortType: props.sortType || undefined,
      },
    })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  // pre-signed url 발급
  getPreSignedUrl: async (filename: string, contentType: string): Promise<PreSignedUrlResDto> => {
    const url = `${POPUP_URL}/file/upload-url`;
    const res = await API.get<PreSignedUrlResDto>(url, {
      params: {
        filename: filename,
        contentType: contentType,
      },
    });
    return res.data;
  },

  // 팝업 생성
  createPopup: async (props: PopupCreateReqDto): Promise<PopupResDto> => {
    const url = `${POPUP_URL}`;
    const res = await API.post<PopupResDto>(url, props);
    if (res.success) {
      toast.success("팝업 생성 완료");
    } else {
      toast.error("팝업 생성 실패");
    }
    return res.data;
  },

  // 팝업 수정
  updatePopup: async (id: string, props: PopupCreateReqDto): Promise<PopupResDto> => {
    const url = `${POPUP_URL}/${id}`;
    const res = await API.patch<PopupResDto>(url, props);
    if (res.success) {
      toast.success("팝업 수정 완료");
    } else {
      toast.error("팝업 수정 실패");
    }
    return res.data;
  },

  // 팝업 삭제
  deletePopup: async (id: string): Promise<ApiResponse<void>> => {
    const url = `${POPUP_URL}/${id}`;
    const res = await API.delete<void>(url);
    return res;
  },

  // 팝업 상세 조회
  getPopupDetail: async (id: string): Promise<PopupDetailResDto> => {
    const url = `${POPUP_URL}/${id}`;
    const res = await API.get<PopupDetailResDto>(url);
    return res.data;
  },
}