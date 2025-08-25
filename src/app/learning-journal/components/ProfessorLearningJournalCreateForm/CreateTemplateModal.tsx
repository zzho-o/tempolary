"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { learningJournalAPI } from "@/api/learning_journal";
import { useState, useEffect } from "react";
import { WriteIcon } from "@/common/icons";
import { formatDateToDateFormat } from "@/common/utils/dateUtile";

import FormSection from "../FormSection";
import QuestionForm from "./QuestionForm";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createLearningJournalTemplateSchema,
  CreateLearningJournalTemplateDto,
} from "@/api/learning_journal/dto/learning_journal.dto";
import { toast } from "sonner";

export default function CreateTemplateModal({
  isModalOpen,
  setIsModalOpen,
  onTemplateSelect,
}: {
  isModalOpen: boolean;
  setIsModalOpen: (isModalOpen: boolean) => void;
  onTemplateSelect?: (template: {
    title: string;
    items: Array<{ order: number; questionType: string; question: string }>;
  }) => void;
}) {
  const [activeTab, setActiveTab] = useState<"default" | "create" | "edit">(
    "default"
  );
  const [selectedTemplateId, setSelectedTemplateId] = useState<number | null>(
    null
  );

  const [isDeleteConfirmModalOpen, setIsDeleteConfirmModalOpen] =
    useState(false);
  const queryClient = useQueryClient();

  // Create 폼 관리
  const createMethods = useForm<CreateLearningJournalTemplateDto>({
    resolver: zodResolver(createLearningJournalTemplateSchema),
    defaultValues: {
      title: "",
      questionItems: [{ order: 1, question: "" }],
    },
  });

  // Edit 폼 관리
  const editMethods = useForm<CreateLearningJournalTemplateDto>({
    resolver: zodResolver(createLearningJournalTemplateSchema),
    defaultValues: {
      title: "",
      questionItems: [{ order: 1, question: "" }],
    },
  });

  // 현재 활성 탭에 따른 폼 메서드 선택
  const methods = activeTab === "edit" ? editMethods : createMethods;

  const {
    handleSubmit,
    setValue,
    getValues,
    watch,
    formState: { errors },
  } = methods;

  // questionItems 배열을 감시하여 동적으로 질문 개수 관리
  const questionItems = watch("questionItems");

  // 모달 오픈 상태가 변경될 때 탭을 default로 리셋
  useEffect(() => {
    if (isModalOpen) {
      setActiveTab("default");
      setSelectedTemplateId(null);
      // create 폼만 초기화 (edit 폼은 템플릿 선택 시 데이터로 설정됨)
      createMethods.reset();
    }
  }, [isModalOpen, createMethods]);

  // 러닝 저널 템플릿 목록 조회
  const { data: templateList, isLoading } = useQuery({
    queryKey: ["learning-journals", "templates"],
    queryFn: () => learningJournalAPI.getLearningJournalTemplates(),
    select: (data) => data.items,
    enabled: isModalOpen, // 모달이 열렸을 때만 쿼리 실행
  });

  // 러닝 저널 템플릿 상세 조회 (Edit 탭에서만 사용)
  const { data: templateDetail } = useQuery({
    queryKey: ["learning-journals", "templates", selectedTemplateId],
    queryFn: () =>
      learningJournalAPI.getLearningJournalTemplateDetail(selectedTemplateId!),
    enabled: !!selectedTemplateId && activeTab === "edit",
  });

  // 템플릿 상세 데이터가 로드되면 edit 폼에 설정
  useEffect(() => {
    if (templateDetail && activeTab === "edit") {
      editMethods.reset({
        title: templateDetail.title,
        questionItems: templateDetail.items.map((item) => ({
          order: item.order,
          questionType: item.questionType,
          question: item.question,
        })),
      });
    }
  }, [templateDetail, activeTab, editMethods]);

  // 러닝 저널 템플릿 생성 mutation
  const { mutate: createTemplate, isPending: isCreatePending } = useMutation({
    mutationFn: (data: CreateLearningJournalTemplateDto) =>
      learningJournalAPI.createLearningJournalTemplate(data),
    onSuccess: () => {
      toast.success("템플릿이 성공적으로 생성되었습니다.");
      // 템플릿 목록 캐시 무효화
      queryClient.invalidateQueries({
        queryKey: ["learning-journals", "templates"],
      });
      // default 탭으로 상태 변경
      setActiveTab("default");
      // create 폼 리셋
      createMethods.reset();
    },
    onError: (error) => {
      console.error("템플릿 생성 실패:", error);
      toast.error("템플릿 생성에 실패했습니다. 잠시 후 다시 시도해주세요.");
    },
  });

  // 러닝 저널 템플릿 수정 mutation
  const { mutate: updateTemplate, isPending: isUpdatePending } = useMutation({
    mutationFn: (data: CreateLearningJournalTemplateDto) =>
      learningJournalAPI.updateLearningJournalTemplate(
        selectedTemplateId!,
        data
      ),
    onSuccess: () => {
      toast.success("템플릿이 성공적으로 수정되었습니다.");
      // 템플릿 목록 캐시 무효화
      queryClient.invalidateQueries({
        queryKey: ["learning-journals", "templates"],
      });
      // default 탭으로 상태 변경
      setActiveTab("default");
      // edit 폼 리셋
      editMethods.reset();
      // 선택된 템플릿 ID 초기화
      setSelectedTemplateId(null);
    },
    onError: (error) => {
      console.error("템플릿 수정 실패:", error);
      toast.error("템플릿 수정에 실패했습니다. 잠시 후 다시 시도해주세요.");
    },
  });

  // 러닝 저널 템플릿 삭제 mutation
  const { mutate: deleteTemplate, isPending: isDeletePending } = useMutation({
    mutationFn: (templateId: number) =>
      learningJournalAPI.deleteLearningJournalTemplate(templateId),
    onSuccess: () => {
      toast.success("템플릿이 성공적으로 삭제되었습니다.");
      // 템플릿 목록 캐시 무효화
      queryClient.invalidateQueries({
        queryKey: ["learning-journals", "templates"],
      });
      // default 탭으로 상태 변경
      setActiveTab("default");
      // edit 폼 리셋
      editMethods.reset();
      // 선택된 템플릿 ID 초기화
      setSelectedTemplateId(null);
      // 삭제 확인 모달 닫기
      setIsDeleteConfirmModalOpen(false);
    },
    onError: (error) => {
      console.error("템플릿 삭제 실패:", error);
      toast.error("템플릿 삭제에 실패했습니다. 잠시 후 다시 시도해주세요.");
    },
  });

  const handleTemplateSelect = (templateId: number) => {
    setSelectedTemplateId(templateId);
    setActiveTab("edit");
  };

  // 템플릿 적용 함수
  const handleApplyTemplate = (templateId: number) => {
    // 템플릿 상세 정보를 가져와서 부모 컴포넌트로 전달
    if (onTemplateSelect) {
      learningJournalAPI
        .getLearningJournalTemplateDetail(templateId)
        .then((templateDetail) => {
          if (templateDetail) {
            onTemplateSelect({
              title: templateDetail.title,
              items: templateDetail.items.map((item) => ({
                order: item.order,
                questionType: item.questionType,
                question: item.question,
              })),
            });
            // 템플릿 적용 후 모달 닫기
            setIsModalOpen(false);
          }
        });
    }
  };

  const handleLoadTemplate = () => {
    if (activeTab === "default") {
      // 기본 탭에서 Create 버튼을 누르면 템플릿 생성 탭으로 전환
      setActiveTab("create");
    } else if (activeTab === "create") {
      // 템플릿 생성 탭에서 Create 버튼을 누르면 폼 제출
      createMethods.handleSubmit(onSubmit)();
    } else if (activeTab === "edit") {
      // 템플릿 수정 탭에서 Save 버튼을 누르면 폼 제출
      editMethods.handleSubmit(onSubmit)();
    }
  };

  const addTemplateQuestion = () => {
    const currentItems = getValues("questionItems");
    // 현재 존재하는 가장 큰 order 값에 1을 더함
    const maxOrder = Math.max(
      ...currentItems.map((item) => item.order || 0),
      0
    );
    const newOrder = maxOrder + 1;

    setValue("questionItems", [
      ...currentItems,
      { order: newOrder, questionType: "LONG_TEXT", question: "" },
    ]);
  };

  const removeTemplateQuestion = (indexToRemove: number) => {
    const currentItems = getValues("questionItems");
    if (currentItems.length <= 1) return; // 최소 1개 질문은 유지

    // 삭제할 질문의 order 값
    const removedOrder = currentItems[indexToRemove].order;

    const updatedItems = currentItems
      .filter((_, index) => index !== indexToRemove)
      .map((item) => {
        // 삭제된 order보다 큰 order를 가진 질문들의 order를 1씩 감소
        if (item.order > removedOrder) {
          return { ...item, order: item.order - 1 };
        }
        return item; // 삭제된 order보다 작은 질문들은 order 유지
      });

    setValue("questionItems", updatedItems);
  };

  const onSubmit = async (data: CreateLearningJournalTemplateDto) => {
    if (activeTab === "edit" && selectedTemplateId) {
      // 템플릿 수정
      updateTemplate(data);
    } else {
      // 템플릿 생성
      createTemplate(data);
    }
  };

  // 기본 생성 탭 렌더링
  const renderDefaultTab = () => {
    if (isLoading) {
      return <div className="text-center py-4">템플릿을 불러오는 중...</div>;
    }

    if (!templateList || templateList.length === 0) {
      return (
        <div className="label1-reading-medium text-semantic-label-neutral text-center">
          아직 생성되지 않았습니다.
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-4">
        {templateList.map((template) => (
          <div
            key={template.id}
            className="p-4 border border-semantic-line-non-opaque-primary rounded-[8px] cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => handleApplyTemplate(template.id)}
          >
            <div className="flex items-center justify-between">
              <h3 className="body2-reading-bold text-semantic-label-regular">
                Template - {template.title}
              </h3>
              <WriteIcon
                className="cursor-pointer hover:opacity-70"
                onClick={(e) => {
                  e.stopPropagation(); // 템플릿 클릭 이벤트 전파 방지
                  handleTemplateSelect(template.id);
                }}
              />
            </div>
            <div className="flex gap-2 items-center">
              <p className="caption1-medium text-semantic-label-alternative shrink-0 pt-[1px]">
                Created Date
              </p>
              <span className="label1-reading-medium text-semantic-label-neutral">
                {formatDateToDateFormat(template.createdAt)}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // 템플릿 생성/수정 탭 (Create와 Edit 탭 모두 동일한 UI)
  const renderTemplateFormTab = () => {
    const isEditMode = activeTab === "edit";

    return (
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="w-full">
          <div className="flex flex-col gap-6 w-full">
            <section className="pb-6 border-b border-semantic-line-non-opaque-secondary">
              <FormSection
                title="Template Title"
                inputType="text"
                name="title"
                error={errors.title}
              />
            </section>

            <section className="flex flex-col gap-[18px]">
              <div className="flex flex-col gap-2">
                <p className="label1-reading-bold">
                  {isEditMode ? "Edit Question" : "Create Question"}
                </p>
                <Button
                  variant="ghost"
                  type="button"
                  className="bg-hy-blue-gray border-none text-hy-blue label1-reading-medium"
                  onClick={addTemplateQuestion}
                >
                  + Add Question
                </Button>
              </div>

              {/* 동적 Question 생성/수정 */}
              <div className="flex flex-col gap-3">
                {questionItems.map((item, index) => (
                  <QuestionForm
                    key={index}
                    index={index}
                    onRemove={() => removeTemplateQuestion(index)}
                    canRemove={questionItems.length > 1}
                  />
                ))}
              </div>
            </section>
          </div>
        </form>
      </FormProvider>
    );
  };

  const renderTabContent = () => {
    if (activeTab === "default") {
      return renderDefaultTab();
    } else {
      return renderTemplateFormTab();
    }
  };

  const handleModalClose = (open: boolean) => {
    if (!open) {
      setActiveTab("default");
      setSelectedTemplateId(null);
      // 두 폼 모두 초기화
      createMethods.reset();
      editMethods.reset();
    }
    setIsModalOpen(open);
  };

  const handleDeleteClick = () => {
    setIsDeleteConfirmModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedTemplateId) {
      deleteTemplate(selectedTemplateId);
    }
  };

  const handleDeleteCancel = () => {
    setIsDeleteConfirmModalOpen(false);
  };

  // 각 탭에 맞는 버튼 렌더링
  const renderButtons = () => {
    if (activeTab === "default") {
      return (
        <Button
          className="bg-hy-blue text-semantic-static-gray w-full"
          onClick={handleLoadTemplate}
        >
          Create
        </Button>
      );
    } else if (activeTab === "create") {
      return (
        <Button
          className="bg-hy-blue text-semantic-static-gray w-full"
          onClick={handleLoadTemplate}
          disabled={isCreatePending}
        >
          {isCreatePending ? "Creating..." : "Create"}
        </Button>
      );
    } else if (activeTab === "edit") {
      return (
        <div className="flex gap-2 w-full *:flex-1">
          <Button
            variant="ghost"
            className="bg-semantic-fill-strong hover:bg-semantic-fill-strong/90 text-semantic-label-alternative hover:text-semantic-label-alternative"
            onClick={handleDeleteClick}
            disabled={isDeletePending}
          >
            {isDeletePending ? "Deleting..." : "Delete"}
          </Button>
          <Button
            variant="ghost"
            className="bg-hy-blue hover:bg-hy-blue/90 text-white hover:text-white"
            onClick={editMethods.handleSubmit(onSubmit)}
            disabled={isUpdatePending}
          >
            {isUpdatePending ? "Saving..." : "Save"}
          </Button>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <Dialog open={isModalOpen} onOpenChange={handleModalClose}>
        <DialogContent className="w-[420px] max-w-[90vw] flex flex-col items-center gap-4">
          <DialogHeader>
            <DialogTitle className="heading2-bold text-semantic-label-regular">
              {activeTab === "edit" ? "Edit Template" : "My Template"}
            </DialogTitle>
            <div
              className="text-semantic-label-alternative"
              aria-label="러닝 저널 템플릿을 생성하거나 기존 템플릿을 편집할 수 있습니다."
            ></div>
          </DialogHeader>

          <div className="flex flex-col gap-4 w-full max-h-[60vh] overflow-y-scroll">
            {renderTabContent()}
          </div>

          {renderButtons()}
        </DialogContent>
      </Dialog>

      {/* 삭제 확인 모달 */}
      <Dialog
        open={isDeleteConfirmModalOpen}
        onOpenChange={setIsDeleteConfirmModalOpen}
      >
        <DialogContent className="w-[420px] max-w-[90vw] flex flex-col items-center gap-4 z-[150]">
          <DialogHeader>
            <DialogTitle className="heading2-bold text-semantic-label-regular text-center">
              Delete Template
            </DialogTitle>
          </DialogHeader>

          <div className="text-center py-4">
            <p className="body1-reading-medium text-semantic-negative">
              *템플릿을 삭제합니다.
            </p>
            <p className="caption1-medium text-semantic-label-neutral mt-2">
              Are you sure you want to delete it? <br />
              Cannot be recovered after delection.
            </p>
          </div>

          <div className="flex gap-3 w-full">
            <Button
              variant="ghost"
              className="flex-1 bg-semantic-fill-strong hover:bg-semantic-fill-strong/90 text-semantic-label-alternative hover:text-semantic-label-alternative"
              onClick={handleDeleteCancel}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-hy-blue hover:bg-hy-blue/90 text-white"
              onClick={handleDeleteConfirm}
              disabled={isDeletePending}
            >
              {isDeletePending ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
