import { CommonModal } from "@/components/modal";
import Margin from "@/components/Margin";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/stores/useStore";
import { usePersonalGroupStore } from "stores/usePersonalGroupStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { personalGroupAPI } from "@/api/personal_group/api";
import { useRouter } from "next/navigation";

const DeletePersonalGroupModal = () => {
  const { modalType, openModal, closeModal } = useModalStore();
  const router = useRouter();
  const queryClient = useQueryClient();
  // 선택된 그룹 상세 데이터
  const { selectedItemDetail } = usePersonalGroupStore();

  // 현재 모달이 열려있는지 확인 (deletePersonalGroup 타입일 때만 열림)
  const isOpen = modalType === "deletePersonalGroup";

  // 퍼스널 그룹 삭제 mutation
  const deletePersonalGroupMutation = useMutation({
    mutationFn: personalGroupAPI.deletePersonalGroup,
    onSuccess: () => {
      console.log("퍼스널 그룹 삭제 성공");

      // 관련 캐시 데이터 무효화
      queryClient.invalidateQueries({ queryKey: ["notices"] }); // 공지사항 목록
      queryClient.invalidateQueries({ queryKey: ["personal-groups"] }); // 퍼스널 그룹 목록

      closeModal();
      // 퍼스널 그룹 목록 페이지로 이동
      router.push("/personal_group");
    },
    onError: (error) => {
      console.error("퍼스널 그룹 삭제 실패:", error);
      // TODO: 에러 처리 (토스트 메시지 등)
    },
  });

  const handleCancel = () => {
    // 딜리트 모달만 닫고 에딧 모달로 돌아가기
    openModal("personalGroupEdit");
  };

  const handleDelete = () => {
    if (selectedItemDetail?.id) {
      deletePersonalGroupMutation.mutate(selectedItemDetail.id);
    }
  };

  return (
    <CommonModal title="Personal Group 삭제 " open={isOpen} onOpenChange={handleCancel}>
      <Margin H={16} />
      <div className="flex flex-col items-center text-center">
        <span className="text-[#E00] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px]">*그룹을 삭제합니다.</span>
        <p className="text-[#5A5C63] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] mt-[8px]">
          삭제 후에도 슬랙에 개설된 그룹 채널은
          <br />
          별도의 삭제가 필요합니다.
        </p>
      </div>
      <Margin H={16} />
      <div className="flex gap-[8px]">
        <Button className="flex-1" size="medium" variant="solid_grey" onClick={handleCancel}>
          취소
        </Button>
        <Button className="flex-1" size="medium" variant="solid" onClick={handleDelete} disabled={deletePersonalGroupMutation.isPending}>
          {deletePersonalGroupMutation.isPending ? "삭제 중..." : "삭제"}
        </Button>
      </div>
    </CommonModal>
  );
};

export default DeletePersonalGroupModal;
