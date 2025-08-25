import { API, API_TOKEN_AUTH } from "../api";
import { LoginReqDto, LoginResDto, OauthRoleResDto } from "./dto/index.dto";

/**
 * AUTH
 */
const AUTH_URL = "/auth";
export const apiAuth = {
  /**
   * 로그인 (Basic Authentication)
   */
  postLogin: async (credentials: LoginReqDto): Promise<LoginResDto> => {
    const url = `${AUTH_URL}/login`;

    // Basic Authentication 헤더 생성
    const basicToken = btoa(`${credentials.username}:${credentials.password}`);

    return API_TOKEN_AUTH.post(url, {}, {
      headers: {
        Authorization: `Basic ${basicToken}`,
      },
    })
      .then((res) => {
        if (res.success) {
          return res.data;
        } else {
          throw new Error(res.message);
        }
      })
      .catch((e) => {
        throw e;
      });
  },
  /**
   *
   * @returns
   * @returns
   */
  patchAuthProfile: async (id: string) => {
    const url = `${AUTH_URL}/profile`;

    return API.patch(url, { id })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
  },
  getAuthRedirect: async () => {
    const url = `${AUTH_URL}/redirect`;

    return API.get(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
  },

  getOauthRole: async (code: string): Promise<OauthRoleResDto[]> => {
    const url = `${AUTH_URL}/login/oauth/hyu/role`;

    return API.get(url, {
      params: {
        token: code
      }
    })
      .then((res) => {
        if (res.success) {
          return res.data;
        } else {
          throw new Error(res.message);
        }
      })
      .catch((e) => {
        throw e;
      });
  },

  postAuthOAuth: async (code: string, roleId: string): Promise<LoginResDto> => {
    const url = `${AUTH_URL}/login/oauth/hyu`;

    return API.post(url, {}, {
      params: {
        token: code,
        roleId: roleId
      }
    })
      .then((res) => {
        if (res.success) {
          return res.data;
        } else {
          throw new Error(res.message);
        }
      })
      .catch((e) => {
        throw e;
      });
  },
};