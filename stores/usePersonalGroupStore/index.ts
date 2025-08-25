import { create } from "zustand";
import { PersonalGroupStore } from "./type.types";

export const usePersonalGroupStore = create<PersonalGroupStore>((set) => ({
  // 초기 상태
  selectedItemDetail: null,
  mobileOpenAccordionId: null,
  desktopOpenAccordionId: null,

  // setter들
  setSelectedItemDetail: (detail) => set({ selectedItemDetail: detail }),
  setMobileOpenAccordionId: (id) => set({ mobileOpenAccordionId: id }),
  setDesktopOpenAccordionId: (id) => set({ desktopOpenAccordionId: id }),

  // 편의 함수들
  clearSelectedItem: () => set({ selectedItemDetail: null }),
}));
