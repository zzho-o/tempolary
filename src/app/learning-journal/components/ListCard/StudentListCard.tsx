"use client";

import {
  LearningJournalCalendarIcon,
  RightArrowIcon,
  CautionIcon,
} from "@/common/icons";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/learning-journal/components/CustomJournalAccordian";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDateTimeToDate } from "@/common/utils";
import {
  LearningJournalItemDto,
  StudentLearningJournalSubmissionDto,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { CourseItemDto } from "@/api/course/dto/course.dto";
import { useRouter } from "next/navigation";

export const WEEK_LIST = Array.from({ length: 16 }, (_, i) => i + 1);

interface StudentListCardProps {
  journal?: LearningJournalItemDto; // Incomplete List 탭에서만 사용
  course?: CourseItemDto; // My Courses 탭에서만 사용
  submissionData?: StudentLearningJournalSubmissionDto; // 제출물 데이터
  currentTab: string; // 현재 선택된 탭
  selectedWeek: number | null;
  setSelectedWeek: (week: number | null) => void;
}

export default function StudentListCard({
  journal,
  course,
  submissionData,
  currentTab,
  selectedWeek,
  setSelectedWeek,
}: StudentListCardProps) {
  const isIncompleteList = currentTab === "incompleteList";
  const isMyCourses = currentTab === "myCourses";
  const router = useRouter();

  // 상태 표시 텍스트 매핑
  const STATUS_DISPLAY_TEXT: Record<string, string> = {
    PENDING: "Pending",
    NOT_SUBMITTED: "Not Submitted",
    SAVED: "Saved",
    SUBMITTED: "Submitted",
    LATED: "Lated",
  };

  const handleWeekClick = (week: number) => {
    setSelectedWeek(week);
  };
  const rightArrowClickHandler = () => {
    const isSubmitted =
      submissionData?.status === "SUBMITTED" ||
      submissionData?.status === "LATED";
    if (isSubmitted) {
      router.push(
        `/learning-journal/submissions/${submissionData.submissionId}`
      );
    } else if (submissionData?.status === "SAVED") {
      router.push(
        `/learning-journal/journals/edit/${submissionData?.submissionId}`
      );
    } else {
      router.push(`/learning-journal/journals/${submissionData?.journalId}`);
    }
  };

  // 모바일 아코디언 컨텐츠 렌더링 - 단일 함수로 통합
  const renderMobileAccordionContent = () => {
    if (isIncompleteList) {
      return (
        <AccordionContent className="flex items-center justify-between p-4 ring ring-semantic-line-non-opaque-primary rounded-[8px] shadow-[4px_6px_18px_0_rgba(0,0,0,0.06)] lg:hidden">
          <div className="space-y-2">
            <p className="headline1-bold text-semantic-label-regular">
              {submissionData?.title}
            </p>
            <Badge
              variant={
                submissionData?.status === "PENDING" ||
                submissionData?.status === "NOT_SUBMITTED"
                  ? "learningJournal_negative"
                  : submissionData?.status === "SAVED" ||
                      submissionData?.status === "LATED"
                    ? "learningJournal_caution"
                    : "learningJournal_positive"
              }
              className="px-[7px] py-1"
            >
              {submissionData?.status
                ? STATUS_DISPLAY_TEXT[submissionData.status]
                : "Unknown"}
            </Badge>
          </div>
          <RightArrowIcon
            className="text-black"
            onClick={rightArrowClickHandler}
          />
        </AccordionContent>
      );
    }

    if (isMyCourses) {
      return (
        <AccordionContent className="flex flex-col gap-2 lg:hidden">
          <h3 className="label2-medium text-semantic-label-regular">
            주차선택
          </h3>
          <div className="flex h-[50px] bg-semantic-fill-alternative p-[6px] rounded-[8px] overflow-y-hidden lg:overflow-x-hidden">
            {WEEK_LIST.map((week) => (
              <div
                key={week}
                className={cn(
                  "flex justify-center items-center size-[38px] shrink-0 label1-reading-medium text-semantic-label-regular rounded-[10px] transition-all duration-300 ease-in-out",
                  selectedWeek === week && "bg-hy-blue text-white"
                )}
                onClick={() => handleWeekClick(week)}
              >
                {week}
              </div>
            ))}
          </div>

          {/* 주차 선택 시 나타나는 컨텐츠 */}
          {selectedWeek && submissionData && (
            <article className="flex items-center justify-between p-4 ring ring-semantic-line-non-opaque-primary rounded-[8px] shadow-[4px_6px_18px_0_rgba(0,0,0,0.06)] lg:hidden">
              <div className="space-y-2">
                <p className="headline1-bold text-semantic-label-regular">
                  {submissionData?.title}
                </p>
                <Badge
                  variant={
                    submissionData?.status === "PENDING" ||
                    submissionData?.status === "NOT_SUBMITTED"
                      ? "learningJournal_negative"
                      : submissionData?.status === "SAVED" ||
                          submissionData?.status === "LATED"
                        ? "learningJournal_caution"
                        : "learningJournal_positive"
                  }
                  className="px-[7px] py-1"
                >
                  {submissionData?.status
                    ? STATUS_DISPLAY_TEXT[submissionData.status]
                    : "Unknown"}
                </Badge>
              </div>
              <RightArrowIcon
                className="text-black"
                onClick={rightArrowClickHandler}
              />
            </article>
          )}
          {selectedWeek && !submissionData && (
            <div className="flex items-center gap-2 justify-center p-4 lg:hidden">
              <CautionIcon width={20} height={20} />
              <p className="text-semantic-label-neutral body2-reading-medium">
                러닝저널이 없습니다.
              </p>
            </div>
          )}
        </AccordionContent>
      );
    }

    return null;
  };

  // 제목과 부가 정보 렌더링 - 단일 함수로 통합
  const renderTitleAndInfo = () => {
    if (isIncompleteList && journal) {
      return (
        <>
          <div className="flex justify-between items-center mb-3 lg:flex-col lg:items-start lg:gap-1">
            <p className="body2-reading-medium text-semantic-label-ragular lg:heading2-medium">
              {journal.title}
            </p>
            <span className="text-semantic-label-neutral label2-medium">
              {journal.week}주차
            </span>
          </div>

          <div className="flex items-center gap-2">
            <LearningJournalCalendarIcon />
            <div className="caption1-medium">
              <span className="text-semantic-label-assistive">
                {formatDateTimeToDate(journal.startDate)} -{" "}
              </span>
              <span className="text-red-60">
                {formatDateTimeToDate(journal.endDate)}
              </span>
            </div>
          </div>
        </>
      );
    }

    if (isMyCourses && course) {
      return (
        <div className="flex justify-between items-center mb-3 lg:flex-col lg:items-start lg:gap-1">
          <p className="body2-reading-medium text-semantic-label-ragular lg:heading2-medium">
            {course.courseName}
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <AccordionItem
      value={`item-${journal?.journalId || course?.id}`}
      className={cn(
        "flex flex-col gap-5 p-4 rounded-[8px] ring ring-semantic-line-non-opaque-primary shadow-[4px_6px_18px_0_rgba(0,0,0,0.06)] cursor-pointer active:ring-0 min-h-[84px]",
        isIncompleteList ? "lg:min-h-[84px]" : "lg:min-h-[110px]"
      )}
    >
      <AccordionTrigger>{renderTitleAndInfo()}</AccordionTrigger>
      {renderMobileAccordionContent()}
    </AccordionItem>
  );
}
