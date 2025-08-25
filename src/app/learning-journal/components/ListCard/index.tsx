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
import { LearningJournal } from "@/app/learning-journal/types";
import { useMemo } from "react";

export const WEEK_LIST = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

// 상수 정의
const TAB_TYPES = {
  INCOMPLETE_LIST: "imcompleteList",
  MY_COURSES: "myCourses",
} as const;

interface ListCardProps {
  journal: LearningJournal;
  type: (typeof TAB_TYPES)[keyof typeof TAB_TYPES];
  selectedWeek: number | null;
  setSelectedWeek: (week: number | null) => void;
}

export default function ListCard({
  journal,
  type,
  selectedWeek,
  setSelectedWeek,
}: ListCardProps) {
  const isIncompleteList = type === TAB_TYPES.INCOMPLETE_LIST;
  const isMyCourses = type === TAB_TYPES.MY_COURSES;

  // My Course에서는 주차 선택 시 journal 정보를 그대로 사용
  const getSelectedWeekJournal = useMemo(() => {
    if (isMyCourses && selectedWeek) {
      return journal;
    }
    return null;
  }, [isMyCourses, selectedWeek, journal]);

  const handleWeekClick = (week: number) => {
    setSelectedWeek(week);
  };

  // 모바일 아코디언 컨텐츠 렌더링
  const renderMobileAccordionContent = () => {
    if (isIncompleteList) {
      return (
        <AccordionContent className="flex items-center justify-between p-4 ring ring-semantic-line-non-opaque-primary rounded-[8px] shadow-[4px_6px_18px_0_rgba(0,0,0,0.06)] lg:hidden">
          <div className="space-y-2">
            <p className="headline1-bold text-semantic-label-regular">
              {journal.title}
            </p>
            <Badge variant="learningJournal_negative" className="px-[7px] py-1">
              {journal.status}
            </Badge>
          </div>
          <RightArrowIcon className="text-black" />
        </AccordionContent>
      );
    }

    // myCourses 타입인 경우
    return (
      <AccordionContent className="flex flex-col gap-2 lg:hidden">
        <h3 className="label2-medium text-semantic-label-regular">주차선택</h3>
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
        {selectedWeek && (
          <div className="mt-4 p-4 ring ring-semantic-line-non-opaque-primary rounded-[8px] shadow-[4px_6px_18px_0_rgba(0,0,0,0.06)] min-h-[92px]">
            {getSelectedWeekJournal ? (
              <div className="flex items-center justify-between">
                {/* 모바일에서 렌더링 */}
                <div className="space-y-2 lg:hidden">
                  <p className="headline1-bold text-semantic-label-regular">
                    {getSelectedWeekJournal.title}
                  </p>
                  <Badge
                    variant={
                      getSelectedWeekJournal.status === "submitted"
                        ? "learningJournal_positive"
                        : "learningJournal_negative"
                    }
                    className="px-[7px] py-1"
                  >
                    {getSelectedWeekJournal.status === "submitted"
                      ? "Submitted"
                      : getSelectedWeekJournal.status}
                  </Badge>
                </div>

                {/* 데스크탑에서 렌더링 */}
                <div className="lg:grid lg:grid-cols-4 hidden">
                  <div className="flex flex-col items-center">
                    <p className="headline1-bold text-semantic-label-regular">
                      {getSelectedWeekJournal.title}
                    </p>
                  </div>
                </div>

                <RightArrowIcon className="text-black" />
              </div>
            ) : (
              // 저널이 없는 경우
              <div className="w-full h-full flex items-center justify-center gap-1">
                <CautionIcon width={20} height={20} />
                <p className="text-semantic-label-neutral body2-reading-medium">
                  러닝저널이 없습니다.
                </p>
              </div>
            )}
          </div>
        )}
      </AccordionContent>
    );
  };

  return (
    <AccordionItem
      value={`item-${journal.id}`}
      className={cn(
        "flex flex-col gap-5 p-4 rounded-[8px] ring ring-semantic-line-non-opaque-primary shadow-[4px_6px_18px_0_rgba(0,0,0,0.06)] cursor-pointer active:ring-0 min-h-[84px]",
        isIncompleteList ? "lg:min-h-[84px]" : "lg:min-h-[110px]"
      )}
    >
      <AccordionTrigger>
        <div className="flex justify-between items-center mb-3 lg:flex-col lg:items-start lg:gap-1">
          <p className="body2-reading-medium text-semantic-label-ragular lg:heading2-medium">
            {journal.courseName}
          </p>
          {/* incompleteList 에서만 주차 정보 표시 */}
          {isIncompleteList && (
            <span className="label2-medium text-semantic-label-neutral">
              {journal.weekNumber}주차
            </span>
          )}
        </div>

        {/* incompleteList에서만 날짜 정보 표시 */}
        {isIncompleteList && (
          <div className="flex items-center gap-2">
            <LearningJournalCalendarIcon />
            <div className="caption1-medium">
              <span className="text-semantic-label-assistive">
                {journal.startDate} -{" "}
              </span>
              <span className="text-red-60">{journal.endDate}</span>
            </div>
          </div>
        )}
      </AccordionTrigger>
      {renderMobileAccordionContent()}
    </AccordionItem>
  );
}
