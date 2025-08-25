import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { apiAuth, LoginResDto } from "@/api/auth";
import { tokenManager } from "@/lib/tokenManager";
import { encryptData, decryptData } from "@/lib/crypto";
import { clearPanoptoCookies } from "@/common/utils/cookes";

import type { ModalState, UserState, AuthState } from "./type";

// 암호화된 스토리지 구현
const encryptedStorage = {
  getItem: async (name: string): Promise<string | null> => {
    const encrypted = sessionStorage.getItem(name);
    if (!encrypted) return null;
    return decryptData(encrypted);
  },
  setItem: async (name: string, value: string): Promise<void> => {
    const encrypted = encryptData(value);
    sessionStorage.setItem(name, encrypted);
  },
  removeItem: async (name: string): Promise<void> => {
    sessionStorage.removeItem(name);
  },
};

export const useUserStore = create<UserState>((set) => ({
  name: "홍길동",
  role: "학습자",
  signout: () => set({ name: "", role: "" }),
}));

export const useModalStore = create<ModalState>((set) => ({
  isOpen: false,
  modalType: null,
  modalData: null,
  openModal: (type, data = null) =>
    set({ isOpen: true, modalType: type, modalData: data }),
  closeModal: () => set({ isOpen: false, modalType: null, modalData: null }),
}));

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,

      login: async (username: string, password: string) => {
        set({ isLoading: true, error: null });

        try {
          const response = await apiAuth.postLogin({ username, password });

          // 토큰 저장 (tokenManager가 자동으로 인증 상태 업데이트)
          tokenManager.setTokens(response);

          // 사용자 정보 설정 (실제 프로젝트에서는 토큰에서 추출하거나 별도 API 호출)
          const user = {
            name: response.username,
            role: response.role,
            isAuthenticated: true,
          };

          set({ user, isLoading: false });
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "로그인에 실패했습니다.";
          set({ error: errorMessage, isLoading: false });
          throw error;
        }
      },

      loginOAuth: async (userInfo: LoginResDto) => {
        tokenManager.setTokens(userInfo);

        const user = {
          name: userInfo.username,
          role: userInfo.role,
          isAuthenticated: true,
        };

        set({ user, isLoading: false });
      },

      logout: () => {
        // 토큰 삭제 (tokenManager가 자동으로 인증 상태 업데이트)
        tokenManager.clearTokens();
        
        // 파놉토 관련 쿠키 정리
        clearPanoptoCookies();
        
        set({ user: null, error: null });
      },

      clearError: () => {
        set({ error: null });
      },

      checkAuthStatus: () => {
        return tokenManager.isAuthenticated();
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => encryptedStorage),
    }
  )
);
