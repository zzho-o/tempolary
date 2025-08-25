"use client";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import Margin from "@/components/Margin";
import NoticeHeader from "./NoticeHeader";
import { PaginationResDto } from "@/api/dto";
import { Button } from "@/components/ui/button";
import { NoticeResDto } from "@/api/notice/dto/notice.dto";
import { noticeAPI } from "@/api/notice/api";
import { LxpPagination } from "@/components/customUi/lxpPagination";
import { useRouter } from "next/navigation";
import { PageLayout } from "@/components/layout";
import { MobileBottomFloating } from "@/components";
import { NoticeTable } from "./components/NoticeTable";
import { NoticeCard } from "./components/NoticeCard";

const Notice = () => {
  const [selectedTabs, setSelectedTabs] = useState<number[]>([]);
  const [keyword, setKeyword] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);
  // const [pageSize, setPageSize] = useState(10);
  const router = useRouter();

  const { data: noticeData, isPending } = useQuery<
    PaginationResDto<NoticeResDto>
  >({
    queryKey: ["notices", page, 10, keyword, selectedTabs],
    queryFn: () =>
      noticeAPI.getNotice(
        10,
        page,
        selectedTabs.join(","), // categoryIds
        keyword, // keyword
        false, // showOnlyMyPosts
        "createdAt",
        "DESC"
      ),
    placeholderData: (prev) => prev,
    throwOnError: () => {
      return true;
    },
  });

  const breadcrumbItems = [{ label: "공지사항", isCurrentPage: true }];

  return (
    <PageLayout>
      <div className="flex items-center">
        <CommonBreadcrumb items={breadcrumbItems} />
        <Margin W={24} />
        <div className="heading2-medium flex items-center">
          <span>전체</span>
          <div className="flex items-center ml-2">
            <div className="text-hy-blue">
              <span>{noticeData?.meta.totalItems ?? 0}</span>
            </div>
            &nbsp;
            <span>건</span>
          </div>
        </div>
      </div>

      <Margin H={28} />
      <NoticeHeader
        setSelectedTabs={setSelectedTabs}
        setKeyword={setKeyword}
      />
      <Margin H={16} />

      {/* 데스크탑용 테이블 */}
      <div className="hidden lg:block">
        <NoticeTable 
          noticeData={noticeData?.items}
          isPending={isPending}
          page={page}
        />
      </div>

      {/* 모바일용 카드 */}
      <div className="lg:hidden">
        <NoticeCard 
          noticeData={noticeData?.items}
          isPending={isPending}
        />
      </div>
      <Margin H={40} />
      <LxpPagination
        className="flex-1"
        setPage={setPage}
        totalPages={noticeData?.meta.totalPages || 1}
        page={page}
      />

      <div className="lg:hidden mb-[130px]" />

      {/* 모바일 페이지 하단 버튼 */}
      <MobileBottomFloating>
        <Button variant="hy"
          className="w-full bg-hy-blue-gray text-hy-blue"
          onClick={() => {
            router.push('/notice/new-notice');
          }}>
          Create
        </Button>
      </MobileBottomFloating>
    </PageLayout>
  );
};

export default Notice;
