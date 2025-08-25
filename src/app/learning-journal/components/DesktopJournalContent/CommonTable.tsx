import {
  ProfessorLearningJournalSubmissionItemDto,
  SUBMITTED_STATUSES,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { Badge } from "@/components/ui/badge";
import { ListIcon, RightArrowIcon, SortIcon } from "@/common/icons";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";

// 정렬 타입 정의
type SortKey = "userName" | "subjectName";
type SortDirection = "asc" | "desc";

// 상태 필터 타입 정의
type StatusFilter =
  | "PENDING"
  | "NOT_SUBMITTED"
  | "SAVED"
  | "SUBMITTED"
  | "LATED";

// 상태 표시 텍스트 매핑
const STATUS_DISPLAY_TEXT: Record<StatusFilter, string> = {
  PENDING: "Pending",
  NOT_SUBMITTED: "Not Submitted",
  SAVED: "Saved",
  SUBMITTED: "Submitted",
  LATED: "Lated",
};

interface CommonTableProps {
  submissions: ProfessorLearningJournalSubmissionItemDto[];
  sortKey: SortKey;
  sortDirection: SortDirection;
  onSortChange: (key: SortKey, direction: SortDirection) => void;
  selectedStatuses: StatusFilter[];
  onStatusFilterChange: (statuses: StatusFilter[]) => void;
  hasSearchFilter?: boolean;
}

export default function CommonTable({
  submissions,
  sortKey,
  sortDirection,
  onSortChange,
  selectedStatuses,
  onStatusFilterChange,
  hasSearchFilter = false,
}: CommonTableProps) {
  const router = useRouter();
  // 드롭다운 열림/닫힘 상태 관리
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // 상태 필터링 및 정렬된 데이터
  const filteredAndSortedSubmissions = useMemo(() => {
    // 먼저 상태로 필터링
    let filtered = submissions;
    if (selectedStatuses.length > 0) {
      filtered = submissions.filter((submission) => {
        // submission.status는 이미 "PENDING" | "NOT_SUBMITTED" | "SAVED" | "SUBMITTED" | "LATED" 타입
        return selectedStatuses.includes(submission.status);
      });
    }

    // 그 다음 정렬
    if (!sortKey) return filtered;

    return [...filtered].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (sortDirection === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }, [submissions, selectedStatuses, sortKey, sortDirection]);

  // 필터링이 적용되었는지 확인
  const hasFilters = selectedStatuses.length > 0 || hasSearchFilter;

  // 상태 토글 핸들러
  const handleStatusToggle = (status: StatusFilter) => {
    if (selectedStatuses.includes(status)) {
      onStatusFilterChange(selectedStatuses.filter((s) => s !== status));
    } else {
      onStatusFilterChange([...selectedStatuses, status]);
    }
  };

  // 모든 상태 선택/해제 핸들러
  const handleSelectAll = () => {
    if (selectedStatuses.length === 5) {
      onStatusFilterChange([]);
    } else {
      onStatusFilterChange([
        "PENDING",
        "NOT_SUBMITTED",
        "SAVED",
        "SUBMITTED",
        "LATED",
      ]);
    }
  };

  // 제출 여부 확인 함수
  const isSubmitted = (status: StatusFilter) =>
    SUBMITTED_STATUSES.includes(status);

  // 적절한 메시지 결정
  const getEmptyMessage = () => {
    if (submissions.length === 0) {
      return "제출된 러닝 저널이 없습니다.";
    }
    if (hasFilters) {
      return "검색 조건에 맞는 데이터가 없습니다.";
    }
    return "제출된 러닝 저널이 없습니다.";
  };

  return (
    <div role="table" aria-label="학생 제출 현황" className="w-full">
      {/* 테이블 헤더 */}
      <div
        role="row"
        className="h-12 bg-semantic-fill-alternative label1-reading-medium text-semantic-label-neutral grid grid-cols-[1fr_1fr_1fr_1fr_120px] rounded-[8px] *:flex *:items-center *:justify-center"
      >
        <div
          role="columnheader"
          className="font-medium cursor-pointer"
          onClick={() => {
            const newDirection =
              sortKey === "userName" && sortDirection === "asc"
                ? "desc"
                : "asc";
            onSortChange("userName", newDirection);
          }}
        >
          학생명 <SortIcon className="w-4 h-4" />
        </div>
        <div
          role="columnheader"
          className="cursor-pointer"
          onClick={() => {
            const newDirection =
              sortKey === "subjectName" && sortDirection === "asc"
                ? "desc"
                : "asc";
            onSortChange("subjectName", newDirection);
          }}
        >
          과목명 <SortIcon className="w-4 h-4" />
        </div>
        <div role="columnheader">학번</div>
        <div role="columnheader">
          <div className="flex items-center gap-2">
            <span>상태</span>
            <DropdownMenu
              open={isDropdownOpen}
              onOpenChange={setIsDropdownOpen}
            >
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-2 cursor-pointer">
                  <ListIcon />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectAll();
                  }}
                  className="px-6 py-2"
                >
                  <Checkbox
                    checked={selectedStatuses.length === 5}
                    className="mr-2"
                  />
                  전체 선택
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={(e) => {
                    e.preventDefault();
                    handleStatusToggle("SUBMITTED");
                  }}
                  className="px-6 py-2"
                >
                  <Checkbox
                    checked={selectedStatuses.includes("SUBMITTED")}
                    className="mr-2"
                  />
                  Submitted
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={(e) => {
                    e.preventDefault();
                    handleStatusToggle("LATED");
                  }}
                  className="px-6 py-2"
                >
                  <Checkbox
                    checked={selectedStatuses.includes("LATED")}
                    className="mr-2"
                  />
                  Lated
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={(e) => {
                    e.preventDefault();
                    handleStatusToggle("SAVED");
                  }}
                  className="px-6 py-2"
                >
                  <Checkbox
                    checked={selectedStatuses.includes("SAVED")}
                    className="mr-2"
                  />
                  Saved
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={(e) => {
                    e.preventDefault();
                    handleStatusToggle("PENDING");
                  }}
                  className="px-6 py-2"
                >
                  <Checkbox
                    checked={selectedStatuses.includes("PENDING")}
                    className="mr-2"
                  />
                  Pending
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={(e) => {
                    e.preventDefault();
                    handleStatusToggle("NOT_SUBMITTED");
                  }}
                  className="px-6 py-2"
                >
                  <Checkbox
                    checked={selectedStatuses.includes("NOT_SUBMITTED")}
                    className="mr-2"
                  />
                  Not Submitted
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div role="columnheader"></div>
      </div>

      <div className="h-1" />

      {/* 테이블 바디 */}
      <div role="rowgroup" className="flex flex-col gap-1">
        {filteredAndSortedSubmissions.length > 0 ? (
          filteredAndSortedSubmissions.map((submission, index) => (
            <div
              key={submission.userId}
              role="row"
              className={cn(
                "h-12 label1-reading-medium text-semantic-label-regular grid grid-cols-[1fr_1fr_1fr_1fr_120px] border border-semantic-line-non-opaque-primary rounded-[8px] *:flex *:items-center *:justify-center",
                index !== filteredAndSortedSubmissions.length - 1 &&
                  "border-b border-semantic-line-non-opaque-primary"
              )}
            >
              <div role="cell" className="font-medium">
                {submission.userName}
              </div>
              <div role="cell">{submission.subjectName}</div>
              <div role="cell">{submission.userId}</div>
              <div role="cell">
                <Badge
                  variant={
                    submission.status === "PENDING" ||
                    submission.status === "NOT_SUBMITTED"
                      ? "learningJournal_negative"
                      : submission.status === "SAVED" ||
                          submission.status === "LATED"
                        ? "learningJournal_caution"
                        : "learningJournal_positive"
                  }
                  className="px-[7px] py-1"
                >
                  {STATUS_DISPLAY_TEXT[submission.status]}
                </Badge>
              </div>
              <div role="cell">
                {isSubmitted(submission.status) ? (
                  <RightArrowIcon
                    className="text-semantic-label-strong cursor-pointer"
                    onClick={() =>
                      router.push(
                        `/learning-journal/submissions/${submission.submissionId}`
                      )
                    }
                  />
                ) : (
                  <></>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="h-12 label1-reading-medium text-semantic-label-regular grid grid-cols-[1fr_1fr_1fr_1fr_120px] border border-semantic-line-non-opaque-primary rounded-[8px] *:flex *:items-center *:justify-center">
            <div role="cell" className="col-span-5 text-center text-gray-500">
              {getEmptyMessage()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
