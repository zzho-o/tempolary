import { API } from "../api";
import { ApiResponse } from "../dto/common/common";
import { PaginationResDto } from "../dto";
import { AddUserReqDto, InviteeResDto, UserResDto } from "./dto/user.dto";
import {
  ChangePasswordReqDto,
  ProfileResDto,
  ProfileUpdateReqDto,
} from "./dto/profile.dto";

export const USER_URL = "/users";

export const userApi = {
  getUser: async (
    limit: number,
    page: number,
    keyword?: string,
    userRegisterType?: string,
    role?: string,
    sortOrder?: string,
    sortType?: string
  ): Promise<PaginationResDto<UserResDto>> => {
    const url = `${USER_URL}`;
    const res = await API.get<PaginationResDto<UserResDto>>(url, {
      params: {
        limit,
        page,
        keyword: keyword || undefined,
        registerType: userRegisterType || undefined,
        role: role || undefined,
        sortOrder: sortOrder || undefined,
        sortType: sortType || undefined,
      },
    })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },
  addUser: async (data: AddUserReqDto): Promise<ApiResponse<void>> => {
    const url = `${USER_URL}/general-user`;
    const res = await API.post(url, data)
      .then((res) => res)
      .catch((e) => {
        throw e;
      });
    return res;
  },
  updateUser: async (userId: string, data: AddUserReqDto): Promise<void> => {
    const url = `${USER_URL}/general-user/${userId}`;
    await API.patch(url, data)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
  },
  deleteUser: async (userId: string): Promise<void> => {
    const url = `${USER_URL}/general-user/${userId}`;
    await API.delete(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
  },

  addUserBulk: async (data: FormData): Promise<ApiResponse<void>> => {
    const url = `${USER_URL}/general-users/excel`;
    const res = await API.post(url, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data;
  },
  downloadSampleExcel: async (): Promise<Blob> => {
    const url = `${USER_URL}/general-users/sample-excel`;
    const res = await API.get(url, {
      responseType: "blob",
    })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  // profile
  getProfile: async (): Promise<ProfileResDto> => {
    const url = `${USER_URL}/profile`;
    const res = await API.get<ProfileResDto>(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },
  updateProfile: async (
    data: ProfileUpdateReqDto
  ): Promise<ApiResponse<void>> => {
    const url = `${USER_URL}/profile`;
    const res = await API.patch(url, data)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },
  changePassword: async (
    data: ChangePasswordReqDto
  ): Promise<boolean> => {
    const url = `${USER_URL}/password`;
    const res = await API.patch(url, data)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  getInvitees: async (keyword?: string): Promise<InviteeResDto[]> => {
    const url = `${USER_URL}/invitees?keyword=${keyword}`;
    const res = await API.get<PaginationResDto<InviteeResDto>>(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res.items;
  },

  logout: async (): Promise<ApiResponse<void>> => {
    const url = `${USER_URL}/logout`;
    const res = await API.post(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },
};
