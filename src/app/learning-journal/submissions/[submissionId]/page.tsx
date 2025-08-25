"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { learningJournalAPI } from "@/api/learning_journal";
import LearningJournalSubmissionDetailClient from "./components/LearningJournalSubmissionDetailClient";

export default function LearningJournalSubmissionDetailPage() {
  const params = useParams();
  const submissionId = params.submissionId as string;

  // 러닝 저널 제출물 상세 정보 조회
  const { data: submissionDetail } = useQuery({
    queryKey: ["learningJournalSubmissionDetail", submissionId],
    queryFn: () =>
      learningJournalAPI.getLearningJournalSubmissionDetail(submissionId),
    enabled: !!submissionId,
  });

  // 러닝 저널 제출물 댓글 목록 조회
  const { data: comments } = useQuery({
    queryKey: ["learningJournalSubmissionComments", submissionId],
    queryFn: () =>
      learningJournalAPI.getLearningJournalSubmissionComments(submissionId, {
        page: 1,
        limit: 50, // 한 번에 50개 댓글 조회
      }),
    enabled: !!submissionId,
  });

  return (
    <LearningJournalSubmissionDetailClient
      submissionDetail={submissionDetail}
      comments={comments}
    />
  );
}
