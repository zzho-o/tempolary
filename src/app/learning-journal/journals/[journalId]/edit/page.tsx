"use client";

import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import FormSection from "../../../components/FormSection";
import QuestionSection from "../../../components/QuestionSection";
import { Button } from "@/components/ui/button";
import CreateTemplateModal from "../../../components/ProfessorLearningJournalCreateForm/CreateTemplateModal";
import { CommonModal } from "@/components/modal/commonModal";
import {
  updateLearningJournalSchema,
  UpdateLearningJournalDto,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { learningJournalAPI } from "@/api/learning_journal";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { PageLayout } from "@/components/layout";

// breadcrumb items
const breadcrumbItems = [
  { label: "Edit Learning Journal", href: "#", isCurrentPage: true },
];

type FormSchema = UpdateLearningJournalDto;

export default function ProfessorLearningJournalEditForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { journalId } = useParams<{
    journalId: string;
  }>();
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [questionCount, setQuestionCount] = useState(1);

  // 러닝 저널 상세 정보 조회
  const { data: journalData, isLoading: isJournalLoading } = useQuery({
    queryKey: ["learning-journals", journalId],
    queryFn: () =>
      learningJournalAPI.getProfessorLearningJournalDetail(journalId!),
    enabled: !!journalId,
  });

  // 러닝 저널 수정 mutation
  const { mutate: updateLearningJournal, isPending } = useMutation({
    mutationFn: (data: FormSchema) =>
      learningJournalAPI.updateLearningJournal(journalId!, data),
    onSuccess: () => {
      toast.success("러닝 저널 수정에 성공하였습니다.");
      // 러닝 저널 목록 캐시 무효화
      queryClient.invalidateQueries({ queryKey: ["learning-journals"] });
      // 성공 후 러닝 저널 목록 페이지로 이동
      router.push("/learning-journal");
    },
    onError: (error) => {
      console.error("러닝 저널 수정 실패:", error);
      toast.error(error.message);
    },
  });

  // 러닝 저널 삭제 mutation
  const { mutate: deleteLearningJournal, isPending: isDeletePending } =
    useMutation({
      mutationFn: () => learningJournalAPI.deleteLearningJournal(journalId!),
      onSuccess: () => {
        toast.success("러닝 저널을 삭제했습니다.");
        // 러닝 저널 목록 캐시 무효화
        queryClient.invalidateQueries({ queryKey: ["learning-journals"] });
        // 성공 후 러닝 저널 목록 페이지로 이동
        router.push("/learning-journal");
      },
      onError: (error) => {
        console.error("러닝 저널 삭제 실패:", error);
        toast.error(error.message);
      },
    });

  // form 관리
  const methods = useForm<FormSchema>({
    resolver: zodResolver(updateLearningJournalSchema),
    defaultValues: {
      title: "",
      evaluationType: "NONE" as const,
      startDate: new Date().toISOString().split("T")[0], // "YYYY-MM-DD" 형식
      endDate: new Date().toISOString().split("T")[0], // "YYYY-MM-DD" 형식
      items: [
        { order: 1, questionType: "LONG_TEXT" as const, question: "" }, // 기본 1개 질문
      ],
    },
  });

  const {
    handleSubmit,
    formState: { isValid },
    setValue,
    getValues,
    reset,
  } = methods;

  // 러닝 저널 데이터가 로드되면 폼에 설정
  useEffect(() => {
    if (journalData) {
      reset({
        title: journalData.title,
        evaluationType: journalData.evaluationType as
          | "PASS_OR_NONPASS"
          | "NONE",
        startDate: journalData.startDate,
        endDate: journalData.endDate,
        items: journalData.items.map((item) => ({
          order: item.order,
          questionType: item.questionType,
          question: item.question,
        })),
      });
      setQuestionCount(journalData.items.length);
    }
  }, [journalData, reset]);

  const addQuestion = () => {
    const currentItems = getValues("items");
    const newOrder = currentItems.length + 1;
    setValue("items", [
      ...currentItems,
      { order: newOrder, questionType: "LONG_TEXT" as const, question: "" },
    ]);
    setQuestionCount(questionCount + 1);
  };

  const removeQuestion = (indexToRemove: number) => {
    const currentItems = getValues("items");
    // 최소 1개의 질문은 유지
    if (currentItems.length <= 1) {
      return;
    }

    const updatedItems = currentItems
      .filter((_, index) => index !== indexToRemove)
      .map((item, index) => ({
        ...item,
        order: index + 1,
      }));
    setValue("items", updatedItems);
    setQuestionCount(questionCount - 1);
  };

  const handleCancel = () => {
    router.back();
  };

  const onSubmit = async (data: FormSchema) => {
    console.log("최종 제출할 formdata:", data);
    updateLearningJournal(data);
  };

  // 템플릿 선택 시 폼에 적용
  const handleTemplateSelect = (template: {
    title: string;
    items: Array<{ order: number; questionType: string; question: string }>;
  }) => {
    // 제목 설정
    setValue("title", template.title);

    // 질문 목록 설정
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

  if (isJournalLoading) {
    return <div className="text-center py-4">러닝 저널을 불러오는 중...</div>;
  }

  return (
    <PageLayout>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Breadcrumb */}
          <div className="flex items-center gap-3 mb-5">
            <CommonBreadcrumb items={breadcrumbItems} />
          </div>

          {/* form section */}
          <div className="flex flex-col gap-6 mb-10">
            <FormSection
              title={`${journalData?.week}주차_${journalData?.courseName}`}
              inputType="text"
              name="title"
            />

            <div className="w-full h-[1px] bg-semantic-line-opaque-primary"></div>

            <FormSection title="Select Date" inputType="date" />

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
                  <QuestionSection
                    order={index + 1}
                    questionType={
                      getValues(`items.${index}.questionType`) || "LONG_TEXT"
                    }
                    question={getValues(`items.${index}.question`) || ""}
                    index={index}
                    onRemove={removeQuestion}
                    canRemove={questionCount > 1}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 제출 버튼 */}
          <div className="flex flex-col lg:flex-row lg:*:w-[200px] lg:justify-center gap-2 *:h-10">
            <Button
              type="button"
              variant="solid_grey"
              onClick={() => setIsDeleteModalOpen(true)}
            >
              Delete
            </Button>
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
              {isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>

        {/* Template Modal */}
        <CreateTemplateModal
          isModalOpen={isTemplateModalOpen}
          setIsModalOpen={setIsTemplateModalOpen}
          onTemplateSelect={handleTemplateSelect}
        />

        {/* Delete Modal */}
        <CommonModal
          title="Delete Learning Journal"
          open={isDeleteModalOpen}
          onOpenChange={setIsDeleteModalOpen}
          action={
            <div className="flex gap-2 w-full justify-center">
              <Button
                variant="solid_grey"
                onClick={() => setIsDeleteModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="solid"
                onClick={() => deleteLearningJournal()}
                disabled={isDeletePending}
              >
                Delete
              </Button>
            </div>
          }
        >
          <div className="text-center label1-reading-medium text-accent-1 mt-4">
            <p>
              * 이 러닝 저널을 삭제하시겠습니까? <br />
              삭제된 러닝 저널은 복구할 수 없습니다.
            </p>
          </div>
        </CommonModal>
      </FormProvider>
    </PageLayout>
  );
}
