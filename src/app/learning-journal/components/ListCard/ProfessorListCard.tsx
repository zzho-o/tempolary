"use client";

import {
  LearningJournalCalendarIcon,
  RightArrowIcon,
  SearchIcon,
} from "@/common/icons";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/learning-journal/components/CustomJournalAccordian";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ActionButton from "@/components/ActionButton/ActionButton";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  LearningJournalItemDto,
  ProfessorLearningJournalSubmissionItemDto,
  ProfessorLearningJournalSubmissionListDto,
  SUBMITTED_STATUSES,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { Badge } from "@/components/ui/badge";

export const WEEK_LIST = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
];

// 상수 정의
const TAB_TYPES = {
  ACTIVE_LEARNING_JOURNAL: "activeLearningJournal",
  MY_COURSES: "myCourses",
} as const;

interface ProfessorListCardProps {
  type: (typeof TAB_TYPES)[keyof typeof TAB_TYPES];
  selectedWeek: number | null;
  setSelectedWeek: (week: number | null) => void;

  // 필수 props
  id: string | number;
  title: string;

  // 선택적 props
  courseName?: string;
  journal?: LearningJournalItemDto;
  submissionsData?: ProfessorLearningJournalSubmissionListDto;
  isLoading?: boolean;
}

export default function ProfessorListCard({
  type,
  selectedWeek,
  setSelectedWeek,
  id,
  title,
  journal,
  submissionsData,
  isLoading,
}: ProfessorListCardProps) {
  const router = useRouter();
  const isActiveLearningJournal = type === TAB_TYPES.ACTIVE_LEARNING_JOURNAL;
  console.log("submissionsData from ProfessorListCard", submissionsData);

  // 검색 기능을 위한 상태 추가
  const [searchTerm, setSearchTerm] = useState("");
  const [appliedSearchTerm, setAppliedSearchTerm] = useState("");

  // 검색 핸들러
  const handleSearch = () => {
    setAppliedSearchTerm(searchTerm);
  };

  // 검색어로 필터링된 submissions
  const filteredSubmissions =
    submissionsData?.submissions?.filter(
      (submission: ProfessorLearningJournalSubmissionItemDto) => {
        if (!appliedSearchTerm.trim()) return true;
        return (
          submission.userName.includes(appliedSearchTerm) ||
          submission.userId.includes(appliedSearchTerm)
        );
      }
    ) || [];

  const handleWeekClick = (week: number) => {
    setSelectedWeek(week);
  };

  // 모바일 아코디언 컨텐츠 렌더링
  const renderMobileAccordionContent = () => {
    if (isActiveLearningJournal) {
      return (
        <AccordionContent className="flex flex-col gap-5 lg:hidden">
          {/* 검색 기능 */}
          <div className="flex items-center gap-2">
            <Input
              placeholder="Please enter your search term"
              className="placeholder:label2-regular placeholder:text-semantic-label-assistive"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />
            <ActionButton onClick={handleSearch}>
              <SearchIcon />
            </ActionButton>
          </div>

          {/* Edit 버튼 */}
          <Button
            className="bg-hy-blue-gray hover:bg-hy-blue-gray text-hy-blue disabled:bg-semantic-interaction-disabled disabled:text-semantic-label-disabled"
            onClick={() =>
              router.push(
                `/learning-journal/journals/${submissionsData?.journalId}/edit`
              )
            }
            disabled={!submissionsData?.isEditable}
          >
            Edit
          </Button>

          {/* 러닝 저널 제출 목록 */}
          <section className="flex flex-col gap-2">
            {filteredSubmissions.length > 0 ? (
              filteredSubmissions.map((submission) => {
                // 제출 여부 확인
                const isSubmitted = !!submission.submissionId;

                // 상태 표시 텍스트 매핑
                const getStatusDisplayText = (status: string) => {
                  switch (status) {
                    case "PENDING":
                      return "Pending";
                    case "NOT_SUBMITTED":
                      return "Not Submitted";
                    case "SAVED":
                      return "Saved";
                    case "SUBMITTED":
                      return "Submitted";
                    case "LATED":
                      return "Lated";
                    default:
                      return status;
                  }
                };

                return (
                  <div
                    key={submission.userId}
                    className="p-4 rounded-[8px] border border-semantic-line-non-opaque-primary flex gap-3 items-center"
                  >
                    <span className="headline1-bold text-semantic-label-regular shrink-0">
                      {submission.userName}
                    </span>
                    <span className="caption1-medium text-semantic-label-alternative">
                      {submission.userId.length > 10
                        ? `${submission.userId.slice(0, 10)}...`
                        : submission.userId}
                    </span>
                    <div className="ml-auto flex flex-1 items-center justify-center">
                      <Badge
                        variant={
                          isSubmitted
                            ? "learningJournal_positive"
                            : "learningJournal_negative"
                        }
                      >
                        {getStatusDisplayText(submission.status)}
                      </Badge>
                    </div>
                    <div className="w-4 shrink-0">
                      {isSubmitted && (
                        <RightArrowIcon
                          className="cursor-pointer"
                          onClick={() =>
                            router.push(
                              `/learning-journal/submissions/${submission.submissionId}`
                            )
                          }
                        />
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center text-gray-500 py-8">
                {appliedSearchTerm.trim()
                  ? `"${appliedSearchTerm}"에 해당하는 학생을 찾을 수 없습니다.`
                  : "제출된 러닝 저널이 없습니다."}
              </div>
            )}
          </section>
        </AccordionContent>
      );
    }

    // myCourses 타입인 경우
    return (
      <AccordionContent className="flex flex-col gap-5 lg:hidden">
        <div>
          <h3 className="label2-medium text-semantic-label-regular mb-2">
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
        </div>

        {/* 주차 선택 시 나타나는 컨텐츠 */}
        {selectedWeek && (
          <>
            {/* Create 버튼 또는 검색 + Edit 버튼 */}
            {submissionsData?.isCreatable ? (
              <Button
                variant="ghost"
                onClick={() => {
                  router.push(
                    `/learning-journal/course/${id}/${selectedWeek}/create`
                  );
                }}
                className="bg-hy-blue-gray hover:bg-hy-blue-gray/80 text-hy-blue rounded-[8px] cursor-pointer"
              >
                Create
              </Button>
            ) : (
              <>
                {/* 검색 기능 */}
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Please enter your search term"
                    className="placeholder:label2-regular placeholder:text-semantic-label-assistive"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleSearch();
                      }
                    }}
                  />
                  <ActionButton onClick={handleSearch}>
                    <SearchIcon />
                  </ActionButton>
                </div>

                {/* Edit 버튼 */}
                <Button
                  className="bg-hy-blue-gray hover:bg-hy-blue-gray text-hy-blue disabled:bg-semantic-interaction-disabled disabled:text-semantic-label-disabled"
                  onClick={() =>
                    router.push(
                      `/learning-journal/journals/${submissionsData?.journalId}/edit`
                    )
                  }
                  disabled={!submissionsData?.isEditable}
                >
                  Edit
                </Button>
              </>
            )}

            {/* 제출한 학생 목록 - isCreatable이 false일 때만 표시 */}
            {!submissionsData?.isCreatable && (
              <>
                {isLoading ? (
                  <div className="flex justify-center items-center py-8">
                    <div className="animate-spin w-8 h-8 border-4 border-hy-blue border-t-transparent rounded-full"></div>
                  </div>
                ) : filteredSubmissions && filteredSubmissions.length > 0 ? (
                  <section className="flex flex-col gap-2">
                    {filteredSubmissions.map((submission) => {
                      // 제출 여부 확인
                      const isSubmitted = SUBMITTED_STATUSES.includes(
                        submission.status
                      );

                      // 상태 표시 텍스트 매핑
                      const getStatusDisplayText = (status: string) => {
                        switch (status) {
                          case "PENDING":
                            return "Pending";
                          case "NOT_SUBMITTED":
                            return "Not Submitted";
                          case "SAVED":
                            return "Saved";
                          case "SUBMITTED":
                            return "Submitted";
                          case "LATED":
                            return "Lated";
                          default:
                            return status;
                        }
                      };

                      return (
                        <div
                          key={submission.userId}
                          className="p-4 rounded-[3px] border border-semantic-line-non-opaque-primary flex gap-3 items-center"
                        >
                          <span className="headline1-bold text-semantic-label-regular shrink-0">
                            {submission.userName}
                          </span>
                          <span className="caption1-medium text-semantic-label-alternative">
                            {submission.userId.length > 10
                              ? `${submission.userId.slice(0, 10)}...`
                              : submission.userId}
                          </span>
                          <div className="ml-auto flex flex-1 items-center justify-center">
                            <Badge
                              variant={
                                isSubmitted
                                  ? "learningJournal_positive"
                                  : "learningJournal_negative"
                              }
                            >
                              {getStatusDisplayText(submission.status)}
                            </Badge>
                          </div>
                          <div className="w-4 shrink-0">
                            {isSubmitted && (
                              <RightArrowIcon
                                className="cursor-pointer"
                                onClick={() =>
                                  router.push(
                                    `/learning-journal/submissions/${submission.submissionId}`
                                  )
                                }
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </section>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    {appliedSearchTerm.trim()
                      ? `"${appliedSearchTerm}"에 해당하는 학생을 찾을 수 없습니다.`
                      : "이 주차에는 제출된 답변이 없습니다."}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </AccordionContent>
    );
  };

  return (
    <AccordionItem
      value={`item-${id}`}
      className={cn(
        "flex flex-col gap-5 p-4 rounded-[8px] ring ring-semantic-line-non-opaque-primary shadow-[4px_6px_18px_0_rgba(0,0,0,0.06)] cursor-pointer active:ring-0 min-h-[84px]",
        isActiveLearningJournal ? "lg:min-h-[84px]" : "lg:min-h-[110px]"
      )}
    >
      <AccordionTrigger>
        <div className="flex justify-between items-center mb-3 lg:flex-col lg:items-start lg:gap-1">
          <p className="body2-reading-medium text-semantic-label-ragular lg:heading2-medium">
            {title}
          </p>
          {/* Active Learning Journal에서만 주차 정보 표시 */}
          {isActiveLearningJournal && journal?.week && (
            <span className="label2-medium text-semantic-label-neutral">
              {journal.week}주차
            </span>
          )}
        </div>

        {/* Active Learning Journal에서만 날짜 정보 표시 */}
        {isActiveLearningJournal && journal?.startDate && journal?.endDate && (
          <div className="flex items-center gap-2">
            <LearningJournalCalendarIcon />
            <div className="caption1-medium">
              <span className="text-semantic-label-assistive">
                {journal.startDate.split("T")[0]} -{" "}
              </span>
              <span className="text-red-60">
                {journal.endDate.split("T")[0]}
              </span>
            </div>
          </div>
        )}
      </AccordionTrigger>
      {renderMobileAccordionContent()}
    </AccordionItem>
  );
}
