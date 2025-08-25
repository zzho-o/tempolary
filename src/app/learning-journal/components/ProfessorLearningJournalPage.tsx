"use client";

import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import { PageLayout } from "@/components/layout";
import Margin from "@/components/Margin";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/app/learning-journal/components/CustomJournalTabs/customTabs";
import ProfessorListCard from "@/app/learning-journal/components/ListCard/ProfessorListCard";
import { Accordion } from "@/app/learning-journal/components/CustomJournalAccordian";
import { useState, useEffect, useRef } from "react";
import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import Controls from "@/app/learning-journal/components/Controls";
import ProfessorDesktopContent from "@/app/learning-journal/components/DesktopJournalContent/ProfessorDesktopContent";
import { CourseItemDto } from "@/api/course/dto/course.dto";
import {
  LearningJournalItemDto,
  ProfessorLearningJournalSubmissionListDto,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { learningJournalAPI } from "@/api/learning_journal/api";
import { apiCourse } from "@/api/course";
import { CautionIcon } from "@/common/icons";

// 상수 정의
const TAB_TYPES = {
  ACTIVE_LEARNING_JOURNAL: "activeLearningJournal",
  MY_COURSES: "myCourses",
} as const;

// breadcrumb items
const breadcrumbItems = [
  { label: "Learning Journal", href: "/learning-journal", isCurrentPage: true },
];

// hy-blue 색상의 Spinner 컴포넌트
const Spinner = () => (
  <div className="flex justify-center py-4">
    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-hy-blue"></div>
  </div>
);

// 데스크톱용 페이지네이션 컴포넌트
const DesktopPagination = ({
  onPrevClick,
  onNextClick,
}: {
  onPrevClick: () => void;
  onNextClick: () => void;
}) => (
  <div className="hidden lg:flex">
    <Controls
      className="ml-auto"
      onPrevClick={onPrevClick}
      onNextClick={onNextClick}
    />
  </div>
);

// 모바일용 무한 스크롤 컴포넌트
const MobileInfiniteScroll = ({
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
}: {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
}) => {
  // Intersection Observer를 사용한 무한 스크롤
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [target] = entries;

        if (target.isIntersecting && hasNextPage && !isFetchingNextPage) {
          onLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    observerRef.current = observer;

    if (loadingRef.current) {
      observer.observe(loadingRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasNextPage, isFetchingNextPage, onLoadMore]);

  return (
    <div className="lg:hidden">
      {isFetchingNextPage && <Spinner />}
      {hasNextPage && <div ref={loadingRef} className="h-4" />}
    </div>
  );
};

export default function ProfessorLearningJournalPage() {
  // 상태 관리
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<CourseItemDto | null>(
    null
  );
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);
  const [currentTab, setCurrentTab] = useState<string>(
    TAB_TYPES.ACTIVE_LEARNING_JOURNAL
  );
  const [selectedJournalId, setSelectedJournalId] = useState<string | null>(
    null
  );

  // 데스크톱용 페이지네이션 상태
  const [learningJournalPage, setLearningJournalPage] = useState<number>(1);
  const [coursePage, setCoursePage] = useState<number>(1);
  const limit = 6;

  // 화면 크기 상태 관리
  const [isDesktop, setIsDesktop] = useState<boolean>(false);

  // 화면 크기 변경 감지
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    // 초기 체크
    checkScreenSize();

    // 리사이즈 이벤트 리스너
    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  // 데스크톱용 쿼리 (페이지네이션)
  const { data: currentLearningJournalsData } = useQuery({
    queryKey: ["learning-journals", learningJournalPage],
    queryFn: () =>
      learningJournalAPI.getLearningJournals({
        page: learningJournalPage,
        limit,
      }),
    enabled: isDesktop, // 데스크톱에서만 활성화
  });

  const { data: currentCoursesData } = useQuery({
    queryKey: ["courses", "professor", coursePage],
    queryFn: () =>
      apiCourse.getProfessorCourses({
        page: coursePage,
        limit,
      }),
    enabled: isDesktop, // 데스크톱에서만 활성화
  });

  // 모바일용 무한 스크롤 쿼리
  const {
    data: infiniteLearningJournalsData,
    fetchNextPage: fetchNextLearningJournals,
    hasNextPage: hasNextLearningJournals,
    isFetchingNextPage: isFetchingNextLearningJournals,
  } = useInfiniteQuery({
    queryKey: ["learning-journals-infinite", currentTab],
    queryFn: ({ pageParam = 1 }) =>
      learningJournalAPI.getLearningJournals({
        page: pageParam,
        limit,
      }),
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.items.length < limit) return undefined;
      return allPages.length + 1;
    },
    initialPageParam: 1,
    enabled: !isDesktop, // 모바일에서만 활성화
  });

  const {
    data: infiniteCoursesData,
    fetchNextPage: fetchNextCourses,
    hasNextPage: hasNextCourses,
    isFetchingNextPage: isFetchingNextCourses,
  } = useInfiniteQuery({
    queryKey: ["courses-infinite", currentTab],
    queryFn: ({ pageParam = 1 }) =>
      apiCourse.getProfessorCourses({
        page: pageParam,
        limit,
      }),
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.items.length < limit) return undefined;
      return allPages.length + 1;
    },
    initialPageParam: 1,
    enabled: !isDesktop, // 모바일에서만 활성화
  });

  // 화면 크기에 따른 데이터 선택 - 중복 방지
  const learningJournals = isDesktop
    ? (currentLearningJournalsData?.items ?? [])
    : (infiniteLearningJournalsData?.pages.flatMap((page) => page.items) ?? []);

  const courses = isDesktop
    ? (currentCoursesData?.items ?? [])
    : (infiniteCoursesData?.pages.flatMap((page) => page.items) ?? []);

  // 러닝 저널 제출물 조회
  const { data: submissionsData, isLoading: isSubmissionsLoading } =
    useQuery<ProfessorLearningJournalSubmissionListDto>({
      queryKey: [
        "submissions",
        selectedJournalId,
        selectedCourse?.id,
        selectedWeek,
      ],
      queryFn: () => {
        if (isActiveLearningJournal && selectedJournalId) {
          // Active Learning Journal: journalId로 요청
          return learningJournalAPI.getLearningJournalSubmissions({
            journalId: selectedJournalId,
          });
        } else if (!isActiveLearningJournal && selectedCourse && selectedWeek) {
          // My Courses: courseId, week로 요청
          return learningJournalAPI.getLearningJournalSubmissions({
            courseId: selectedCourse.id,
            week: selectedWeek,
          });
        }
        // 기본값 반환
        return learningJournalAPI.getLearningJournalSubmissions();
      },
      enabled:
        (!!selectedJournalId &&
          currentTab === TAB_TYPES.ACTIVE_LEARNING_JOURNAL) ||
        (!!selectedCourse &&
          !!selectedWeek &&
          currentTab === TAB_TYPES.MY_COURSES),
    });

  // 현재 탭이 Active Learning Journal인지 확인
  const isActiveLearningJournal =
    currentTab === TAB_TYPES.ACTIVE_LEARNING_JOURNAL;

  // 데스크톱용 페이지네이션 핸들러
  const handlePrevPage = () => {
    if (currentTab === TAB_TYPES.ACTIVE_LEARNING_JOURNAL) {
      if (learningJournalPage > 1) {
        setLearningJournalPage((prev) => prev - 1);
      }
    } else if (currentTab === TAB_TYPES.MY_COURSES) {
      if (coursePage > 1) {
        setCoursePage((prev) => prev - 1);
      }
    }
  };

  const handleNextPage = () => {
    if (currentTab === TAB_TYPES.ACTIVE_LEARNING_JOURNAL) {
      if (currentLearningJournalsData && learningJournals.length === limit) {
        setLearningJournalPage((prev) => prev + 1);
      }
    } else if (currentTab === TAB_TYPES.MY_COURSES) {
      if (currentCoursesData && currentCoursesData.items.length === limit) {
        setCoursePage((prev) => prev + 1);
      }
    }
  };

  // 모바일용 무한 스크롤 핸들러
  const handleLoadMore = () => {
    if (
      currentTab === TAB_TYPES.ACTIVE_LEARNING_JOURNAL &&
      hasNextLearningJournals
    ) {
      fetchNextLearningJournals();
    } else if (currentTab === TAB_TYPES.MY_COURSES && hasNextCourses) {
      fetchNextCourses();
    }
  };

  // 아코디언 변경 핸들러
  const handleAccordionChange = (value: string | undefined) => {
    setSelectedWeek(null);
    setSelectedJournalId(null);

    if (!value) {
      setSelectedCourse(null);
      setSelectedCourseId(null);
      return;
    }

    const itemId = value.replace("item-", "");

    if (isActiveLearningJournal) {
      // Active Learning Journal: 선택한 저널의 ID 설정 (UUID 전체)
      setSelectedJournalId(itemId);
    } else {
      // My Courses: 코스 선택 후 주차 선택 필요 (숫자 ID)
      const course = courses.find((c) => c.id === parseInt(itemId));
      setSelectedCourse(course || null);
      setSelectedCourseId(course?.id || null);
    }
  };

  // 탭 변경 핸들러
  const handleTabChange = (value: string) => {
    setCurrentTab(value);
    setSelectedCourse(null);
    setSelectedWeek(null);
    setSelectedJournalId(null);
    // 페이지도 초기화
    setLearningJournalPage(1);
    setCoursePage(1);
  };

  // 리스트 렌더링
  const renderList = () => {
    if (isActiveLearningJournal) {
      // Active Learning Journal 탭: 러닝저널 데이터 사용
      if (!learningJournals || learningJournals.length === 0) {
        return (
          <div className="heading2-medium text-semantic-label-neutral flex gap-2 col-span-3 justify-center items-center h-[230px]">
            <CautionIcon />
            러닝저널이 없습니다.
          </div>
        );
      }

      return learningJournals.map((learningJournal: LearningJournalItemDto) => (
        <ProfessorListCard
          key={learningJournal.journalId}
          type="activeLearningJournal"
          id={learningJournal.journalId}
          title={learningJournal.title}
          journal={learningJournal}
          selectedWeek={selectedWeek}
          setSelectedWeek={setSelectedWeek}
          submissionsData={submissionsData}
        />
      ));
    } else {
      // My Courses 탭: 수업 데이터 사용
      if (!courses || courses.length === 0) {
        return (
          <div className="text-center text-gray-500 py-4">수업이 없습니다.</div>
        );
      }

      return courses.map((course: CourseItemDto) => (
        <ProfessorListCard
          key={course.id}
          type="myCourses"
          id={course.id}
          title={course.courseName}
          courseName={course.courseName}
          selectedWeek={selectedWeek}
          setSelectedWeek={setSelectedWeek}
          submissionsData={submissionsData}
          isLoading={isSubmissionsLoading}
        />
      ));
    }
  };

  // 공통 Accordion 컴포넌트
  const renderAccordion = () => (
    <Accordion
      type="single"
      collapsible
      className="flex flex-col gap-3 lg:grid lg:grid-cols-3 mb-4"
      onValueChange={handleAccordionChange}
    >
      {renderList()}
    </Accordion>
  );

  return (
    <PageLayout>
      <CommonBreadcrumb items={breadcrumbItems} />
      <Margin H={40} />

      <Tabs
        defaultValue={TAB_TYPES.ACTIVE_LEARNING_JOURNAL}
        className="w-full"
        onValueChange={handleTabChange}
      >
        <TabsList>
          <TabsTrigger value={TAB_TYPES.ACTIVE_LEARNING_JOURNAL}>
            Active Learning Journal
            {isDesktop &&
              ` (${currentLearningJournalsData?.meta.totalItems ?? 0})`}
          </TabsTrigger>
          <div className="text-semantic-label-assistive">|</div>
          <TabsTrigger value={TAB_TYPES.MY_COURSES}>
            My Courses
            {isDesktop && ` (${currentCoursesData?.meta.totalItems ?? 0})`}
          </TabsTrigger>
        </TabsList>
        <Margin H={24} />

        <TabsContent value={TAB_TYPES.ACTIVE_LEARNING_JOURNAL}>
          <div className="lg:h-[230px] mb-4">{renderAccordion()}</div>

          {/* 데스크톱: 페이지네이션 버튼 */}
          <DesktopPagination
            onPrevClick={handlePrevPage}
            onNextClick={handleNextPage}
          />

          {/* 모바일: 무한 스크롤 */}
          <MobileInfiniteScroll
            hasNextPage={hasNextLearningJournals}
            isFetchingNextPage={isFetchingNextLearningJournals}
            onLoadMore={handleLoadMore}
          />
        </TabsContent>

        <TabsContent value={TAB_TYPES.MY_COURSES}>
          <div className="lg:h-[230px] mb-4">{renderAccordion()}</div>

          {/* 데스크톱: 페이지네이션 버튼 */}
          <DesktopPagination
            onPrevClick={handlePrevPage}
            onNextClick={handleNextPage}
          />

          {/* 모바일: 무한 스크롤 */}
          <MobileInfiniteScroll
            hasNextPage={hasNextCourses}
            isFetchingNextPage={isFetchingNextCourses}
            onLoadMore={handleLoadMore}
          />
        </TabsContent>
      </Tabs>

      <Margin H={60} />

      {/* 데스크탑과 모바일 모두에서 동일한 데이터 사용 */}
      <ProfessorDesktopContent
        selectedCourse={selectedCourse}
        selectedCourseId={selectedCourseId}
        currentTab={currentTab}
        selectedWeek={selectedWeek}
        setSelectedWeek={setSelectedWeek}
        selectedJournalId={selectedJournalId}
        submissionsData={submissionsData}
        isLoading={isSubmissionsLoading}
      />

      {/* 로딩 상태 표시 */}
      {isActiveLearningJournal && isSubmissionsLoading && (
        <div className="text-center text-gray-500 py-4">
          제출물을 불러오는 중...
        </div>
      )}
    </PageLayout>
  );
}
