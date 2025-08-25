"use client";

import { useAuthStore } from "@/stores/useStore";
import StudentLearningJournalPage from "./components/StudentLearningJournalPage";
import ProfessorLearningJournalPage from "./components/ProfessorLearningJournalPage";

export default function LearningJournalPage() {
  // 스토어에서 사용자 정보 가져오기
  const { user } = useAuthStore();

  // 사용자 역할에 따른 컴포넌트 렌더링
  if (user?.role === "교수") {
    return <ProfessorLearningJournalPage />;
  } else {
    return <StudentLearningJournalPage />;
  }
}
