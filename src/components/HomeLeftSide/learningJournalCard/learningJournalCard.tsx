"use client";
import { LearningJournalIcon, RightArrowIcon } from "@/common/icons";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TabsContent } from "@radix-ui/react-tabs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  learningJournalMainStudentAPI,
  learningJournalMainProfessorAPI,
} from "@/api/learning_journal/api";
import {
  CourseItemDto,
  ProfessorCourseItemDto,
  StudentLearningJournalItemDto,
  ProfessorLearningJournalItemDto,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { formatDateTimeToDate } from "@/common/utils";

const LearningJournalCard = ({
  userType = "student",
}: {
  userType?: "student" | "professor";
}) => {
  const router = useRouter();
  const [selectedCourse, setSelectedCourse] = useState<number>(0);

  const { data: studentData } = useQuery({
    queryKey: ["learningJournal", "student"],
    queryFn: () => learningJournalMainStudentAPI.getLearningJournal(),
    enabled: userType === "student",
  });

  const { data: professorData } = useQuery({
    queryKey: ["learningJournal", "professor"],
    queryFn: () => learningJournalMainProfessorAPI.getLearningJournal(),
    enabled: userType === "professor",
  });

  const professorCourses = professorData?.courseItem || [];
  const studentCourses = studentData?.courseItem || [];
  return (
    <div className="relative desktop:h-[360px] lg:h-[320px] flex flex-col px-[24px] lg:pr-0 py-[28px] flex-shrink-0 rounded-[8px] border border-line-non-opaque-primary shadow-[4px_6px_18px_rgba(0,0,0,0.06)] bg-white">
      <div className="flex justify-between items-center flex-shrink-0 pr-[24px]">
        <div className="flex items-center gap-[8px] cursor-pointer" onClick={() => {
          router.push("/learning-journal");
        }}>
          <LearningJournalIcon width={22} height={20} />
          <div className="heading1-bold">
            <span>Learning Journal</span>
          </div>
        </div>
        <div
          className="flex items-center gap-[6px] text-hy-blue label1-reading-medium underline cursor-pointer"
          onClick={() => {
            router.push("/learning-journal");
          }}
        >
          <span>GO TO</span>
        </div>
      </div>
      <div className="relative mt-[24px] flex-1 min-h-0 grid grid-cols-3 h-full">
        <div className="flex flex-col gap-[8px] h-full overflow-y-auto">
          <div className="pointer-events-none absolute bottom-[0px] left-0 w-[130px] h-[50px] bg-gradient-to-t from-white to-transparent z-10" />
          <div className="relative flex items-center gap-1 flex-wrap mr-6">
            {userType === "professor"
              ? (professorData?.courseItem || []).map(
                  (course: ProfessorCourseItemDto, index: number) => (
                    <div
                      key={course.courseId}
                      className={`flex items-center w-full gap-[8px] px-3 py-[10px] rounded-[8px] cursor-pointer ${selectedCourse === index ? "bg-hy-blue-gray text-hy-blue label1-reading-bold" : "hover:bg-semantic-fill-alternative text-semantic-label-assistive label1-reading-medium"}`}
                      onClick={() => setSelectedCourse(index)}
                    >
                      <span className="truncate">{course.courseName}</span>
                    </div>
                  )
                )
              : (studentData?.courseItem || []).map(
                  (course: CourseItemDto, index: number) => (
                    <div
                      key={course.courseId}
                      className={`flex items-center w-full gap-[8px] px-3 py-[10px] rounded-[8px] cursor-pointer ${selectedCourse === index ? "bg-hy-blue-gray text-hy-blue label1-reading-bold" : "hover:bg-semantic-fill-alternative text-semantic-label-assistive label1-reading-medium"}`}
                      onClick={() => setSelectedCourse(index)}
                    >
                      <span className="truncate">{course.courseName}</span>
                    </div>
                  )
                )}
          </div>
        </div>
        <div className="flex flex-col gap-[8px] col-span-2 border-l border-line-non-opaque-primary pl-[24px]">
          {userType === "professor" ? (
            <CourseTabs
              totalCount={0}
              doneCount={0}
              list={
                professorCourses[selectedCourse]?.learningJournals?.map(
                  (journal: ProfessorLearningJournalItemDto) => ({
                    id: journal.journalId,
                    title: journal.title,
                    createdAt: journal.createdAt,
                    submissionTotalCount: journal.submissionTotalCount,
                    submissionCompletedCount: journal.submissionCompletedCount,
                    submissionPendingCount: journal.submissionPendingCount,
                  })
                ) || []
              }
              userType={userType}
            />
          ) : (
            <CourseTabs
              totalCount={
                studentCourses[selectedCourse]?.totalLearningJournals?.length ||
                0
              }
              doneCount={
                studentCourses[selectedCourse]?.submittedLearningJournals
                  ?.length || 0
              }
              totalList={
                studentCourses[selectedCourse]?.totalLearningJournals?.map(
                  (journal: StudentLearningJournalItemDto) => ({
                    id:
                      journal.type === "LEARNING_JOURNAL"
                        ? journal.journalId!
                        : journal.submissionId!,
                    title: journal.title,
                    journalId: journal.journalId,
                    courseId: journal.courseId,
                    week: journal.week,
                    type: journal.type,
                    submissionId: journal.submissionId,
                  })
                ) || []
              }
              doneList={
                studentCourses[selectedCourse]?.submittedLearningJournals?.map(
                  (journal: StudentLearningJournalItemDto) => ({
                    id: journal.submissionId!,
                    title: journal.title,
                    type: journal.type,
                    submissionId: journal.submissionId,
                  })
                ) || []
              }
              userType={userType}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const CourseTabs = ({
  totalCount,
  doneCount,
  totalList,
  doneList,
  list,
  userType = "professor",
}: {
  totalCount: number;
  doneCount: number;
  totalList?: {
    id: number;
    title: string;
    journalId?: number;
    courseId?: number;
    week?: number;
    type?: "LEARNING_JOURNAL" | "JOURNAL_SUBMISSION";
    submissionId?: number;
  }[];
  doneList?: {
    id: number;
    title: string;
    type?: "LEARNING_JOURNAL" | "JOURNAL_SUBMISSION";
    submissionId?: number;
  }[];
  list?: {
    id: string;
    title: string;
    createdAt?: string;
    submissionTotalCount?: number;
    submissionCompletedCount?: number;
    submissionPendingCount?: number;
    journalId?: number;
    courseId?: number;
    week?: number;
    type?: "LEARNING_JOURNAL" | "JOURNAL_SUBMISSION";
    submissionId?: number;
  }[];
  userType?: "student" | "professor";
}) => {
  const [activeTab, setActiveTab] = useState("total");
  const router = useRouter();
  const renderStudentList = (
    list: {
      id: number;
      title: string;
      journalId?: number;
      courseId?: number;
      week?: number;
      type?: "LEARNING_JOURNAL" | "JOURNAL_SUBMISSION";
      submissionId?: number;
    }[]
  ) => {
    const handleItemClick = (item: {
      id: number;
      title: string;
      journalId?: number;
      courseId?: number;
      week?: number;
      type?: "LEARNING_JOURNAL" | "JOURNAL_SUBMISSION";
      submissionId?: number;
    }) => {
      if (
        item.type === "LEARNING_JOURNAL" &&
        item.journalId &&
        item.courseId &&
        item.week
      ) {
        // 러닝 저널 작성 페이지로 이동
        router.push(
          `/learning-journal/course/${item.courseId}/${item.week}/edit`
        );
      } else if (item.type === "JOURNAL_SUBMISSION" && item.submissionId) {
        // 제출된 러닝 저널 상세 페이지로 이동
        router.push(`/learning-journal/submissions/${item.submissionId}`);
      }
    };

    return (
      <div className="flex flex-col gap-1">
        {list.map((item) => (
          <div
            key={item.id}
            className="h-[40px] flex justify-between items-center hover:bg-semantic-fill-alternative cursor-pointer px-[24px] gap-1"
            onClick={() => handleItemClick(item)}
          >
            <span className="label1-reading-medium truncate flex-1">
              {item.title}
            </span>
            <RightArrowIcon
              width={12}
              height={12}
              stroke="rgba(70, 71, 76, 0.84)"
            />
          </div>
        ))}
      </div>
    );
  };

  const renderProfessorList = (
    list: {
      id: string;
      title: string;
      createdAt?: string;
      submissionTotalCount?: number;
      submissionCompletedCount?: number;
      submissionPendingCount?: number;
    }[]
  ) => {
    return (
      <div className="flex flex-col gap-1">
        {list.map((item) => (
          <div
            key={item.id}
            className="flex flex-col hover:bg-semantic-fill-alternative cursor-pointer mr-6 mb-6 min-w-0"
          >
            <span className="heading1-medium truncate">{item.title}</span>
            <span className="label1-reading-regular text-semantic-label-alternative">
              {item.createdAt && formatDateTimeToDate(item.createdAt)}
            </span>
            <div className="flex gap-3 mt-[9px] border border-line-non-opaque-primary rounded-[8px] p-2 px-3 justify-between items-center min-w-0">
              <div className="flex flex-col items-center min-w-0">
                <span className="label1-reading-medium text-center">Total</span>
                <span className="label1-reading-bold">
                  {item.submissionTotalCount || 0}
                </span>
              </div>
              <div className="w-[1px] h-6 bg-semantic-line-opaque-primary flex-shrink-0" />
              <div className="flex flex-col items-center text-hy-blue min-w-0">
                <span className="label1-reading-medium text-center">Done</span>
                <span className="label1-reading-bold">
                  {item.submissionCompletedCount || 0}
                </span>
              </div>
              <div className="w-[1px] h-6 bg-semantic-line-opaque-primary flex-shrink-0" />
              <div className="flex flex-col items-center text-[#E00] min-w-0">
                <span className="label1-reading-medium text-center">
                  Pending
                </span>
                <span className="label1-reading-bold">
                  {item.submissionPendingCount || 0}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  if (userType === "professor") {
    return (
      <div className="w-full h-full">
        <div className="overflow-y-auto h-[200px] desktop:h-[250px]">
          {renderProfessorList(list || [])}
        </div>
      </div>
    );
  }

  return (
    <Tabs
      defaultValue="total"
      className="w-full h-full"
      onValueChange={setActiveTab}
    >
      <TabsList className="w-full pr-[24px]">
        <TabsTrigger
          value="total"
          className="w-full gap-[2px] justify-center border-b-[1px] border-semantic-line-opaque-secondary data-[state=active]:border-black data-[state=inactive]:opacity-50 cursor-pointer"
        >
          Total
          <span className="ml-[2px] heading2-bold">{totalCount}</span>
        </TabsTrigger>
        <TabsTrigger
          value="done"
          className="w-full text-hy-blue gap-[2px] justify-center border-b-[1px] border-semantic-line-opaque-secondary data-[state=active]:border-hy-blue data-[state=inactive]:opacity-50 cursor-pointer"
        >
          Done
          <span className="heading2-bold">{doneCount}</span>
        </TabsTrigger>
      </TabsList>
      <div className="p-1 bg-semantic-fill-normal rounded-[8px] w-fit h-[24px] flex items-center justify-center mt-4">
        <span className="text-semantic-label-neutral caption1-medium">
          {activeTab === "total" ? "Total" : "Done"}
        </span>
      </div>
      <TabsContent
        value="total"
        className="overflow-y-auto h-[145px] -ml-[24px]"
      >
        <div className="flex flex-col gap-[2px]">
          {renderStudentList(totalList || [])}
        </div>
      </TabsContent>
      <TabsContent
        value="done"
        className="overflow-y-auto h-[145px] -ml-[24px]"
      >
        {renderStudentList(doneList || [])}
      </TabsContent>
    </Tabs>
  );
};

export default LearningJournalCard;
