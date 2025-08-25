import { API } from "../api";
import { UserMeDto } from "./dto";

//  userMe 만 넣어뒀습니다
export const apiUsers = {
  /**
   * 현재 로그인한 사용자 정보 조회
   */
  getMe: async (): Promise<UserMeDto> => {
    const url = "/users/me";
    const response = await API.get(url);
    return response.data;
  },
};
