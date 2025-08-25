import NewEditNoticeForm from "@/app/personal_group/components/NewEditNoticeForm";

interface CreateNoticePageProps {
  params: Promise<{
    personalGroupId: string;
  }>;
}

export default function CreateNoticePage({ params }: CreateNoticePageProps) {
  return <NewEditNoticeForm params={params} />;
}
