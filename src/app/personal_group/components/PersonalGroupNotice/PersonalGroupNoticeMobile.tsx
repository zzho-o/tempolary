import { PaginationResDto } from "@/api/dto";
import { personalGroupAPI } from "@/api/personal_group/api";
import { PersonalGroupNoticeDto } from "@/api/personal_group/dto/personal_group.dto";
import { DotIcon, EyeIcon, PinnedIcon } from "@/common/icons";
import { formatDateTimeToDate } from "@/common/utils/dateUtile";
import { LxpPagination } from "@/components/customUi/lxpPagination";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface PersonalGroupNoticeMobileProps {
  searchKeyword: string;
}

const PersonalGroupNoticeMobile = ({ searchKeyword }: PersonalGroupNoticeMobileProps) => {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const router = useRouter();

  // 공지사항 목록 조회
  const { data: noticeData } = useQuery<PaginationResDto<PersonalGroupNoticeDto>>({
    queryKey: ["notices", page, pageSize, searchKeyword],
    queryFn: () =>
      personalGroupAPI.getPersonalGroupNotice(
        pageSize,
        page,
        undefined, // categoryIds
        searchKeyword || undefined, // keyword
        false, // showOnlyMyPosts
        "createdAt",
        "DESC",
      ),
    placeholderData: (prev) => prev,
  });

  const renderNotice = () => {
    if (!noticeData?.items || noticeData.items.length === 0) {
      return (
        <div className="text-center py-8 text-semantic-label-alternative">{searchKeyword.trim() ? "검색 결과가 없습니다." : "등록된 공지사항이 없습니다."}</div>
      );
    }

    // pinned가 true인 항목을 맨 위에 배치하고, id가 큰 순서대로 정렬
    const sortedItems = [...noticeData.items].sort((a, b) => {
      // pinned가 true인 항목을 우선적으로 맨 위에 배치
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;

      // 둘 다 pinned이거나 둘 다 pinned가 아닌 경우, id가 큰 순서대로 정렬
      return b.id - a.id;
    });

    return sortedItems.map((notice) => (
      <article
        key={notice.id}
        className={cn(
          "relative border border-semantic-line-non-opaque-primary pl-4 pt-4 pr-[22px] pb-[22px] shadow-[4px_6px_18px_0_rgba(0,0,0,0.06)] rounded-[8px] space-y-1",
          notice.pinned && "border-hy-blue",
        )}
        onClick={() => router.push(`/personal_group/${notice.personalgroupid}/noticeDetail/${notice.id}`)}>
        {notice.pinned && <PinnedIcon className="absolute -top-[6px] -left-[6px]" />}
        <h3 className="body1-reading-medium text-semantic-label-regular truncate">{notice.title}</h3>
        <div className="flex items-center gap-2 caption1-medium text-semantic-label-alternative">
          <span>{formatDateTimeToDate(notice.createdAt)}</span>
          <DotIcon />
          <div className="flex items-center gap-1">
            <EyeIcon />
            {notice.viewCount}
          </div>
        </div>
      </article>
    ));
  };

  return (
    <>
      <section className="space-y-2 mb-7">{renderNotice()}</section>
      <div className="flex justify-center items-center">
        <LxpPagination className="flex-1" setPage={setPage} totalPages={noticeData?.meta.totalPages || 1} page={page} />
      </div>
    </>
  );
};

export default PersonalGroupNoticeMobile;
