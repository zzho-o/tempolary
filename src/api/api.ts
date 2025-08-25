import axios, { InternalAxiosRequestConfig, AxiosError } from "axios";
import { tokenManager } from "@/lib/tokenManager";
import { AuthTokensDto } from "./auth";
import { toast } from "sonner";
// import * as T from "./dto";

export const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL + "/api/v1",
  timeout: 1000 * 10,
  headers: {
    accept: "application/json",
    "Content-Type": "application/json",
  },
});

export const API_TOKEN_AUTH = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL + "/api/v1",
  timeout: 1000 * 10,
  headers: {
    accept: "application/json",
    "Content-Type": "application/json",
  },
});

// 요청 인터셉터 - 자동 토큰 첨부
const reqInterceptor = (config: InternalAxiosRequestConfig) => {
  const accessToken = tokenManager.getAccessToken();

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
};

// 응답 인터셉터 - 토큰 만료 시 자동 갱신
const resInterceptor = async (error: AxiosError) => {
  console.log(error);
  const originalRequest = error.config as InternalAxiosRequestConfig & {
    _retry?: boolean;
  };

  if (
    error.response?.status === 401 &&
    originalRequest &&
    !originalRequest._retry
  ) {
    originalRequest._retry = true;

    try {
      // 토큰 갱신 시도
      const newTokens = await postRefreshToken();
      tokenManager.setTokens(newTokens);

      // 원래 요청 재시도
      if (originalRequest.headers) {
        originalRequest.headers.Authorization = `Bearer ${newTokens.accessToken}`;
      }
      return API_TOKEN_AUTH(originalRequest);
    } catch (refreshError) {
      // 갱신 실패 시 로그아웃 처리
      tokenManager.clearTokens();
      window.location.href = "/auth/signin";
      return Promise.reject(refreshError);
    }
  } else if (error.response?.status === 403) {
    toast.error("권한이 없습니다.");
    // tokenManager.clearTokens();
    // window.location.href = "/auth/signin";
    return Promise.reject(error);
  }

  return Promise.reject(error);
};

API.interceptors.request.use(reqInterceptor);
API.interceptors.response.use((response) => {
  //console.log(response);
  // Blob 타입 응답 처리
  if (response.config.responseType === "blob") {
    return response;
  }
  if (response.status === 201 || response.status === 200) {
    if (response.data.success) {
      return response.data;
    } else {
      // alert(response.data.message);
      return response.data;
    }
  }
  return response.data;
}, resInterceptor);

API_TOKEN_AUTH.interceptors.response.use((response) => {
  console.log(response);
  if (response.status === 201 || response.status === 200) {
    if (response.data.success) {
      return response.data;
    } else {
      // alert(response.data.message);
      return Promise.reject(response.data.message);
    }
  }
  return response.data;
}, resInterceptor);

/**
 * DEFAULT
 */

export const apiDefault = {
  get: async () => {
    const url = "/";
    return API.get(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
  },
  getAuth: async () => {
    const url = "/";
    return API_TOKEN_AUTH.get(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
  },
};

const postRefreshToken = async (): Promise<AuthTokensDto> => {
  const refreshToken = tokenManager.getRefreshToken();

  if (!refreshToken) {
    throw new Error("No refresh token available");
  }

  const url = "/auth/refresh";

  return API.post(
    url,
    {},
    {
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    }
  )
    .then((res) => res.data)
    .catch((e) => {
      throw e;
    });
};
