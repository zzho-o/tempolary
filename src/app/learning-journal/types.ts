export interface LearningJournal {
  id: number;
  title: string;
  dueDate: string;
  status: "pending" | "submitted" | "saved";
  courseName: string;
  weekNumber: number;
  startDate: string;
  endDate: string;
  content?: string;
}

export interface Course {
  id: number;
  name: string;
  totalWeeks: number;
  submittedWeeks: number[];
  weeklyJournals: {
    [weekNumber: number]: LearningJournal | null; // null은 해당 주차에 러닝 저널이 없음을 의미
  };
}
