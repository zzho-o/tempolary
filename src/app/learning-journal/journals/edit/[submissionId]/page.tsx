"use client";

import { useParams, useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/useStore";
import { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { learningJournalAPI } from "@/api/learning_journal";
import {
  LearningJournalSubmissionDetailDto,
  CreateLearningJournalSubmissionRequestDto,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import QuestionCard from "@/app/learning-journal/components/QuestionCard";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import ActionButton from "@/components/ActionButton/ActionButton";
import { Button } from "@/components/ui/button";
import { LeftArrowIcon, ShareIcon } from "@/common/icons";
import SubmitModal from "@/app/learning-journal/components/Modal";
import { PageLayout } from "@/components/layout";

export default function EditSavedLearningJournalPage() {
  const { submissionId } = useParams();
  const router = useRouter();
  // 수정, 제출 후 바뀐 submissionId 상태 관리
  const [updatedSubmissionId, setUpdatedSubmissionId] = useState<string | null>(
    null
  );

  // 유저 정보
  const { user } = useAuthStore();

  // 러닝 저널 제출물 데이터 조회
  const { data: submissionData } = useQuery<LearningJournalSubmissionDetailDto>(
    {
      queryKey: ["submissions", submissionId],
      queryFn: () =>
        learningJournalAPI.getLearningJournalSubmissionDetail(
          Array.isArray(submissionId) ? submissionId[0] : submissionId!
        ),
      enabled: !!submissionId && !Array.isArray(submissionId),
    }
  );

  // 모달 상태 관리
  const [isSaveModalOpen, setIsSaveModalOpen] = useState<boolean>(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);

  // QueryClient 인스턴스
  const queryClient = useQueryClient();

  // 러닝 저널 제출물 생성 mutation
  const createSubmissionMutation = useMutation({
    mutationFn: (data: CreateLearningJournalSubmissionRequestDto) =>
      learningJournalAPI.createLearningJournalSubmission(
        submissionData!.learningJournalId,
        data
      ),
    onSuccess: (data) => {
      // 쿼리 캐시 무효화
      queryClient.invalidateQueries({
        queryKey: ["submissions", submissionId],
      });
      setUpdatedSubmissionId(data.id);
    },
    onError: (error) => {
      console.error("러닝 저널 제출물 생성 실패:", error);
    },
  });

  // 동적 form schema 생성
  const createFormSchema = () => {
    if (!submissionData?.journalSubmissionItems) return z.object({});

    const schemaFields: Record<string, z.ZodTypeAny> = {};

    submissionData.journalSubmissionItems.forEach(
      (
        item: LearningJournalSubmissionDetailDto["journalSubmissionItems"][0]
      ) => {
        const fieldName = `question${item.order}`;

        switch (item.questionType) {
          case "LONG_TEXT":
          case "SHORT_TEXT":
            schemaFields[fieldName] = z.string().min(1, "답변을 입력해주세요");
            break;
          case "EVALUATION_SCORE":
            schemaFields[fieldName] = z.string().min(1, "선택해주세요");
            break;
          case "VIDEO":
            schemaFields[fieldName] = z
              .union([z.instanceof(File), z.null()])
              .optional();
            break;
          case "FILE_OR_IMAGE":
            schemaFields[fieldName] = z
              .union([z.array(z.instanceof(File)), z.null()])
              .refine(
                (value) => {
                  if (value === null) return true;
                  if (Array.isArray(value)) {
                    return (
                      value.length === 0 ||
                      (value.length >= 1 && value.length <= 2)
                    );
                  }
                  return false;
                },
                {
                  message:
                    "파일은 최소 1개 이상, 최대 2개까지 업로드 가능합니다.",
                }
              )
              .optional();
            break;
        }
      }
    );

    return z.object(schemaFields);
  };

  const formSchema = createFormSchema();
  type FormSchema = z.infer<typeof formSchema>;

  // form 관리
  const methods = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
  });

  const {
    handleSubmit,
    reset,
    formState: { errors, dirtyFields, isValid },
  } = methods;

  const isDirty = Object.keys(dirtyFields).length > 0;

  // submissionData가 변경될 때 form 기본값 reset
  useEffect(() => {
    if (submissionData?.journalSubmissionItems) {
      const defaultValues: Record<string, unknown> = {};

      submissionData.journalSubmissionItems.forEach(
        (
          item: LearningJournalSubmissionDetailDto["journalSubmissionItems"][0]
        ) => {
          const fieldName = `question${item.order}`;

          switch (item.questionType) {
            case "LONG_TEXT":
            case "SHORT_TEXT":
              defaultValues[fieldName] = item.answer || "";
              break;
            case "EVALUATION_SCORE":
              defaultValues[fieldName] = item.answer || "";
              break;
            case "VIDEO":
              defaultValues[fieldName] = null;
              break;
            case "FILE_OR_IMAGE":
              defaultValues[fieldName] = null;
              break;
          }
        }
      );

      reset(defaultValues as Partial<FormSchema>);
    }
  }, [submissionData, reset]);

  // 에러 출력
  useEffect(() => {
    console.log("Form Error :", errors);
  }, [errors]);

  // Submit 버튼 클릭 시 처리
  const onSubmit = (data: FormSchema) => {
    // 요구사항에 맞는 형식으로 폼 데이터 구성
    const formattedFormData = {
      status: "SUBMITTED" as const,
      items:
        submissionData?.journalSubmissionItems.map((item) => {
          const fieldName = `question${item.order}`;
          const answer = data[fieldName];

          let formattedAnswer: string | null = "";
          let formattedFileKeys: string[] = [];

          switch (item.questionType) {
            case "LONG_TEXT":
            case "SHORT_TEXT":
            case "EVALUATION_SCORE":
              // 텍스트 타입은 answer에 문자열 값 저장
              formattedAnswer = (answer as string) || item.answer || "";
              break;
            case "VIDEO":
              formattedAnswer = null;
              formattedFileKeys = item.files?.map((file) => file.key) || [];
              break;
            case "FILE_OR_IMAGE":
              formattedAnswer = null;
              formattedFileKeys = item.files?.map((file) => file.key) || [];
              break;
          }

          return {
            order: item.order,
            questionType: item.questionType,
            question: item.question,
            answer: formattedAnswer,
            fileKeys: formattedFileKeys,
          };
        }) || [],
    };

    // useMutation을 사용하여 API 호출
    createSubmissionMutation.mutate(formattedFormData);
    setIsSaveModalOpen(true);
  };

  // Save 버튼 클릭 시 처리
  const handleSave = () => {
    const currentFormData = methods.getValues();

    // 요구사항에 맞는 형식으로 폼 데이터 구성 (SAVED 상태)
    const formattedFormData = {
      status: "SAVED" as const,
      items:
        submissionData?.journalSubmissionItems.map((item) => {
          const fieldName = `question${item.order}`;
          const answer = currentFormData[fieldName];

          let formattedAnswer: string = "";
          let formattedFileKeys: string[] = [];

          switch (item.questionType) {
            case "LONG_TEXT":
            case "SHORT_TEXT":
            case "EVALUATION_SCORE":
              // 텍스트 타입은 answer에 문자열 값 저장
              formattedAnswer = (answer as string) || item.answer || "";
              break;
            case "VIDEO":
              // 비디오 타입은 answer에 상태 표시하고, 기존 files에서 fileKeys 추출
              formattedAnswer = "VIDEO_UPLOADED";
              formattedFileKeys = item.files?.map((file) => file.key) || [];
              break;
            case "FILE_OR_IMAGE":
              // 파일 타입은 answer에 상태 표시하고, 기존 files에서 fileKeys 추출
              formattedAnswer = "FILES_UPLOADED";
              formattedFileKeys = item.files?.map((file) => file.key) || [];
              break;
          }

          return {
            order: item.order,
            questionType: item.questionType,
            question: item.question,
            answer: formattedAnswer,
            fileKeys: formattedFileKeys,
          };
        }) || [],
    };
    console.log("formattedFormData", formattedFormData);

    // useMutation을 사용하여 API 호출
    createSubmissionMutation.mutate(formattedFormData);
    setIsSaveModalOpen(true);
  };

  // QuestionCard 렌더링 함수
  const renderQuestionCards = () => {
    if (!submissionData?.journalSubmissionItems) return null;

    return submissionData.journalSubmissionItems
      .sort((a, b) => a.order - b.order)
      .map(
        (
          item: LearningJournalSubmissionDetailDto["journalSubmissionItems"][0]
        ) => {
          return (
            <QuestionCard
              key={item.id}
              questionNumber={item.order}
              question={item.question}
              questionType={item.questionType}
              answer={item.answer}
              files={item.files}
            />
          );
        }
      );
  };

  // breadcrumb 아이템
  const breadcrumbItems = [
    {
      label: "Learning Journal",
      href: "/learning-journal",
      isCurrentPage: true,
    },
  ];

  return (
    <PageLayout>
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Breadcrumb */}
          <div className="flex items-center gap-3 mb-[34px]">
            <LeftArrowIcon
              stroke="#171719"
              onClick={() => router.back()}
              className="cursor-pointer"
            />
            <CommonBreadcrumb items={breadcrumbItems} />
          </div>

          {/* Header */}
          <section className="mb-[52px]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="heading2-medium text-semantic-label-ragular">
                {user?.name}
              </h2>
              <ActionButton disabled>
                <ShareIcon fill="currentColor" />
              </ActionButton>
            </div>
            <div className="text-semantic-label-ragular">
              <div className="flex items-center gap-1 body1-reading-medium mb-2">
                <p>{submissionData?.courseName}</p>
                <span className="text-hy-blue">{submissionData?.week}주차</span>
              </div>
              <p className="headline1-bold">
                {submissionData?.learningJournalTitle}
              </p>
            </div>
          </section>

          {/* Question Card */}
          <section className="space-y-[52px] mb-15">
            {renderQuestionCards()}
          </section>

          {/* 컨트롤 섹션 */}
          <div className="flex flex-col gap-2 lg:flex-row lg:*:w-[200px] lg:justify-center">
            <Button
              type="button"
              className="h-10 bg-semantic-fill-strong text-semantic-label-alternative hover:bg-semantic-fill-strong"
              onClick={handleSave}
              disabled={!isDirty}
            >
              Save
            </Button>
            <Button
              type="submit"
              className="h-10 bg-hy-blue text-semantic-static-gray hover:bg-hy-blue disabled:bg-semantic-interaction-disabled disabled:text-semantic-label-disabled"
              onClick={() => setIsSubmitModalOpen(true)}
              disabled={!isValid}
            >
              Submit
            </Button>
          </div>
        </form>
      </FormProvider>

      <SubmitModal
        type="save"
        isModalOpen={isSaveModalOpen}
        setIsModalOpen={setIsSaveModalOpen}
        updatedSubmissionId={updatedSubmissionId}
      />
      <SubmitModal
        type="submit"
        isModalOpen={isSubmitModalOpen}
        setIsModalOpen={setIsSubmitModalOpen}
        updatedSubmissionId={updatedSubmissionId}
      />
    </PageLayout>
  );
}
