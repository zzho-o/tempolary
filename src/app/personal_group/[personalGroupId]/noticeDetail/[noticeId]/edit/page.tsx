"use client";

import { personalGroupAPI } from "@/api/personal_group/api";
import NewEditNoticeForm from "@/app/personal_group/components/NewEditNoticeForm";
import { useQuery } from "@tanstack/react-query";
import { use } from "react";

interface EditNoticePageProps {
  params: Promise<{
    personalGroupId: string;
    noticeId: string;
  }>;
}

export default function EditNoticePage({ params }: EditNoticePageProps) {
  const { personalGroupId, noticeId } = use(params);
  // 공지사항 상세 조회
  const { data: personalGroupNoticeDetail } = useQuery({
    queryKey: ["personalGroupNoticeDetail", personalGroupId, noticeId],
    queryFn: () => personalGroupAPI.getNoticeDetail(Number(personalGroupId), Number(noticeId)),
  });

  return <NewEditNoticeForm params={params} personalGroupNoticeDetail={personalGroupNoticeDetail} />;
}
