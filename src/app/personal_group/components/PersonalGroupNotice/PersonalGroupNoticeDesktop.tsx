import { PaginationResDto } from "@/api/dto";
import { personalGroupAPI } from "@/api/personal_group/api";
import { PersonalGroupNoticeDto } from "@/api/personal_group/dto/personal_group.dto";
import { SortOrder } from "@/api/dto/common";
import { LxpPagination } from "@/components/customUi/lxpPagination";
import Margin from "@/components/Margin";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PinnedIcon, SortIcon } from "@/common/icons";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ClipIcon } from "@/common/icons/noticeIcon";

interface PersonalGroupNoticeDesktopProps {
  searchKeyword: string;
}

const PersonalGroupNoticeDesktop = ({ searchKeyword }: PersonalGroupNoticeDesktopProps) => {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [sortDirection, setSortDirection] = useState<SortOrder>(SortOrder.DESC);
  const router = useRouter();

  // 공지사항 목록 조회
  const { data: noticeData, isPending } = useQuery<PaginationResDto<PersonalGroupNoticeDto>>({
    queryKey: ["notices", page, pageSize, searchKeyword, sortDirection],
    queryFn: () =>
      personalGroupAPI.getPersonalGroupNotice(
        pageSize,
        page,
        undefined, // categoryIds
        searchKeyword || undefined, // keyword
        false, // showOnlyMyPosts
        "createdAt",
        sortDirection,
      ),
    placeholderData: (prev) => prev,
  });

  // 정렬 방향 토글
  const handleSortToggle = () => {
    setSortDirection((prev) => {
      const newDirection = prev === SortOrder.DESC ? SortOrder.ASC : SortOrder.DESC;
      return newDirection;
    });
  };

  // 테이블 바디 렌더링 함수
  const renderTableBody = () => {
    const filteredItems = noticeData?.items || [];

    if (filteredItems.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={7} className="text-center py-8 text-semantic-label-alternative">
            {searchKeyword.trim() ? "검색 결과가 없습니다." : "등록된 공지사항이 없습니다."}
          </TableCell>
        </TableRow>
      );
    }

    // pinned가 true인 항목을 맨 위에 배치하고, id가 큰 순서대로 정렬
    const sortedItems = [...filteredItems].sort((a, b) => {
      // pinned가 true인 항목을 우선적으로 맨 위에 배치
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;

      // 둘 다 pinned이거나 둘 다 pinned가 아닌 경우, id가 큰 순서대로 정렬
      return b.id - a.id;
    });

    return sortedItems.map((notice, idx) => (
      <TableRow
        key={idx}
        className={cn("h-15 cursor-pointer", notice.pinned && "bg-semantic-fill-alternative")}
        onClick={() => {
          router.push(`/personal_group/${notice.personalgroupid}/noticeDetail/${notice.id}`);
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
        <TableCell className="w-[40.625%] min-w-[40.625%] max-w-[40.625%] text-center">
          <div className="truncate overflow-hidden" title={notice.title}>
            {notice.title}
          </div>
        </TableCell>
        <TableCell className="w-[13.28%] min-w-[13.28%] max-w-[13.28%] text-center">
          <div className="truncate overflow-hidden" title={notice.personalGroupTitle}>
            {notice.personalGroupTitle}
          </div>
        </TableCell>
        <TableCell className="w-[7.81%] text-center">
          <div className="flex justify-center items-center">{notice.hasFile ? <ClipIcon /> : null}</div>
        </TableCell>
        <TableCell className="w-[18.75%] text-center">{new Date(notice.createdAt).toLocaleDateString()}</TableCell>
        <TableCell className="w-[13.28%] text-center">{notice.viewCount}</TableCell>
      </TableRow>
    ));
  };

  return (
    <>
      <Table className="bg-transparent border-[1px] border-semantic-line-non-opaque-primary border-r-0 border-l-0 mb-[16px] w-full table-fixed">
        <TableHeader>
          <TableRow className="border-b border-semantic-line-non-opaque-primary hover:bg-white h-[60px]">
            <TableHead className="w-[6.25%] text-center">NO</TableHead>
            <TableHead className="w-[40.625%] text-center">Title</TableHead>
            <TableHead className="w-[13.28%] text-center">그룹명</TableHead>
            <TableHead className="w-[7.81%] text-center">Attachment</TableHead>
            <TableHead className="w-[18.75%] text-center">
              <div className="flex items-center justify-center">
                <span>Creation date</span>
                <SortIcon
                  fill={sortDirection === SortOrder.DESC ? "#171719" : "#0626A9"}
                  width={20}
                  height={20}
                  className="cursor-pointer hover:bg-semantic-label-assistive/20 rounded-[4px]"
                  onClick={() => handleSortToggle()}
                />
              </div>
            </TableHead>
            <TableHead className="w-[13.28%] text-center">View</TableHead>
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
};

export default PersonalGroupNoticeDesktop;
