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
import StudentListCard from "@/app/learning-journal/components/ListCard/StudentListCard";
import { Accordion } from "@/app/learning-journal/components/CustomJournalAccordian";
import { useState, useEffect, useRef } from "react";
import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { learningJournalAPI } from "@/api/learning_journal";
import Controls from "@/app/learning-journal/components/Controls";
import StudentDesktopContent from "@/app/learning-journal/components/DesktopJournalContent";
import { StudentLearningJournalSubmissionDto } from "@/api/learning_journal/dto/learning_journal.dto";
import { CourseItemDto } from "@/api/course/dto/course.dto";
import { apiCourse } from "@/api/course";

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

export default function StudentLearningJournalPage() {
  // 상태 관리
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
  const [selectedJournalId, setSelectedJournalId] = useState<string | null>(
    null
  );
  const [selectedCourse, setSelectedCourse] = useState<CourseItemDto | null>(
    null
  );
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);

  const [currentTab, setCurrentTab] = useState<string>("incompleteList");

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
  const { data: learningJournalsData } = useQuery({
    queryKey: ["learning-journals", learningJournalPage],
    queryFn: () =>
      learningJournalAPI.getLearningJournals({
        page: learningJournalPage,
        limit,
      }),
    enabled: isDesktop, // 데스크톱에서만 활성화
  });
  console.log(learningJournalsData);

  const { data: coursesData } = useQuery({
    queryKey: ["courses", "student", coursePage],
    queryFn: () =>
      apiCourse.getStudentCourses({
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
      apiCourse.getStudentCourses({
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
  const items = isDesktop
    ? (learningJournalsData?.items ?? [])
    : (infiniteLearningJournalsData?.pages.flatMap((page) => page.items) ?? []);

  const allCourses = isDesktop
    ? (coursesData?.items ?? [])
    : (infiniteCoursesData?.pages.flatMap((page) => page.items) ?? []);

  console.log(items);

  // 선택된 저널의 제출물 조회
  const { data: submissionData } =
    useQuery<StudentLearningJournalSubmissionDto>({
      queryKey: [
        "learning-journal-submission",
        selectedJournalId,
        selectedCourse?.id,
        selectedWeek,
        currentTab,
      ],
      queryFn: () => {
        if (currentTab === "incompleteList" && selectedJournalId) {
          // Incomplete List: journalId로 요청
          return learningJournalAPI.getStudentLearningJournalSubmission({
            journalId: selectedJournalId,
          });
        } else if (
          currentTab === "myCourses" &&
          selectedCourse &&
          selectedWeek
        ) {
          // My Courses: courseId, week로 요청
          return learningJournalAPI.getStudentLearningJournalSubmission({
            courseId: selectedCourse.id,
            week: selectedWeek,
          });
        }
        // 기본값 반환
        return learningJournalAPI.getStudentLearningJournalSubmission();
      },
      enabled:
        (!!selectedJournalId && currentTab === "incompleteList") ||
        (!!selectedCourse && !!selectedWeek && currentTab === "myCourses"),
    });

  // 데스크톱용 페이지네이션 핸들러
  const handlePrevPage = () => {
    if (currentTab === "incompleteList") {
      if (learningJournalPage > 1) {
        setLearningJournalPage((prev) => prev - 1);
      }
    } else if (currentTab === "myCourses") {
      if (coursePage > 1) {
        setCoursePage((prev) => prev - 1);
      }
    }
  };

  const handleNextPage = () => {
    if (currentTab === "incompleteList") {
      if (learningJournalsData && items.length === limit) {
        setLearningJournalPage((prev) => prev + 1);
      }
    } else if (currentTab === "myCourses") {
      if (coursesData && coursesData.items.length === limit) {
        setCoursePage((prev) => prev + 1);
      }
    }
  };

  // 모바일용 무한 스크롤 핸들러
  const handleLoadMore = () => {
    if (currentTab === "incompleteList" && hasNextLearningJournals) {
      fetchNextLearningJournals();
    } else if (currentTab === "myCourses" && hasNextCourses) {
      fetchNextCourses();
    }
  };

  // 아코디언 변경 핸들러
  const handleAccordionChange = (value: string | undefined) => {
    // 아코디언 상태가 변경될 때마다 주차와 저널 ID 초기화
    setSelectedWeek(null);
    setSelectedJournalId(null);

    if (!value) {
      // 아코디언이 닫힐 때 모든 선택 상태 초기화
      setSelectedCourseId(null);
      setSelectedCourse(null);
      return;
    }

    const itemId = value.replace("item-", "");

    if (currentTab === "incompleteList") {
      // Incomplete List: 선택한 저널의 ID 설정 (UUID 전체)
      setSelectedJournalId(itemId);
    } else {
      // My Courses: 코스 선택 후 주차 선택 필요 (숫자 ID)
      const course = allCourses.find((c) => c.id === parseInt(itemId));
      setSelectedCourse(course || null);
      setSelectedCourseId(parseInt(itemId));
    }
  };

  // 탭 변경 핸들러
  const handleTabChange = (value: string) => {
    setCurrentTab(value);
    // 탭이 변경될 때 모든 선택 상태 초기화
    setSelectedCourse(null);
    setSelectedCourseId(null);
    setSelectedWeek(null);
    setSelectedJournalId(null);
    // 페이지도 초기화
    setLearningJournalPage(1);
    setCoursePage(1);
  };

  // 리스트 렌더링 - 단일 함수로 통합
  const renderList = () => {
    if (currentTab === "incompleteList") {
      return items.map((item) => (
        <StudentListCard
          key={item.journalId}
          journal={item}
          submissionData={submissionData}
          currentTab={currentTab}
          selectedWeek={selectedWeek}
          setSelectedWeek={setSelectedWeek}
        />
      ));
    }

    if (currentTab === "myCourses" && allCourses.length > 0) {
      return allCourses.map((item) => (
        <StudentListCard
          key={item.id}
          course={item}
          submissionData={submissionData}
          currentTab={currentTab}
          selectedWeek={selectedWeek}
          setSelectedWeek={setSelectedWeek}
        />
      ));
    }

    return null;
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
        defaultValue="incompleteList"
        className="w-full"
        onValueChange={handleTabChange}
      >
        <TabsList>
          <TabsTrigger value="incompleteList" className="cursor-pointer">
            Incomplete List
            {isDesktop && ` (${learningJournalsData?.meta.totalItems ?? 0})`}
          </TabsTrigger>
          <div className="text-semantic-label-assistive">|</div>
          <TabsTrigger value="myCourses" className="cursor-pointer">
            My Course
          </TabsTrigger>
        </TabsList>
        <Margin H={24} />

        <TabsContent value="incompleteList">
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

        <TabsContent value="myCourses">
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

      <StudentDesktopContent
        coursesData={{
          items: allCourses,
          meta: {
            currentPage: 1,
            totalPages: 1,
            totalItems: allCourses.length,
            itemCount: allCourses.length,
            itemPerPage: allCourses.length,
          },
        }}
        currentTab={currentTab}
        selectedWeek={selectedWeek}
        setSelectedWeek={setSelectedWeek}
        submissionData={submissionData}
        selectedCourseId={selectedCourseId}
      />
    </PageLayout>
  );
}
