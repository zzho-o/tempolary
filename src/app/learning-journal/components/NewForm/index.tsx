"use client";

import { LeftArrowIcon, ShareIcon } from "@/common/icons";
import ActionButton from "@/components/ActionButton/ActionButton";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import { Button } from "@/components/ui/button";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/useStore";
import QuestionCard from "@/app/learning-journal/components/QuestionCard";
import SubmitModal from "@/app/learning-journal/components/Modal";
import {
  LearningJournalDetailDto,
  CreateLearningJournalSubmissionRequestDto,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { learningJournalAPI } from "@/api/learning_journal";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// breadcrumb items
const breadcrumbItems = [{ label: "Learning Journal", isCurrentPage: true }];

export default function LearningJournalNewForm({
  journalData,
}: {
  journalData: LearningJournalDetailDto | undefined;
}) {
  const router = useRouter();
  // 유저 정보
  const { user } = useAuthStore();
  // 모달 상태 관리
  const [isSaveModalOpen, setIsSaveModalOpen] = useState<boolean>(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);
  // 수정, 제출 후 바뀐 submissionId 상태 관리
  const [updatedSubmissionId, setUpdatedSubmissionId] = useState<string | null>(
    null
  );
  // 파일 업로드 성공 시 fileKeys를 저장할 상태 추가
  const [fileKeysMap, setFileKeysMap] = useState<Record<string, string[]>>({});

  // QueryClient 인스턴스
  const queryClient = useQueryClient();

  // 러닝 저널 제출물 생성 mutation
  const createSubmissionMutation = useMutation({
    mutationFn: (data: CreateLearningJournalSubmissionRequestDto) =>
      learningJournalAPI.createLearningJournalSubmission(journalData!.id, data),
    onSuccess: (data, variables) => {
      // 쿼리 캐시 무효화
      queryClient.invalidateQueries({
        queryKey: ["learning-journals"],
      });
      setUpdatedSubmissionId(data.id);

      // status에 따라 적절한 모달 열기
      if (variables.status === "SAVED") {
        setIsSaveModalOpen(true);
      } else if (variables.status === "SUBMITTED") {
        setIsSubmitModalOpen(true);
      }
    },
    onError: (error) => {
      console.error("러닝 저널 제출물 생성 실패:", error);
    },
  });

  // 동적 form schema 생성
  const createFormSchema = () => {
    if (!journalData?.items) return z.object({});

    const schemaFields: Record<string, z.ZodTypeAny> = {};

    journalData.items.forEach((item) => {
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
          schemaFields[fieldName] = z.instanceof(File);
          break;
        case "FILE_OR_IMAGE":
          schemaFields[fieldName] = z
            .array(z.instanceof(File))
            .min(1, "파일은 최소 1개 이상 업로드 해야합니다.")
            .max(2, "파일은 최대 2개까지 업로드 가능합니다.");
          break;
      }
    });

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
    getValues,
    formState: { errors, dirtyFields, isValid },
  } = methods;

  const isDirty = Object.keys(dirtyFields).length > 0;

  // journalData가 변경될 때 form 기본값 reset
  useEffect(() => {
    if (journalData?.items) {
      const defaultValues: Record<string, unknown> = {};

      journalData.items.forEach((item) => {
        const fieldName = `question${item.order}`;

        switch (item.questionType) {
          case "LONG_TEXT":
          case "SHORT_TEXT":
            defaultValues[fieldName] = "";
            break;
          case "EVALUATION_SCORE":
            defaultValues[fieldName] = "";
            break;
          case "VIDEO":
            defaultValues[fieldName] = undefined;
            break;
          case "FILE_OR_IMAGE":
            defaultValues[fieldName] = [];
            break;
        }
      });

      reset(defaultValues as Partial<FormSchema>);
    }
  }, [journalData, reset]);

  // 에러 출력
  useEffect(() => {
    console.log("Form Error :", errors);
  }, [errors]);

  const onSubmit = (data: FormSchema) => {
    // 요구사항에 맞는 형식으로 폼 데이터 구성 (SUBMITTED 상태)
    const formattedFormData = {
      status: "SUBMITTED" as const,
      items:
        journalData?.items.map((item) => {
          const fieldName = `question${item.order}`;
          const answer = data[fieldName];

          let formattedAnswer: string | null = "";
          let formattedFileKeys: string[] = [];

          switch (item.questionType) {
            case "LONG_TEXT":
            case "SHORT_TEXT":
            case "EVALUATION_SCORE":
              // 텍스트 타입은 answer에 문자열 값 저장
              formattedAnswer = (answer as string) || "";
              break;
            case "VIDEO":
              formattedAnswer = null;
              formattedFileKeys = fileKeysMap[fieldName] || [];
              break;
            case "FILE_OR_IMAGE":
              formattedAnswer = null;
              formattedFileKeys = fileKeysMap[fieldName] || [];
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
  };

  // Save 버튼 클릭 시 처리
  const handleSave = () => {
    const currentFormData = getValues();

    // 요구사항에 맞는 형식으로 폼 데이터 구성 (SAVED 상태)
    const formattedFormData = {
      status: "SAVED" as const,
      items:
        journalData?.items.map((item) => {
          const fieldName = `question${item.order}`;
          const answer = currentFormData[fieldName];

          let formattedAnswer: string = "";
          let formattedFileKeys: string[] = [];

          switch (item.questionType) {
            case "LONG_TEXT":
            case "SHORT_TEXT":
            case "EVALUATION_SCORE":
              // 텍스트 타입은 answer에 문자열 값 저장
              formattedAnswer = (answer as string) || "";
              break;
            case "VIDEO":
              // 비디오 타입은 answer에 상태 표시하고, 기존 files에서 fileKeys 추출
              formattedAnswer = "VIDEO_UPLOADED";
              formattedFileKeys = fileKeysMap[fieldName] || [];
              break;
            case "FILE_OR_IMAGE":
              // 파일 타입은 answer에 상태 표시하고, 기존 files에서 fileKeys 추출
              formattedAnswer = "FILES_UPLOADED";
              formattedFileKeys = fileKeysMap[fieldName] || [];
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
  };
  // 파일 업로드 성공 핸들러
  const handleFileUploadSuccess = (questionNumber: number, keys: string[]) => {
    setFileKeysMap((prev) => ({
      ...prev,
      [`question${questionNumber}`]: keys,
    }));
  };

  // QuestionCard 렌더링 함수
  const renderQuestionCards = () => {
    if (!journalData?.items) return null;

    return journalData.items.map((item) => {
      return (
        <QuestionCard
          key={item.id}
          questionNumber={item.order}
          question={item.question}
          questionType={item.questionType}
          answer=""
          files={[]}
          onFileUploadSuccess={(keys) =>
            handleFileUploadSuccess(item.order, keys)
          }
        />
      );
    });
  };

  return (
    <>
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
                <p>{journalData?.courseName}</p>
                <span className="text-hy-blue">{journalData?.week}주차</span>
              </div>
              <p className="headline1-bold">{journalData?.title}</p>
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
    </>
  );
}
