import { CommonModal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/stores/useStore";
import { useRouter } from "next/navigation";
import { usePersonalGroupStore } from "stores/usePersonalGroupStore";

export default function JoinModal() {
  const router = useRouter();
  const { selectedItemDetail } = usePersonalGroupStore();
  const { modalType, closeModal } = useModalStore();
  const isOpen = modalType === "joinModal";

  const isJoinApproved = !selectedItemDetail?.requiresJoinApproval;

  // 가입 승인 여부에 따른 확인 버튼 핸들러
  const handleConfirm = () => {
    if (isJoinApproved) {
      router.push(`/personal_group/${selectedItemDetail?.id}`);
      closeModal();
    } else {
      closeModal();
    }
  };

  return (
    <CommonModal
      title="퍼스널 그룹 가입신청"
      open={isOpen}
      onOpenChange={closeModal}
      action={
        <div className="flex flex-1 gap-[8px]">
          <Button className="flex-1" size="medium" variant="solid_grey" onClick={() => closeModal()}>
            {isJoinApproved ? "닫기" : "취소"}
          </Button>
          <Button className="flex-1" size="medium" variant="solid" onClick={handleConfirm}>
            {isJoinApproved ? "방문" : "확인"}
          </Button>
        </div>
      }>
      <div className="flex flex-col items-center text-center mt-4">
        {isJoinApproved ? (
          <p className="label1-reading-medium text-semantic-label-neutral">그룹에 가입이 완료 되었습니다.</p>
        ) : (
          <p className="label1-reading-medium text-semantic-label-neutral">
            그룹에 가입신청을 진행합니다.
            <br />
            가입절차가 완료되면 알림에서 <br />
            결과를 확인하실 수 있습니다.
          </p>
        )}
      </div>
    </CommonModal>
  );
}
