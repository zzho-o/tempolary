"use client";

import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import MyProfileMobile from "./Mobile";
import PasswordModal from "./PasswordModal";
// import { useModalStore } from "@/stores/useStore";
import { userApi } from "@/api/user";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ChangePasswordReqDto, ProfileUpdateReqDto } from "@/api/user/dto/profile.dto";
import { Input } from "@/components/ui/input";
import BirthDateSelect from "./BirthDaySelect";
import PhoneInput from "./phoneInput/phoneInput";
import { toast } from "sonner";
import { formatPhoneNumber } from "@/common/utils";
import { useQueryClient } from "@tanstack/react-query";
import { PageLayout } from "@/components/layout";

const MyProfile = () => {
  const queryClient = useQueryClient();
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const phoneRef = useRef<string>("");
  const birthDateRef = useRef<string>("");
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmPasswordRef = useRef<HTMLInputElement>(null);
  // const { openModal } = useModalStore();

  //api
  // getProfile
  const { data: profile } = useQuery({
    queryKey: ["profile"],
    queryFn: () => userApi.getProfile(),
    
  });
  // updateProfile
  const { mutate: updateProfile } = useMutation({
    mutationFn: (data: ProfileUpdateReqDto) => userApi.updateProfile(data),
    onSuccess: (data) => {
      if (data.success) {
        toast.success("프로필 수정에 성공했습니다.");
        queryClient.invalidateQueries({ queryKey: ["profile"] });
        setIsEdit(false);
      } else {
        toast.error("프로필 수정에 실패했습니다.");
      }
    },
  });
  // changePassword
  const { mutate: changePassword } = useMutation({
    mutationFn: (data: ChangePasswordReqDto) => userApi.changePassword(data),
    onSuccess: (data) => {
      if (data) {
        toast.success("비밀번호 변경에 성공했습니다.");
        passwordRef.current!.value = "";
        confirmPasswordRef.current!.value = "";
      } else {
        toast.error("비밀번호 변경에 실패했습니다.");
      }
    },
  });

  // logout
  const { mutate: logoutMutation } = useMutation({
    mutationFn: () => userApi.logout(),
    onSuccess: () => {
      window.location.href = "/auth/signin";
    },
  });

  const handleChangePassword = () => {
    if (passwordRef.current?.value === "") {
      toast.error("비밀번호를 입력해주세요.");
      return;
    }
    if (passwordRef.current?.value !== confirmPasswordRef.current?.value) {
      toast.error("비밀번호가 일치하지 않습니다.");
      return;
    }
    changePassword({
      password: passwordRef.current?.value || "",
    });
  };

  const handleEdit = () => {
    setIsEdit(true);
  };
  const handleSave = () => {
    updateProfile({
      mobile: phoneRef.current,
      dateOfBirth: birthDateRef.current,
    });
  };

  const logout = () => {
    logoutMutation();
  }

  const InfoComponent = ({ label, value }: { label: React.ReactNode, value?: React.ReactNode }) => {
    return (
      <div className="w-full">
        <div className="flex items-center">
          <div className="flex w-[157px] min-w-[157px] text-[#70737C] label1-reading-medium">
            <span>{label}</span>
          </div>
          <div className="flex w-auto text-[#171719] label1-reading-medium">
            <span>{value}</span>
          </div>
        </div>
        <div className="w-full h-[1px] mt-[18px] mb-[18px] bg-[#DBDCDF]" />
      </div>
    )
  }
  return (
    <PageLayout>
      <PasswordModal />
      <form className="hidden lg:block">
        <div className="flex flex-col w-full">
          <div className="flex w-full items-center justify-between">
            <span className="title2-medium">My Profile</span>
            <Button variant="outline" size="small" onClick={() => logout()}>logout</Button>
          </div>
          <div className="mt-[40px]" />
          <div className="text-[#212225] font-pretendard text-[16px] font-medium leading-[162.5%] tracking-[0.091px]">
            <span>Primary Member Information</span>
          </div>
          <div className="w-full h-[1px] mt-[16px] mb-[18px] bg-[#878A93]" />
          <InfoComponent label="아이디" value={profile?.userId} />
          <InfoComponent label="이름" value={profile?.userName} />
          <InfoComponent label="영문이름" value={profile?.userEname} />
          <InfoComponent label="E-mail" value={profile?.email} />
          <InfoComponent label="가입유형" value={profile?.registerType} />
          <InfoComponent label="역할" value={profile?.organizationName} />
          <InfoComponent label="소속" value={profile?.department} />
          <InfoComponent label="학과" value={profile?.role} />

          <div className="w-full">
            <div className="flex">
              <div className="flex w-[157px] min-w-[157px] text-[#70737C] label1-reading-medium">
                <span>
                  change
                  <br />
                  password
                </span>
              </div>
              <div className="flex flex-1 flex-row">
                <div className="flex flex-col max-w-[400px] w-full gap-[8px]">
                  <Input
                    ref={passwordRef}
                    type="password"
                    placeholder="비밀번호를 입력해주세요"
                  />
                  <Input
                    ref={confirmPasswordRef}
                    type="password"
                    placeholder="비밀번호를 한번 더 입력해주세요"
                  />
                </div>
                <div className="flex items-end">
                  <div className="ml-[12px]" />
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => handleChangePassword()}
                  >
                    Confirm
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-full">
          <div className="mt-[108px]" />
          <div className="text-[#212225] font-pretendard text-[16px] font-medium leading-[162.5%] tracking-[0.091px]">
            <span>Additional Information</span>
          </div>
          <div className="w-full h-[1px] mt-[16px] mb-[18px] bg-[#878A93]" />
          <InfoComponent label={<>Modile phone<br />number</>}
            value={
              isEdit ? (
                <PhoneInput
                  onChange={(phone) => phoneRef.current = phone}
                  phone={profile?.mobile}
                />
              ) : (
                formatPhoneNumber(profile?.mobile)
              )
            }
          />
          <InfoComponent label="Date of birth"
            value={
              isEdit ? (
                <BirthDateSelect
                  birthDate={profile?.dateOfBirth}
                  setBirthDate={(birthDate) => {
                    birthDateRef.current = birthDate;
                  }}
                />
              ) : (
                profile?.dateOfBirth
              )
            } />
        </div>
        <div className="mt-[48px]" />
        <div className="w-full flex justify-center">
          {!isEdit ? (
            <Button
              onClick={handleEdit}
              variant="solid"
              type="button"
              size="medium"
              className="w-[400px]"
            >
              <span>Edit</span>
            </Button>
          ) : (
            <Button
              variant="solid"
              type="button"
              size="medium"
              className="w-[400px]"
              onClick={handleSave}
            >
              <span>Save</span>
            </Button>
          )}
        </div>
        <div className="mt-[160px]" />
      </form>
      <MyProfileMobile />
    </PageLayout>
  );
};

export default MyProfile;
