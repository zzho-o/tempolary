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
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { personalGroupAPI } from "@/api/personal_group/api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// Zod 스키마 정의
const createPersonalGroupSchema = z.object({
  title: z.string().min(1, "제목을 입력해주세요"),
  description: z.string().min(1, "퍼스널 그룹 소개를 입력해주세요"),
  personalGroupType: z.enum(["OPEN", "PRIVATE"]),
  requiresJoinApproval: z.boolean(),
  hashtags: z.array(z.number()),
  attendances: z.array(z.string()),
});

type CreatePersonalGroupFormData = z.infer<typeof createPersonalGroupSchema>;

/**
 * Personal Group 생성 모달 컴포넌트
 *
 * 이 모달은 사용자가 새로운 Personal Group을 생성할 때 사용됩니다.
 * - 제목, 구분(Open/Private), 가입 승인 여부, 소개, 해시태그를 입력받습니다.
 * - 모달이 닫힐 때마다 입력된 데이터를 초기화합니다.
 */
const NewPersonalGroupModal = () => {
  // 모달 상태 관리 (Zustand store 사용)
  const { modalType, closeModal } = useModalStore();
  const router = useRouter();

  // 현재 모달이 열려있는지 확인 (createPersonalGroup 타입일 때만 열림)
  const isOpen = modalType === "createPersonalGroup";

  // react-hook-form 설정
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<CreatePersonalGroupFormData>({
    resolver: zodResolver(createPersonalGroupSchema),
    defaultValues: {
      title: "",
      description: "",
      personalGroupType: "OPEN",
      requiresJoinApproval: false,
      hashtags: [],
      attendances: [],
    },
  });

  const personalGroupType = watch("personalGroupType");
  const requiresJoinApproval = watch("requiresJoinApproval");

  // 퍼스널 그룹 생성 mutation
  const queryClient = useQueryClient();
  const createPersonalGroupMutation = useMutation({
    mutationFn: personalGroupAPI.createPersonalGroup,
    onSuccess: () => {
      closeModal();
      // 생성된 퍼스널 그룹 목록 페이지로 이동
      router.push(`/personal_group`);
      queryClient.invalidateQueries({ queryKey: ["personal-groups"] });
      toast.success("퍼스널 그룹이 생성되었습니다.");
    },
    onError: (error) => {
      toast.error("퍼스널 그룹 생성 실패");
      console.error("퍼스널 그룹 생성 실패:", error);
    },
  });

  // 모달이 닫힐 때마다 폼 데이터 초기화
  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  // 폼 제출 핸들러
  const onSubmit = async (data: CreatePersonalGroupFormData) => {
    try {
      console.log("폼 데이터:", data);
      // Personal Group 생성 API 호출
      createPersonalGroupMutation.mutate(data);
    } catch (error) {
      console.error("퍼스널 그룹 생성 실패:", error);
    }
  };

  // 초대자 설정
  const handleAttendancesChange = (invitees: InviteeResDto[]) => {
    const emails = invitees.map((invitee) => invitee.email);
    setValue("attendances", emails);
  };

  return (
    <CommonModal
      title="Personal Group 생성"
      open={isOpen}
      onOpenChange={closeModal}
      action={
        <Button className="flex-1 py-[9px]" size="medium" variant="solid" onClick={handleSubmit(onSubmit)} disabled={createPersonalGroupMutation.isPending}>
          {createPersonalGroupMutation.isPending ? "생성 중..." : "생성"}
        </Button>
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
            setCategory={(category) => {
              const newType = category === "Open" ? "OPEN" : "PRIVATE";
              setValue("personalGroupType", newType);
              // PRIVATE 타입일 때 자동으로 가입 승인 필요로 설정
              if (newType === "PRIVATE") {
                setValue("requiresJoinApproval", true);
              }
              // OPEN 타입일 때 attendances 배열을 빈 배열로 초기화
              if (newType === "OPEN") {
                setValue("attendances", []);
              }
            }}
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

      {/* 모달 하단 액션 버튼 영역 */}
    </CommonModal>
  );
};

export default NewPersonalGroupModal;
