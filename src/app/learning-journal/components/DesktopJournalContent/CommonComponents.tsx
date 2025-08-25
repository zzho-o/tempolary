"use client";

import { RightArrowIcon } from "@/common/icons";
import Margin from "@/components/Margin";
import { Badge } from "@/components/ui/badge";
import { LearningJournal } from "@/app/learning-journal/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ActionButton from "@/components/ActionButton/ActionButton";
import { SearchIcon } from "@/common/icons";
import { ProfessorLearningJournalSubmissionListDto } from "@/api/learning_journal/dto/learning_journal.dto";
import { useRouter } from "next/navigation";

// 공통 테이블 컴포넌트
export const JournalTable = ({
  journal,
  columns = 4,
  showEvaluation = false,
  actionLabel = "Action",
}: {
  journal: LearningJournal;
  columns?: number;
  showEvaluation?: boolean;
  actionLabel?: string;
}) => (
  <div role="table" aria-label="러닝 저널 목록" className="w-full">
    <div
      role="rowgroup"
      className="bg-semantic-fill-alternative border-none h-12 rounded-t-[8px] overflow-hidden"
    >
      <div
        role="row"
        className={cn(
          "h-12 body1-reading-medium text-semantic-label-neutral *:flex *:items-center *:justify-center",
          columns === 4
            ? "grid grid-cols-4"
            : "grid grid-cols-[420px_1fr_1fr_1fr_1fr]"
        )}
      >
        <div role="columnheader">Learning Journal</div>
        <div role="columnheader">Due Date</div>
        <div role="columnheader">Status</div>
        {showEvaluation && <div role="columnheader">Evaluation</div>}
        <div role="columnheader">{actionLabel}</div>
      </div>
    </div>

    <Margin H={4} />

    <div
      role="rowgroup"
      className="border border-semantic-line-non-opaque-primary rounded-[8px] overflow-hidden"
    >
      <div
        role="row"
        className={cn(
          "h-12 label1-reading-medium text-semantic-label-regular *:flex *:items-center *:justify-center",
          columns === 4
            ? "grid grid-cols-4"
            : "grid grid-cols-[420px_1fr_1fr_1fr_1fr]"
        )}
      >
        <div role="cell">{journal.title}</div>
        <div role="cell">{journal.dueDate}</div>
        <div role="cell">
          <Badge variant="learningJournal_positive" className="px-[7px] py-1">
            {journal.status}
          </Badge>
        </div>
        {showEvaluation && (
          <div role="cell">
            <Badge variant="learningJournal_positive" className="px-[7px] py-1">
              Created
            </Badge>
          </div>
        )}
        <div role="cell">
          <RightArrowIcon className="text-semantic-label-strong" />
        </div>
      </div>
    </div>
  </div>
);

interface SearchAndEditSectionProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onSearch: () => void;
  submissionsData?: ProfessorLearningJournalSubmissionListDto;
}

export function SearchAndEditSection({
  searchTerm,
  onSearchChange,
  onSearch,
  submissionsData,
}: SearchAndEditSectionProps) {
  const router = useRouter();
  const onEditClick = () => {
    router.push(
      `/learning-journal/journals/${submissionsData?.journalId}/edit`
    );
  };

  return (
    <div className="flex gap-5 ml-auto">
      <Button
        className="bg-hy-blue-gray hover:bg-hy-blue-gray text-hy-blue disabled:bg-semantic-interaction-disabled disabled:text-semantic-label-disabled"
        onClick={onEditClick}
        disabled={!submissionsData?.isEditable}
      >
        Edit
      </Button>

      <div className="flex gap-2">
        <Input
          placeholder="Please enter your search term"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSearch();
            }
          }}
          className="min-w-[240px] placeholder:label2-regular placeholder:text-semantic-label-assistive"
        />
        <ActionButton onClick={onSearch}>
          <SearchIcon />
        </ActionButton>
      </div>
    </div>
  );
}

// 주차 선택 컴포넌트
export const WeekSelector = ({
  selectedWeek,
  onWeekSelect,
  weekList,
  marginBottom = 90,
}: {
  selectedWeek: number | null;
  onWeekSelect: (week: number) => void;
  weekList: number[];
  marginBottom?: number;
}) => (
  <div style={{ marginBottom: `${marginBottom}px` }}>
    <h3 className="label1-reading-bold text-semantic-label-regular mb-2">
      주차선택
    </h3>
    <div className="flex bg-semantic-fill-alternative px-5 py-3 rounded-[8px] justify-between">
      {weekList.map((week) => (
        <div
          key={week}
          className={cn(
            "flex justify-center items-center size-10 shrink-0 label1-reading-medium text-semantic-label-regular rounded-[10px] transition-all duration-300 ease-in-out cursor-pointer",
            selectedWeek === week && "bg-hy-blue text-white"
          )}
          onClick={() => onWeekSelect(week)}
        >
          {week}
        </div>
      ))}
    </div>
  </div>
);
