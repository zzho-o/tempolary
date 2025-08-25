import { CommonModal } from "@/components/modal";
import { Input } from "@/components/ui/input";
import { useModalStore } from "@/stores/useStore";
import CategorySelect from "@/app/personal_group/components/Dropdowns/CategorySelect";
import { useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import HashTagSelect from "@/app/personal_group/components/Dropdowns/HashTagSelect";
import { Button } from "@/components/ui/button";
import { InviteesInput } from "@/components/inviteesInput/inviteesInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormItem } from "@/components/form";
import { InviteeResDto } from "@/api/user/dto/user.dto";
import { usePersonalGroupStore } from "stores/usePersonalGroupStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { personalGroupAPI } from "@/api/personal_group/api";
import { toast } from "sonner";

// Zod 스키마 정의
const editPersonalGroupSchema = z.object({
  title: z.string().min(1, "제목을 입력해주세요"),
  description: z.string(),
  personalGroupType: z.enum(["OPEN", "PRIVATE"]),
  requiresJoinApproval: z.boolean(),
  hashtags: z.array(z.number()),
  attendances: z.array(z.string()),
});

type EditPersonalGroupFormData = z.infer<typeof editPersonalGroupSchema>;

/**
 * Personal Group 수정 모달 컴포넌트
 *
 * 이 모달은 사용자가 기존 Personal Group을 수정할 때 사용됩니다.
 * - 제목, 구분(Open/Private), 가입 승인 여부, 소개, 해시태그를 입력받습니다.
 * - 모달이 닫힐 때마다 입력된 데이터를 초기화합니다.
 */
export default function EditPersonalGroupModal() {
  // 모달 상태 관리 (Zustand store 사용)
  const { modalType, closeModal, openModal } = useModalStore();
  // 선택된 그룹 상세 데이터
  const { selectedItemDetail } = usePersonalGroupStore();
  // Query Client for cache management
  const queryClient = useQueryClient();

  // 현재 모달이 열려있는지 확인 (personalGroupEdit 타입일 때만 열림)
  const isOpen = modalType === "personalGroupEdit" || modalType === "deletePersonalGroup";

  // react-hook-form 설정
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<EditPersonalGroupFormData>({
    resolver: zodResolver(editPersonalGroupSchema),
    defaultValues: {
      title: "",
      description: "",
      personalGroupType: "OPEN",
      requiresJoinApproval: false,
      hashtags: [],
      attendances: [],
    },
  });

  // 데이터 도착하면 기본값 설정
  useEffect(() => {
    if (selectedItemDetail) {
      reset({
        title: selectedItemDetail.title,
        description: selectedItemDetail.description,
        personalGroupType: selectedItemDetail.personalGroupType,
        requiresJoinApproval: selectedItemDetail.requiresJoinApproval,
        hashtags: selectedItemDetail.personalGroupHashtagDto?.map((hashtag) => hashtag.id) || [],
        attendances: [],
      });
    }
  }, [selectedItemDetail, reset]);

  const personalGroupType = watch("personalGroupType");
  const requiresJoinApproval = watch("requiresJoinApproval");

  // 퍼스널 그룹 수정 mutation
  const editPersonalGroupMutation = useMutation({
    mutationFn: (data: EditPersonalGroupFormData) => personalGroupAPI.editPersonalGroup(selectedItemDetail?.id || 0, data),
    onSuccess: (data) => {
      console.log("퍼스널 그룹 수정 성공:", data);
      toast.success("퍼스널 그룹이 성공적으로 수정되었습니다.");

      // 퍼스널 그룹 목록 조회 캐시 삭제 및 새로고침
      queryClient.invalidateQueries({ queryKey: ["personalGroups"] });

      closeModal();
    },
    onError: (error) => {
      console.error("퍼스널 그룹 수정 실패:", error);
      toast.error("퍼스널 그룹 수정에 실패했습니다.");
    },
  });

  // 모달이 닫힐 때마다 폼 데이터 초기화
  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  // 폼 제출 핸들러
  const onSubmit = async (data: EditPersonalGroupFormData) => {
    try {
      console.log("폼 데이터:", data);
      // Personal Group 수정 API 호출
      editPersonalGroupMutation.mutate(data);
    } catch (error) {
      console.error("퍼스널 그룹 수정 실패:", error);
    }
  };

  // 퍼스널 그룹 삭제 핸들러
  const handleDeletePersonalGroup = () => {
    openModal("deletePersonalGroup");
  };

  // 초대자 설정
  const handleAttendancesChange = (invitees: InviteeResDto[]) => {
    const emails = invitees.map((invitee) => invitee.email);
    setValue("attendances", emails);
  };

  return (
    <CommonModal
      title="Personal Group 수정"
      open={isOpen}
      onOpenChange={closeModal}
      action={
        <section className="flex gap-2 flex-1">
          <Button type="button" className="flex-1 py-[9px]" size="medium" variant="solid_grey" onClick={handleDeletePersonalGroup}>
            삭제
          </Button>
          <Button
            type="submit"
            className="flex-1 py-[9px]"
            size="medium"
            variant="solid"
            onClick={handleSubmit(onSubmit)}
            disabled={editPersonalGroupMutation.isPending}>
            {editPersonalGroupMutation.isPending ? "수정 중..." : "수정"}
          </Button>
        </section>
      }
      className="lg:w-[420px]">
      {/* 모달 내용 영역 - 스크롤 제거하고 flex 레이아웃만 사용 */}
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex flex-col gap-5">
        {/* 제목 입력 필드 */}
        <FormItem label="제목" error={errors.title?.message} required>
          <Input
            {...register("title")}
            placeholder="제목을 입력해주세요"
            className="h-10 placeholder:label2-regular placeholder:text-semantic-label-assistive border border-semantic-line-non-opaque-primary label1-reading-medium text-semantic-label-regular"
          />
        </FormItem>

        {/* 그룹 구분 선택 (공개/비공개) */}
        <FormItem label="구분">
          <CategorySelect
            category={personalGroupType === "OPEN" ? "Open" : "Private"}
            setCategory={(category) => setValue("personalGroupType", category === "Open" ? "OPEN" : "PRIVATE")}
            disabled={true}
          />
        </FormItem>

        {/* 가입 승인 필요 여부 토글 스위치 */}
        {personalGroupType === "OPEN" && (
          <FormItem label="가입 승인 여부" className="flex-row gap-2 items-center">
            <Switch checked={requiresJoinApproval} onCheckedChange={(checked) => setValue("requiresJoinApproval", checked)} />
          </FormItem>
        )}

        {/* 그룹 소개 텍스트 영역 */}
        <FormItem label="소개" error={errors.description?.message}>
          <Textarea
            {...register("description")}
            placeholder="간단한 소개글을 입력해주세요"
            className="resize-none h-[172px] border border-semantic-line-non-opaque-primary placeholder:label2-regalar placeholder:text-semantic-label-assistive label1-reading-medium text-semantic-label-regular"
          />
        </FormItem>

        {/* Private일 때 초대자 명단 영역 */}
        {personalGroupType === "PRIVATE" && (
          <FormItem label="Attendance">
            <InviteesInput onChange={handleAttendancesChange} currentPage="personalGroup" />
          </FormItem>
        )}

        {/* 해시태그 선택 컴포넌트 */}
        <FormItem label="해시태그">
          <HashTagSelect
            selectedTags={watch("hashtags")}
            setSelectedTags={(value) => {
              const hashtags = typeof value === "function" ? value(watch("hashtags")) : value;
              setValue("hashtags", hashtags);
            }}
            currentPage="personalGroup"
          />
        </FormItem>
      </form>
    </CommonModal>
  );
}
