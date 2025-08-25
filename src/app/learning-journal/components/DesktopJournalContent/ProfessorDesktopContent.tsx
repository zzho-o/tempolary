import { CourseItemDto } from "@/api/course/dto/course.dto";
import {
  ProfessorLearningJournalSubmissionItemDto,
  ProfessorLearningJournalSubmissionListDto,
} from "@/api/learning_journal/dto/learning_journal.dto";
import {
  WeekSelector,
  SearchAndEditSection,
} from "@/app/learning-journal/components/DesktopJournalContent/CommonComponents";
import CommonTable from "@/app/learning-journal/components/DesktopJournalContent/CommonTable";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";

// 상수 정의
const TAB_TYPES = {
  ACTIVE_LEARNING_JOURNAL: "activeLearningJournal",
  MY_COURSES: "myCourses",
} as const;

// 16주차 목록 생성
const WEEK_LIST = Array.from({ length: 16 }, (_, i) => i + 1);

interface ProfessorDesktopContentProps {
  selectedCourse: CourseItemDto | null;
  selectedCourseId?: number | null;
  currentTab: string;
  selectedWeek: number | null;
  setSelectedWeek: (week: number | null) => void;
  selectedJournalId?: string | null;
  submissionsData?: ProfessorLearningJournalSubmissionListDto;
  isLoading?: boolean;
}

export default function ProfessorDesktopContent({
  selectedCourse,
  currentTab,
  selectedWeek,
  setSelectedWeek,
  selectedJournalId,
  submissionsData,
  isLoading = false,
}: ProfessorDesktopContentProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [appliedSearchTerm, setAppliedSearchTerm] = useState("");
  // 정렬 설정 타입
  type SortConfig = {
    key: "userName" | "subjectName";
    direction: "asc" | "desc";
  };

  // 정렬 설정 상태
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: "userName",
    direction: "asc",
  });

  // 상태 필터링 상태
  const [selectedStatuses, setSelectedStatuses] = useState<
    ("PENDING" | "NOT_SUBMITTED" | "SAVED" | "SUBMITTED" | "LATED")[]
  >([]);

  const isActiveLearningJournal =
    currentTab === TAB_TYPES.ACTIVE_LEARNING_JOURNAL;
  const isMyCourses = currentTab === TAB_TYPES.MY_COURSES;

  // 검색어 및 상태 필터링된 제출물 데이터
  const filteredSubmissions = useMemo(() => {
    let filtered = submissionsData?.submissions || [];

    // 검색어 필터링
    if (appliedSearchTerm.trim()) {
      filtered = filtered.filter(
        (submission: ProfessorLearningJournalSubmissionItemDto) =>
          submission.userName.includes(appliedSearchTerm) ||
          submission.subjectName.includes(appliedSearchTerm)
      );
    }

    // 상태 필터링
    if (selectedStatuses.length > 0) {
      filtered = filtered.filter(
        (submission: ProfessorLearningJournalSubmissionItemDto) => {
          // submission.status는 이미 "PENDING" | "NOT_SUBMITTED" | "SAVED" | "SUBMITTED" | "LATED" 타입
          return selectedStatuses.includes(submission.status);
        }
      );
    }

    return filtered;
  }, [submissionsData?.submissions, appliedSearchTerm, selectedStatuses]);

  // 검색 핸들러
  const handleSearch = () => {
    setAppliedSearchTerm(searchTerm);
  };

  // Active Learning Journal 테이블 렌더링
  const renderActiveLearningJournalTable = () => {
    if (!selectedJournalId) return null;

    return (
      <div className="flex flex-col gap-4">
        {/* 검색 기능 */}
        <SearchAndEditSection
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onSearch={handleSearch}
          submissionsData={submissionsData}
        />

        {isLoading ? (
          <div className="flex justify-center items-center py-8">
            <Loader2Icon className="animate-spin w-8 h-8 text-hy-blue" />
          </div>
        ) : (
          <CommonTable
            submissions={filteredSubmissions}
            sortKey={sortConfig.key}
            sortDirection={sortConfig.direction}
            onSortChange={(key, direction) => {
              setSortConfig({ key, direction });
            }}
            selectedStatuses={selectedStatuses}
            onStatusFilterChange={setSelectedStatuses}
            hasSearchFilter={appliedSearchTerm.trim().length > 0}
          />
        )}
      </div>
    );
  };

  // My Courses 컨텐츠 렌더링
  const renderMyCoursesContent = () => {
    if (!selectedCourse) return null;

    return (
      <div>
        <WeekSelector
          selectedWeek={selectedWeek}
          onWeekSelect={setSelectedWeek}
          weekList={WEEK_LIST}
          marginBottom={34}
        />

        {selectedWeek && (
          <div className="flex flex-col">
            {/* Create 버튼 또는 검색 + 테이블 */}
            {submissionsData?.isCreatable ? (
              <div className="flex flex-col gap-4">
                <div className="flex justify-end">
                  <Button
                    variant="ghost"
                    onClick={() => {
                      router.push(
                        `/learning-journal/course/${selectedCourse.id}/${selectedWeek}/create`
                      );
                    }}
                    className="bg-hy-blue-gray hover:bg-hy-blue-gray/80 text-hy-blue rounded-[8px] cursor-pointer"
                  >
                    Create
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <SearchAndEditSection
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  onSearch={handleSearch}
                  submissionsData={submissionsData}
                />

                {isLoading ? (
                  <div className="flex justify-center items-center py-8">
                    <Loader2Icon className="animate-spin w-8 h-8 text-hy-blue" />
                  </div>
                ) : (
                  <CommonTable
                    submissions={filteredSubmissions}
                    sortKey={sortConfig.key}
                    sortDirection={sortConfig.direction}
                    onSortChange={(key, direction) => {
                      setSortConfig({ key, direction });
                    }}
                    selectedStatuses={selectedStatuses}
                    onStatusFilterChange={setSelectedStatuses}
                    hasSearchFilter={appliedSearchTerm.trim().length > 0}
                  />
                )}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // 메인 컨텐츠 렌더링
  const renderContent = () => {
    if (isActiveLearningJournal) {
      if (!selectedJournalId) return null;
      return renderActiveLearningJournalTable();
    }

    if (isMyCourses) {
      if (!selectedCourse) return null;
      return renderMyCoursesContent();
    }

    return null;
  };

  return <article className="hidden lg:block">{renderContent()}</article>;
}
