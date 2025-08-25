import { CommonModal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useModalStore } from "@/stores/useStore";
import EmailDropDown from "./EmailDropDown";
import { useEffect, useState } from "react";

const FindPasswordModal = ({}) => {
  const { modalType, closeModal } = useModalStore();
  const isOpen = modalType === "findPassword";
  const [validEmail, setValidEmail] = useState<boolean>(false);
  const [title, setTitle] = useState<
    "비밀번호 확인 메일 발송 성공" | "일반 로그인 비밀번호 찾기"
  >("일반 로그인 비밀번호 찾기");

  const handleSendEmail = () => {
    setTitle("비밀번호 확인 메일 발송 성공");
    setValidEmail(true);
  };

  useEffect(() => {
    setTitle("일반 로그인 비밀번호 찾기");
    setValidEmail(false);
  }, [isOpen]);

  return (
    <CommonModal title={title} open={isOpen} onOpenChange={closeModal} className="mt-[-100px] lg:mt-0 max-w-[420px] lg:w-[420px]">
      {!validEmail ? (
        <div className="mt-[16px]">
          <div className="text-center text-[#5A5C63] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px]">
            <span>
              등록된 본인의 이메일을 입력후 <br className="lg:hidden" /> 메일
              보내기 버튼을 선택합니다.
            </span>
          </div>
          <div className="mt-[16px]" />
          <div className="flex items-center">
            <input className="hidden lg:flex flex-col w-auto items-start self-stretch px-[14px] py-[8px] rounded-[8px] border border-[#DBDCDF] bg-white text-[#171719] text-[14px] font-medium leading-[142.9%] tracking-[0.203px]" />
            <input className="flex lg:hidden flex-col w-full items-start self-stretch px-[14px] py-[8px] rounded-[8px] border border-[#DBDCDF] bg-white text-[#171719] text-[14px] font-medium leading-[142.9%] tracking-[0.203px]" />
            <div className="hidden lg:flex mx-[8px] text-black text-[14px] font-medium leading-[142.9%] tracking-[0.203px] font-pretendard">
              <span>@</span>
            </div>
            <div className="hidden lg:flex relative w-[143px]">
              <EmailDropDown />
            </div>
          </div>
          <div className="mt-[16px]" />
          <Button
            onClick={handleSendEmail}
            className="flex flex-col justify-center items-center self-stretch px-[20px] py-[9px] rounded-[8px] bg-[#0626A9] hover:bg-[#0626A9] cursor-pointer text-white text-center font-pretendard text-[15px] font-semibold leading-[146.7%] tracking-[0.144px] w-full"
          >
            <span>확인</span>
          </Button>
        </div>
      ) : (
        <div className="mt-[16px]">
          <div className="text-center text-[#5A5C63] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px]">
            <span>
              성공적으로 메일이 발송되었습니다.
              <br />
              메일함에서 비밀번호 확인 메일을 확인하세요.
            </span>
          </div>
          <div className="mt-[16px]" />
          <Button
            onClick={closeModal}
            className="flex flex-col justify-center items-center self-stretch px-[20px] py-[9px] rounded-[8px] bg-[#0626A9] hover:bg-[#0626A9] cursor-pointer text-white text-center font-pretendard text-[15px] font-semibold leading-[146.7%] tracking-[0.144px] w-full"
          >
            <span>확인</span>
          </Button>
        </div>
      )}
    </CommonModal>
  );
};

export default FindPasswordModal;
