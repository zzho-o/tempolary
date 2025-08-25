import { PaginationResDto } from "@/api/dto";
import { personalGroupAPI } from "@/api/personal_group/api";
import { PersonalGroupNoticeListDto } from "@/api/personal_group/dto/personal_group.dto";
import { DotIcon, EyeIcon, PinnedIcon } from "@/common/icons";
import { LxpPagination } from "@/components/customUi/lxpPagination";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import { use } from "react";
import { useState } from "react";

interface PersonalGroupNoticeMobileProps {
  searchKeyword: string;
}

export default function PersonalDetailNoticeMobile({
  searchKeyword,
  params,
}: PersonalGroupNoticeMobileProps & { params: Promise<{ personalGroupId: string }> }) {
  const { personalGroupId } = use(params);
  const [page, setPage] = useState(1);
  const router = useRouter();

  // 퍼스널 그룹 내 공지사항 목록 조회
  const { data: noticeData } = useQuery<PaginationResDto<PersonalGroupNoticeListDto>>({
    queryKey: ["notices", page, searchKeyword],
    queryFn: () => personalGroupAPI.getNoticeInPersonalGroup(Number(personalGroupId), page, 10, searchKeyword, false, "createdAt"),
  });

  const renderNotice = () => {
    if (!noticeData?.items || noticeData.items.length === 0) {
      return <div className="text-center py-8 text-semantic-label-alternative">{searchKeyword ? "검색 결과가 없습니다." : "등록된 공지사항이 없습니다."}</div>;
    }

    // 정렬 규칙 적용: pinned 우선, pinned 중에서는 id 빠른 순, 나머지는 createdAt 느린 순
    const sortedItems = [...noticeData.items].sort((a, b) => {
      // 1. pinned 우선
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;

      // 2. pinned된 것 중에서는 id가 빠른 순
      if (a.pinned && b.pinned) {
        return a.id - b.id;
      }

      // 3. 그 외의 것은 createdAt이 느린 순
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return sortedItems.map((notice) => (
      <article
        key={notice.id}
        className={cn(
          "relative border border-semantic-line-non-opaque-primary pl-4 pt-4 pr-[22px] pb-[22px] shadow-[4px_6px_18px_0_rgba(0,0,0,0.06)] rounded-[8px] space-y-1",
          notice.pinned && "border-hy-blue",
        )}
        onClick={() => router.push(`/personal_group/${personalGroupId}/noticeDetail/${notice.id}`)}>
        {notice.pinned && <PinnedIcon className="absolute -top-[6px] -left-[6px]" />}
        <h3 className="body1-reading-medium text-semantic-label-regular truncate">{notice.title}</h3>
        <div className="flex items-center gap-2 caption1-medium text-semantic-label-alternative">
          <span>{format(notice.createdAt, "yyyy-MM-dd")}</span>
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
}
