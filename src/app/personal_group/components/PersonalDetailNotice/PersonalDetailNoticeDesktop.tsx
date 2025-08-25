import { PaginationResDto } from "@/api/dto";
import { personalGroupAPI } from "@/api/personal_group/api";
import { PersonalGroupNoticeListDto } from "@/api/personal_group/dto/personal_group.dto";
import { SortOrder } from "@/api/dto/common";
import { LxpPagination } from "@/components/customUi/lxpPagination";
import Margin from "@/components/Margin";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PinnedIcon, SortIcon } from "@/common/icons";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { use } from "react";
import { useState } from "react";
import { ClipIcon } from "@/common/icons/noticeIcon";
import { formatDateTimeToDate, formatTimeToTimeFormat } from "@/common/utils/dateUtile";

interface PersonalGroupNoticeDesktopProps {
  searchKeyword: string;
}

export default function PersonalDetailNoticeDesktop({
  searchKeyword,
  params,
}: PersonalGroupNoticeDesktopProps & { params: Promise<{ personalGroupId: string }> }) {
  const { personalGroupId } = use(params);
  const [page, setPage] = useState(1);
  const [sortDirection, setSortDirection] = useState<SortOrder>(SortOrder.DESC);
  const router = useRouter();

  // 퍼스널 그룹 내 공지사항 목록 조회
  const { data: noticeData, isPending } = useQuery<PaginationResDto<PersonalGroupNoticeListDto>>({
    queryKey: ["notices", page, searchKeyword, sortDirection],
    queryFn: () => personalGroupAPI.getNoticeInPersonalGroup(Number(personalGroupId), page, 10, searchKeyword, false, "createdAt", sortDirection),
  });

  // 정렬 방향 토글
  const handleSortToggle = () => {
    setSortDirection((prev) => (prev === SortOrder.DESC ? SortOrder.ASC : SortOrder.DESC));
  };

  // 테이블 바디 렌더링 함수
  const renderTableBody = () => {
    const filteredItems = noticeData?.items || [];

    if (filteredItems.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="text-center py-8 text-semantic-label-alternative">
            {searchKeyword.trim() ? "검색 결과가 없습니다." : "등록된 공지사항이 없습니다."}
          </TableCell>
        </TableRow>
      );
    }

    // 정렬 규칙 적용: pinned 우선, pinned 중에서는 id 빠른 순, 나머지는 createdAt 느린 순
    const sortedItems = [...filteredItems].sort((a, b) => {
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

    return sortedItems.map((notice, idx) => (
      <TableRow
        key={idx}
        className={cn("h-15 cursor-pointer", notice.pinned && "bg-semantic-fill-alternative")}
        onClick={() => {
          router.push(`/personal_group/${personalGroupId}/noticeDetail/${notice.id}`);
        }}>
        <TableCell className="w-[6.25%] text-center">
          {notice.pinned ? (
            <div className="flex justify-center">
              <PinnedIcon width={20} height={20} />
            </div>
          ) : (
            notice.id
          )}
        </TableCell>
        <TableCell className="w-[53.9%] pl-4">{notice.title}</TableCell>
        <TableCell className="w-[7.8%] text-center">
          <div className="flex justify-center items-center">{notice.hasFile ? <ClipIcon /> : null}</div>
        </TableCell>
        <TableCell className="w-[18.75%] text-center">
          <div className="flex items-center justify-center gap-3">
            <span>{formatDateTimeToDate(notice.createdAt)}</span>
            <span>{formatTimeToTimeFormat(notice.createdAt.split("T")[1])}</span>
          </div>
        </TableCell>
        <TableCell className="w-[13.3%] text-center">{notice.viewCount}</TableCell>
      </TableRow>
    ));
  };

  return (
    <>
      <Table className="bg-transparent border-[1px] border-semantic-line-non-opaque-primary border-r-0 border-l-0 mb-[16px] w-full">
        <TableHeader>
          <TableRow className="border-b border-semantic-line-non-opaque-primary hover:bg-white h-[60px]">
            <TableHead className="w-[6.25%] text-center">NO</TableHead>
            <TableHead className="w-[53.9%] text-center">Title</TableHead>
            <TableHead className="w-[7.8%] text-center">Attachment</TableHead>
            <TableHead className="w-[18.75%] text-center">
              <div className="flex items-center justify-center">
                <span>Creation date</span>
                <button onClick={handleSortToggle} className="ml-2 p-1 hover:bg-gray-100 rounded transition-colors">
                  <SortIcon fill={sortDirection === SortOrder.DESC ? "#171719" : "#0626A9"} width={20} height={20} className="cursor-pointer" />
                </button>
              </div>
            </TableHead>
            <TableHead className="w-[13.3%] text-center">View</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody className={isPending ? "opacity-50" : ""}>{renderTableBody()}</TableBody>
      </Table>
      <Margin H={40} />
      <div className="flex justify-center items-center">
        <LxpPagination className="flex-1" setPage={setPage} totalPages={noticeData?.meta.totalPages || 1} page={page} />
      </div>
    </>
  );
}
