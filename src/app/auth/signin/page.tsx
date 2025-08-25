"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import SignInFailedModal from "./SignInFailedModal";
import { useModalStore, useAuthStore } from "@/stores/useStore";
import FindPasswordModal from "./FindPasswordModal";
import { clearCookie, clearPanoptoCookies } from "@/common/utils/cookes";
import { tokenManager } from "@/lib/tokenManager";


const SignIn = () => {
  const router = useRouter();
  const { openModal } = useModalStore();
  const { login, isLoading, clearError } = useAuthStore();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    clearPanoptoCookies();
    tokenManager.clearTokens();
    clearCookie();
  }, []);

  const handleFindPassword = () => {
    openModal("findPassword");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!id || !password) {
      openModal("signInFailed");
      return;
    }

    try {
      clearError();
      await login(id, password);
      
      // 로그인 성공 시 홈페이지로 이동
      router.replace("/");
    } catch (err) {
      console.error("로그인 실패:", err);
      openModal("signInFailed");
    }
  };

  const handleOauthLogin = async () => {
    // 한양대 통합 로그인 페이지로 이동
    const redirectUri = `${process.env.NEXT_PUBLIC_FRONT_URL}/auth/oauth`;
    const clientId = process.env.NEXT_PUBLIC_HY_CLIENT_ID;
    const scope = "10,35";

    window.location.href = `https://api.hanyang.ac.kr/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}`;
  }

  return (
    <div className="w-full flex flex-col items-center">
      <SignInFailedModal />
      <FindPasswordModal />

      <form onSubmit={handleSubmit}>
        <div className="w-full flex flex-col items-center">
          <div
            className="
              flex w-[90vw] max-w-[448px] lg:p-[24px] mt-[24px] lg:mt-[224px] flex-col items-center gap-[16px]
              rounded-[20px] bg-[#FFF] lg:shadow-[0px_6px_12px_0px_rgba(0,0,0,0.12),0px_4px_8px_0px_rgba(0,0,0,0.08),0px_0px_4px_0px_rgba(0,0,0,0.08)]"
          >
            <div className="text-center font-pretendard text-[20px] font-semibold leading-[140%] tracking-[-0.24px] text-[#171719]">
              <span>일반 로그인</span>
            </div>
            <div className="w-full">
              <div className="font-pretendard text-[12px] font-medium leading-[133.4%] tracking-[0.302px] text-[rgba(70,71,76,0.68)]">
                <span>ID</span>
              </div>
              <div className="mt-[8px]" />
              <input
                type="text"
                placeholder="아이디를 입력하세요"
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="
                  flex w-full px-[14px] py-[12px] flex-col items-start gap-[10px]
                  rounded-[8px] border border-[#DBDCDF] bg-[#FFF] text-[#171719]
                  text-[13px] font-normal leading-[138.5%] tracking-[0.252px] font-pretendard
                  placeholder:text-[rgba(70,71,76,0.36)]
                "
              />
            </div>
            <div className="w-full">
              <div className="font-pretendard text-[12px] font-medium leading-[133.4%] tracking-[0.302px] text-[rgba(70,71,76,0.68)]">
                <span>Password</span>
              </div>
              <div className="mt-[8px]" />
              <input
                type="password"
                placeholder="비밀번호를 입력하세요"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="
                  flex w-full px-[14px] py-[12px] flex-col items-start gap-[10px]
                  rounded-[8px] border border-[#DBDCDF] bg-[#FFF] text-[#171719]
                  text-[13px] font-normal leading-[138.5%] tracking-[0.252px] font-pretendard
                  placeholder:text-[rgba(70,71,76,0.36)]
                "
              />
            </div>
            <div
              onClick={handleFindPassword}
              className="
                py-[8px]
                text-[rgba(70,71,76,0.84)]
                font-pretendard
                text-[11px]
                font-medium
                leading-[127.3%]
                tracking-[0.342px]
                underline
                w-full
                flex
                items-center
                cursor-pointer
                "
            >
              <Image
                src="/find_password.svg"
                alt="find_password"
                width={18}
                height={18}
                className="w-[18px] h-[18px]"
                draggable={false}
              />
              <div className="ml-[3px]" />
              <span>비밀번호를 잊으셨나요?</span>
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="
                flex flex-col justify-center items-center self-stretch 
                px-[28px] py-[12px] 
                rounded-[10px] 
                bg-[#0626A9] 
                text-[#FFF] text-center 
                font-pretendard 
                text-[16px] font-semibold 
                leading-[150%] 
                tracking-[0.091px]
                cursor-pointer
                hover:bg-[#0626A9]
                "
            >
              <span>{isLoading ? "로그인 중..." : "로그인"}</span>
            </Button>
          </div>
        </div>
      </form>

      <div className="w-[90vw] border-b border-[#E5E5E5] mt-[28px] lg:hidden" />
      <div className="m-[14px] lg:m-[28px]" />

      <Button
        type="button"
        className="
          flex w-[90vw] max-w-[448px] h-[60px] lg:h-[72px] px-[28px] py-[12px] justify-center items-center gap-[12px]
          flex-shrink-0 rounded-[10px] border border-[rgba(6,38,169,0.2)] text-[#0626A9] bg-[#fff]
          cursor-pointer
          hover:bg-[#fff]
        "
        onClick={handleOauthLogin}
      >
        <Image
          src="/signin_person.svg"
          alt="signin_person"
          width={18}
          height={18}
          className="w-[18px] h-[18px]"
          draggable={false}
        />
        <span className="heading2-bold">통합 로그인</span>
      </Button>
    </div>
  );
};

export default SignIn;
