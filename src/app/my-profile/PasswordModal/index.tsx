import { CommonModal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/stores/useStore";

const PasswordModal = () => {
  const { modalType, closeModal } = useModalStore();
  const isOpen = modalType === "posswordChanged";

  return (
    <CommonModal
      title="비밀번호 변경 완료"
      open={isOpen}
      onOpenChange={closeModal}
    >
      <div className="mt-[15px] w-[313px] lg:w-[372px]">
        <div className="text-[#5A5C63] text-center font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px]">
          <span>성공적으로 비밀번호 변경이 완료되었습니다.</span>
        </div>
        <div className="mt-[16px]" />
        <Button
          onClick={closeModal}
          className="flex flex-col justify-center items-center self-stretch px-[20px] py-[9px] rounded-[8px] bg-[#0626A9] hover:bg-[#0626A9] cursor-pointer text-white text-center font-pretendard text-[15px] font-semibold leading-[146.7%] tracking-[0.144px] w-full"
        >
          <span>확인</span>
        </Button>
      </div>
    </CommonModal>
  );
};

export default PasswordModal;
