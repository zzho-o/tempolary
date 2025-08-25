"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import PageLayout from "@/components/layout/pageLayout/pageLayout";
import LearningJournalNewForm from "@/app/learning-journal/components/NewForm";
import { learningJournalAPI } from "@/api/learning_journal";
import { LearningJournalDetailResponseDto } from "@/api/learning_journal/dto/learning_journal.dto";

export default function LearningJournalEditPage() {
  const params = useParams();
  const journalId = params.journalId as string;

  const { data: journalData } = useQuery<LearningJournalDetailResponseDto>({
    queryKey: ["learning-journal", "detail", journalId],
    queryFn: () =>
      learningJournalAPI.getProfessorLearningJournalDetail(journalId),
    enabled: !!journalId,
  });

  return (
    <PageLayout>
      <LearningJournalNewForm journalData={journalData} />
    </PageLayout>
  );
}
