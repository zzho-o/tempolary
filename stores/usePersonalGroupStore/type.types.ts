import { PersonalGroupDetailDto } from "@/api/personal_group/dto/personal_group.dto";

export interface PersonalGroupStore {
  // 데이터 저장 객체
  selectedItemDetail: PersonalGroupDetailDto | null;

  // UI 상태 관리
  mobileOpenAccordionId: string | null;
  desktopOpenAccordionId: string | null;

  // setter들
  setSelectedItemDetail: (detail: PersonalGroupDetailDto | null) => void;
  setMobileOpenAccordionId: (id: string | null) => void;
  setDesktopOpenAccordionId: (id: string | null) => void;

  // 편의 함수들
  clearSelectedItem: () => void;
}
