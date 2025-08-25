import { CommonModal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/stores/useStore";

const SignInFailedModal = ({}) => {
  const { modalType, closeModal } = useModalStore();
  const isOpen = modalType === "signInFailed";

  return (
    <CommonModal title="로그인 실패" open={isOpen} onOpenChange={closeModal} className="mt-[-100px] lg:mt-0 max-w-[420px]">
      <div className="mt-[15px]">
        <div className="text-[#5A5C63] text-center font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px]">
          <span>
            등록된 ID 정보와 패스워드가 일치하지 않습니다.
            <br /> 다시 시도해주시기 바랍니다.
          </span>
        </div>
        <div className="mt-[16px]" />
        <Button
          onClick={closeModal}
          className="flex flex-col justify-center items-center self-stretch px-[20px] py-[9px] rounded-[8px] bg-[#0626A9] hover:bg-[#0626A9] cursor-pointer text-white text-center body2-normal-bold w-full"
        >
          <span>확인</span>
        </Button>
      </div>
    </CommonModal>
  );
};

export default SignInFailedModal;
