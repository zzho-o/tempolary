import { AuthUserDto, LoginResDto } from "@/api/auth";
import { MeetingHubDetailDto, MeetingHubResmDto } from "@/api/meeting_hub/dto/meeting_hub.dto";
import { WebinarDto } from "@/api/webinar/dto";

export type UserState = {
  name: string;
  role: string;
  signout: () => void;
};

export type ModalType =
  | "signInFailed"
  | "findPassword"
  | "posswordChanged"
  | "createWebinar"
  | "VODWebinar"
  | "VODWebinarEdit"
  | "categoryDelete"
  | "createPersonalGroup"
  | "joinModal"
  | "personalGroupEdit"
  | "deletePersonalGroup"
  | "createMeeting"
  | "meeting"
  | "editMeeting"
  | "deleteMeeting"
  | null;

export type ModalData = WebinarDto | CategoryDeleteData | MeetingHubDetailDto | MeetingHubResmDto | null;

export type CategoryDeleteData = {
  categoryToDelete: {
    id: string;
    name: string;
  };
  availableCategories: {
    id: string;
    name: string;
  }[];
  onConfirm: (replacement: string) => void;
};

export type ModalState = {
  isOpen: boolean;
  modalType: ModalType;
  modalData: ModalData;
  openModal: (type: ModalType, data?: ModalData) => void;
  closeModal: () => void;
};

// 인증 상태 관리 타입
export interface AuthState {
  user: AuthUserDto | null;
  isLoading: boolean;
  error: string | null;

  // 액션
  login: (username: string, password: string) => Promise<void>;
  loginOAuth: (userInfo: LoginResDto) => Promise<void>;
  logout: () => void;
  clearError: () => void;
  checkAuthStatus: () => boolean;
}
