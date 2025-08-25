"use client";

import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import FormSection from "../FormSection";
import { Button } from "@/components/ui/button";
import CreateTemplateModal from "./CreateTemplateModal";
import {
  createLearningJournalSchema,
  CreateLearningJournalDto,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiCourse } from "@/api/course/api";
import { learningJournalAPI } from "@/api/learning_journal";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// breadcrumb items
const breadcrumbItems = [
  { label: "Create Learning Journal", href: "#", isCurrentPage: true },
];

type FormSchema = CreateLearningJournalDto;

export default function ProfessorLearningJournalCreateForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { courseId, weekNumber } = useParams<{
    courseId: string;
    weekNumber: string;
  }>();
  const [questionCount, setQuestionCount] = useState(1);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);

  // 강의 목록 조회
  const { data: courseData } = useQuery({
    queryKey: ["courses", "professor"],
    queryFn: () => apiCourse.getProfessorCourses(),
    select: (data) => data.items,
  });

  // courseId와 매칭되는 강의 찾기
  const currentCourse = courseData?.find(
    (course) => course.id === parseInt(courseId || "0")
  );

  // 러닝 저널 생성 mutation
  const { mutate: createLearningJournal, isPending } = useMutation({
    mutationFn: (data: CreateLearningJournalDto) =>
      learningJournalAPI.createLearningJournal(data),
    onSuccess: () => {
      toast.success("러닝 저널 생성 성공에 성공하였습니다.");
      // 러닝 저널 목록 캐시 무효화
      queryClient.invalidateQueries({ queryKey: ["learning-journals"] });
      // 성공 후 러닝 저널 목록 페이지로 이동
      router.push("/learning-journal");
    },
    onError: (error) => {
      console.error("러닝 저널 생성 실패:", error);
      toast.error("러닝 저널 생성에 실패했습니다. 잠시 후 다시 시도해주세요");
    },
  });

  // form 관리
  const methods = useForm<FormSchema>({
    resolver: zodResolver(createLearningJournalSchema),
    defaultValues: {
      courseId: parseInt(courseId || "0"),
      week: parseInt(weekNumber || "0"),
      title: "",
      startDate: new Date().toISOString().split("T")[0], // "YYYY-MM-DD" 형식
      endDate: new Date().toISOString().split("T")[0], // "YYYY-MM-DD" 형식
      items: [
        { order: 1, question: "" }, // 기본 1개 질문
      ],
    },
  });

  const {
    handleSubmit,
    formState: { isValid },
    setValue,
    getValues,
  } = methods;

  const addQuestion = () => {
    setQuestionCount((prev) => prev + 1);
    const currentItems = getValues("items");
    const newOrder = currentItems.length + 1;
    setValue("items", [
      ...currentItems,
      { order: newOrder, questionType: "LONG_TEXT" as const, question: "" },
    ]);
  };

  const handleCancel = () => {
    router.back();
  };

  const onSubmit = async (data: FormSchema) => {
    createLearningJournal(data);
  };

  // 템플릿 선택 시 폼에 적용
  const handleTemplateSelect = (template: {
    title: string;
    items: Array<{ order: number; questionType: string; question: string }>;
  }) => {
    // 질문 목록만 설정
    const templateItems = template.items.map((item, index) => ({
      order: index + 1,
      questionType: item.questionType as
        | "LONG_TEXT"
        | "SHORT_TEXT"
        | "EVALUATION_SCORE"
        | "FILE_OR_IMAGE"
        | "VIDEO",
      question: item.question,
    }));

    setValue("items", templateItems);
    setQuestionCount(templateItems.length);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Breadcrumb */}
        <div className="flex items-center gap-3 mb-5">
          <CommonBreadcrumb items={breadcrumbItems} />
        </div>

        {/* form section */}
        <div className="flex flex-col gap-6 mb-10">
          <FormSection
            title={`${weekNumber}주차_${currentCourse?.courseName}`}
            inputType="text"
            name="title"
          />

          <div className="w-full h-[1px] bg-semantic-line-opaque-primary"></div>

          <FormSection title="Select Date" inputType="date" name="date" />

          <FormSection
            title="Select Evaluation Method"
            inputType="evaluation"
            name="evaluationType"
          />

          <div className="w-full h-[1px] bg-semantic-line-opaque-primary"></div>

          <div className="flex flex-col gap-2 lg:flex-row-reverse lg:*:px-4 lg:*:py-2 *:px-7 *:py-3 *:text-hy-blue">
            <Button
              variant="outline"
              type="button"
              className={cn("bg-white border border-hy-blue")}
              onClick={() => setIsTemplateModalOpen(true)}
            >
              Load Template
            </Button>
            <Button
              variant="outline"
              type="button"
              className={cn("bg-hy-blue-gray border-none")}
              onClick={addQuestion}
            >
              + Add Question
            </Button>
          </div>

          {/* 동적 Question 생성 */}
          <div className="flex flex-col gap-3">
            {Array.from({ length: questionCount }).map((_, index) => (
              <div key={index} className="relative">
                <FormSection
                  title={`Question ${index + 1}`}
                  inputType="question"
                  name={`items.${index}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* 제출 버튼 */}
        <div className="flex flex-col gap-2 *:h-10">
          <Button
            type="button"
            onClick={handleCancel}
            className="bg-semantic-fill-strong text-semantic-label-alternative hover:bg-semantic-fill-strong/90"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={!isValid || isPending}
            className="bg-hy-blue text-semantic-static-gray hover:bg-hy-blue/90"
          >
            {isPending ? "Creating..." : "Create"}
          </Button>
        </div>
      </form>

      {/* Template Modal */}
      <CreateTemplateModal
        isModalOpen={isTemplateModalOpen}
        setIsModalOpen={setIsTemplateModalOpen}
        onTemplateSelect={handleTemplateSelect}
      />
    </FormProvider>
  );
}
