"use client";

import { personalGroupAPI } from "@/api/personal_group/api";
import { LeftArrowIcon, SearchIcon } from "@/common/icons";
import ActionButton from "@/components/ActionButton/ActionButton";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import { PageLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/useDebounce";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import PersonalDetailNoticeMobile from "@/app/personal_group/components/PersonalDetailNotice/PersonalDetailNoticeMobile";
import PersonalDetailNoticeDesktop from "@/app/personal_group/components/PersonalDetailNotice/PersonalDetailNoticeDesktop";
import { useRouter } from "next/navigation";

interface NoticesInPersonalGroupPageProps {
  params: Promise<{
    personalGroupId: string;
  }>;
}

export default function NoticesInPersonalGroupPage({ params }: NoticesInPersonalGroupPageProps) {
  const router = useRouter();
  const [label, setLabel] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const debouncedSearchKeyword = useDebounce(searchKeyword, 500);

  const handleCreate = async () => {
    const { personalGroupId } = await params;
    router.push(`/personal_group/${personalGroupId}/new-notice`);
  };

  // 퍼스널 그룹 상세 조회
  const { data: personalGroupDetail } = useQuery({
    queryKey: ["personalGroup", params],
    queryFn: async () => {
      const { personalGroupId } = await params;
      return personalGroupAPI.getPersonalGroupDetail(personalGroupId);
    },
  });

  useEffect(() => {
    if (personalGroupDetail) {
      setLabel(personalGroupDetail.title);
    }
  }, [personalGroupDetail]);

  const breadcrumbItems = [{ label, isCurrentPage: true }];

  return (
    <PageLayout>
      {/* Breadcrumb */}
      <section className="flex items-center gap-3 mb-10">
        <LeftArrowIcon stroke="black" onClick={() => router.push("/personal_group")} className="cursor-pointer hidden lg:block" />
        <CommonBreadcrumb items={breadcrumbItems} />
      </section>

      {/* 헤더 */}
      <section className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-0 justify-between w-full mb-4">
        <div className="flex-1 body1-reading-bold lg:headline2-bold text-hy-blue">공지사항</div>
        <section className="flex items-center justify-end w-full lg:w-auto lg:mb-0">
          <div className="fixed bottom-0 left-0 right-0 bg-white px-[18px] py-[11px] flex justify-center items-center shadow-[0_-4px_6px_0_rgba(0,0,0,0.1)] rounded-t-[8px] lg:relative lg:p-0 lg:shadow-none">
            <Button
              variant="solid"
              size="medium"
              className="flex-1 body2-normal-bold bg-hy-blue-gray hover:bg-hy-blue-gray/90 text-hy-blue mr-5"
              onClick={handleCreate}>
              Create
            </Button>
          </div>

          <div className="flex gap-2 flex-1 items-center">
            <Input
              placeholder="Please enter your search term"
              className="flex-1 lg:w-[260px] h-[40px] placeholder:label2-regular placeholder:text-semantic-label-assistive"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />

            <ActionButton onClick={() => setSearchKeyword(searchKeyword)}>
              <SearchIcon />
            </ActionButton>
          </div>
        </section>
      </section>

      {/* 테이블 */}
      <div className="hidden lg:block">
        <PersonalDetailNoticeDesktop searchKeyword={debouncedSearchKeyword} params={params} />
      </div>
      <div className="lg:hidden">
        <PersonalDetailNoticeMobile searchKeyword={debouncedSearchKeyword} params={params} />
      </div>
    </PageLayout>
  );
}
