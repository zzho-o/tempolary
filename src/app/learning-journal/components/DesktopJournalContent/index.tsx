import { StudentLearningJournalSubmissionDto } from "@/api/learning_journal/dto/learning_journal.dto";
import { Badge } from "@/components/ui/badge";
import { WeekSelector } from "@/app/learning-journal/components/DesktopJournalContent/CommonComponents";
import { formatDateTimeToDate } from "@/common/utils";
import { CourseListResDto } from "@/api/course/dto/course.dto";
import { CautionIcon, RightArrowIcon } from "@/common/icons";
import { useRouter } from "next/navigation";

// 상수 정의
const TAB_TYPES = {
  INCOMPLETE_LIST: "incompleteList",
  MY_COURSES: "myCourses",
} as const;

// 16주차 목록 생성
const WEEK_LIST = Array.from({ length: 16 }, (_, i) => i + 1);

interface DesktopJournalContentProps {
  currentTab: string;
  selectedWeek: number | null;
  setSelectedWeek: (week: number | null) => void;
  submissionData?: StudentLearningJournalSubmissionDto;
  coursesData?: CourseListResDto;
  selectedCourseId?: number | null;
}

export default function StudentDesktopContent({
  currentTab,
  selectedWeek,
  setSelectedWeek,
  submissionData,
  coursesData,
  selectedCourseId,
}: DesktopJournalContentProps) {
  const isIncompleteList = currentTab === TAB_TYPES.INCOMPLETE_LIST;
  const isMyCourses = currentTab === TAB_TYPES.MY_COURSES;
  const router = useRouter();
  console.log(submissionData);

  const rightArrowClickHandler = () => {
    if (submissionData?.submissionId && submissionData.status === "SUBMITTED") {
      router.push(
        `/learning-journal/submissions/${submissionData.submissionId}`
      );
    } else if (
      submissionData?.submissionId &&
      submissionData.status === "SAVED"
    ) {
      router.push(
        `/learning-journal/journals/edit/${submissionData.submissionId}`
      );
    } else {
      router.push(`/learning-journal/journals/${submissionData?.journalId}`);
    }
  };

  // 상태 표시 텍스트 매핑
  const STATUS_DISPLAY_TEXT: Record<string, string> = {
    PENDING: "Pending",
    NOT_SUBMITTED: "Not Submitted",
    SAVED: "Saved",
    SUBMITTED: "Submitted",
    LATED: "Lated",
  };

  // incompleteList 테이블 렌더링
  const renderIncompleteListTable = () => {
    if (!submissionData) return null;

    return (
      <div role="table" aria-label="러닝 저널 제출물" className="w-full">
        {/* 테이블 헤더 */}
        <div
          role="row"
          className="h-12 bg-semantic-fill-alternative label1-reading-medium text-semantic-label-neutral grid grid-cols-[1fr_1fr_1fr_1fr] rounded-[8px] *:flex *:items-center *:justify-center"
        >
          <div role="columnheader" className="font-medium">
            Learning Journal
          </div>
          <div role="columnheader">Due Date</div>
          <div role="columnheader">Status</div>
        </div>

        <div className="h-1" />

        {/* 테이블 바디 */}
        <div role="rowgroup" className="flex flex-col gap-1">
          <div
            role="row"
            className="h-12 label1-reading-medium text-semantic-label-regular grid grid-cols-[1fr_1fr_1fr_1fr] border border-semantic-line-non-opaque-primary rounded-[8px] *:flex *:items-center *:justify-center"
          >
            <div role="cell" className="font-medium">
              {submissionData.title}
            </div>
            <div role="cell">
              {formatDateTimeToDate(submissionData.endDate)}
            </div>
            <div role="cell">
              <Badge
                variant={
                  submissionData.status === "PENDING" ||
                  submissionData.status === "NOT_SUBMITTED"
                    ? "learningJournal_negative"
                    : submissionData.status === "SAVED" ||
                        submissionData.status === "LATED"
                      ? "learningJournal_caution"
                      : "learningJournal_positive"
                }
                className="px-[7px] py-1"
              >
                {STATUS_DISPLAY_TEXT[submissionData.status]}
              </Badge>
            </div>
            <div role="cell">
              <RightArrowIcon
                onClick={rightArrowClickHandler}
                className="cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  // myCourses 컨텐츠 렌더링
  const renderMyCoursesContent = () => {
    if (!coursesData) return null;

    return (
      <div>
        {selectedCourseId && (
          <WeekSelector
            selectedWeek={selectedWeek}
            onWeekSelect={setSelectedWeek}
            weekList={WEEK_LIST}
            marginBottom={90}
          />
        )}

        {selectedWeek && submissionData && (
          <div role="table" aria-label="러닝 저널 제출물" className="w-full">
            {/* 테이블 헤더 */}
            <div
              role="row"
              className="h-12 bg-semantic-fill-alternative label1-reading-medium text-semantic-label-neutral grid grid-cols-[420px_1fr_1fr_1fr_1fr] rounded-[8px] *:flex *:items-center *:justify-center"
            >
              <div role="columnheader" className="font-medium">
                Learning Journal
              </div>
              <div role="columnheader">Due Date</div>
              <div role="columnheader">Status</div>
              <div role="columnheader">Evaluation</div>
              <div role="columnheader"></div>
            </div>

            <div className="h-1" />

            {/* 테이블 바디 */}
            <div role="rowgroup" className="flex flex-col gap-1">
              <div
                role="row"
                className="h-12 label1-reading-medium text-semantic-label-regular grid grid-cols-[420px_1fr_1fr_1fr_1fr] border border-semantic-line-non-opaque-primary rounded-[8px] *:flex *:items-center *:justify-center"
              >
                <div role="cell">{submissionData.title}</div>
                <div role="cell">
                  {formatDateTimeToDate(submissionData.endDate)}
                </div>
                <div role="cell">
                  <Badge
                    variant={
                      submissionData.status === "PENDING" ||
                      submissionData.status === "NOT_SUBMITTED"
                        ? "learningJournal_negative"
                        : submissionData.status === "SAVED" ||
                            submissionData.status === "LATED"
                          ? "learningJournal_caution"
                          : "learningJournal_positive"
                    }
                    className="px-[7px] py-1"
                  >
                    {STATUS_DISPLAY_TEXT[submissionData.status]}
                  </Badge>
                </div>
                <div role="cell">
                  {submissionData?.submissionId && (
                    <Badge
                      variant={
                        submissionData.evaluation === "PASS"
                          ? "learningJournal_positive"
                          : "learningJournal_negative"
                      }
                      className="px-[7px] py-1"
                    >
                      {submissionData.evaluation}
                    </Badge>
                  )}
                  {!submissionData?.submissionId && <p>-</p>}
                </div>
                <div role="cell">
                  <RightArrowIcon
                    onClick={rightArrowClickHandler}
                    className="cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        {selectedWeek && !submissionData && (
          <div className="flex items-center gap-2 justify-center p-4">
            <CautionIcon />
            <p className="text-semantic-label-neutral body2-reading-medium">
              러닝저널이 없습니다.
            </p>
          </div>
        )}
      </div>
    );
  };

  // 메인 컨텐츠 렌더링
  const renderContent = () => {
    if (isIncompleteList) {
      return renderIncompleteListTable();
    }

    if (isMyCourses) {
      if (!coursesData) return null;
      return renderMyCoursesContent();
    }

    return null;
  };

  return <article className="hidden lg:block">{renderContent()}</article>;
}
