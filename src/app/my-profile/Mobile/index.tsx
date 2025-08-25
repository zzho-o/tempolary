import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";
import MyProfileMobileCalendar from "./MyProfileMobileCalendar";
import PositionDropDown from "./PositionDropDown";
import { useModalStore } from "@/stores/useStore";
const inputStyle = `
  flex flex-col items-start gap-[10px]
  w-full h-[40px] px-[14px] py-[12px] flex-shrink-0
  rounded-[8px] border border-[#DBDCDF] 
  text-[#171719] text-[13px] font-normal leading-[138.5%] tracking-[0.252px] font-pretendard
  placeholder:text-[rgba(70,71,76,0.36)]
`;

const MyProfileMobile = () => {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>("");
  const [birthDate, setBirthDate] = useState<string>("");
  const [position, setPosition] = useState<string>("");
  const { openModal } = useModalStore();

  const handleConfirm = () => {
    openModal("posswordChanged");
  };

  const formatPhoneNumber = (input: string) => {
    const numbersOnly = input.replace(/\D/g, "");

    if (numbersOnly.length < 4) {
      return numbersOnly;
    } else if (numbersOnly.length < 8) {
      return numbersOnly.replace(/(\d{3})(\d{1,4})/, "$1-$2");
    } else {
      return numbersOnly.replace(/(\d{3})(\d{4})(\d{1,4})/, "$1-$2-$3");
    }
  };
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
  };
  const handleEdit = () => {
    setIsEdit(true);
  };
  return (
    <div className="w-full lg:hidden">
      <form>
        <div
          className="
            text-[#0F0F10]
            font-pretendard text-[28px] font-medium
            leading-[135.8%] tracking-[-0.661px]
            "
        >
          <span>My Profile</span>
        </div>
        <div className="mt-[20px]" />
        <div
          className="
            text-[#212225]
            font-pretendard text-[16px] font-medium
            leading-[162.5%] tracking-[0.091px]
            "
        >
          <span>Primary Member Information</span>
        </div>
        <div className="bg-[#878A93] w-full h-[1px] my-[16px]" />
        <div className="flex items-cneter">
          <div
            className="
            flex-105
            text-[#70737C]
            font-pretendard text-[14px] font-medium
            leading-[157.1%] tracking-[0.203px]
            "
          >
            <span>아이디</span>
          </div>
          <div
            className="
            flex-167
            text-[#171719]
            font-pretendard text-[14px] font-medium
            leading-[157.1%] tracking-[0.203px]
            "
          >
            <span>001</span>
          </div>
        </div>
        <div className="bg-[#DBDCDF] w-full h-[1px] my-[16px]" />
        <div className="flex items-cneter">
          <div
            className="
            flex-105
            text-[#70737C]
            font-pretendard text-[14px] font-medium
            leading-[157.1%] tracking-[0.203px]
            "
          >
            <span>이름</span>
          </div>
          <div
            className="
            flex-167
            text-[#171719]
            font-pretendard text-[14px] font-medium
            leading-[157.1%] tracking-[0.203px]
            "
          >
            <span>김한양</span>
          </div>
        </div>
        <div className="bg-[#DBDCDF] w-full h-[1px] my-[16px]" />
        <div className="flex items-cneter">
          <div
            className="
            flex-105
            text-[#70737C]
            font-pretendard text-[14px] font-medium
            leading-[157.1%] tracking-[0.203px]
            "
          >
            <span>E-mail</span>
          </div>
          <div
            className="
            flex-167
            text-[#171719]
            font-pretendard text-[14px] font-medium
            leading-[157.1%] tracking-[0.203px]
            "
          >
            <span>hanyang@gmail.com</span>
          </div>
        </div>
        <div className="bg-[#DBDCDF] w-full h-[1px] my-[16px]" />
        <div className="flex items-cneter ">
          <div
            className="
            flex-105
            text-[#70737C]
            font-pretendard text-[14px] font-medium
            leading-[157.1%] tracking-[0.203px]
            "
          >
            <span>
              change
              <br />
              password
            </span>
          </div>
          <div className="flex flex-col justify-start flex-167 ">
            <input
              type="password"
              placeholder="비밀번호를 입력해주세요"
              className="
                    w-full
                    h-[40px]
                    flex flex-col items-start gap-[10px] px-[14px] py-[12px] self-stretch
                    rounded-[8px] border border-[#DBDCDF] bg-white
                    text-[14px] font-medium leading-[157.1%] tracking-[0.203px] text-[#171719] font-pretendard
                    placeholder:text-[13px] placeholder:font-normal placeholder:leading-[138.5%]
                    placeholder:tracking-[0.252px] placeholder:text-[rgba(70,71,76,0.36)]
                "
            />
            <div className="mt-[8px] w-full flex items-center">
              <input
                type="password"
                placeholder="비밀번호를 한번 더 입력해주세요"
                className="
                        w-full
                        h-[40px]
                        flex flex-col items-start gap-[10px] px-[14px] py-[12px] self-stretch
                        rounded-[8px] border border-[#DBDCDF] bg-white
                        text-[14px] font-medium leading-[157.1%] tracking-[0.203px] text-[#171719] font-pretendard
                        placeholder:text-[13px] placeholder:font-normal placeholder:leading-[138.5%]
                        placeholder:tracking-[0.252px] placeholder:text-[rgba(70,71,76,0.36)]
                    "
              />
            </div>
            <div className="mt-[16px]" />
            <Button
              type="button"
              onClick={handleConfirm}
              className="
                    inline-flex h-[40px] flex-col items-center gap-[8px] flex-shrink-0
                    rounded-[8px] border border-[#0626A9] bg-white
                    text-[#0626A9] font-pretendard text-[16px] font-medium
                    leading-[162.5%] tracking-[0.091px]
                    hover:bg-[#fff] hover:text-[#0626A9] transition-colors
                    cursor-pointer
                  "
            >
              Confirm
            </Button>
          </div>
        </div>
        <div className="mt-[56px]" />
        <div className="text-[#212225] font-pretendard text-[16px] font-medium leading-[162.5%] tracking-[0.091px]">
          <span>Additional Information</span>
        </div>
        <div className="my-[16px] w-full h-[1px] bg-[#878A93]" />
        {/* Mobile phone number */}
        <div className="h-[56px] flex items-center">
          <div className="flex flex-105 text-[#70737C] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] mr-[12px]">
            <span>
              Mobile phone
              <br />
              number
            </span>
          </div>
          {isEdit && (
            <div className="flex flex-214 w-full gap-[10px]">
              <input
                placeholder="핸드폰 번호를 입력해주세요"
                value={phone}
                className={inputStyle}
                onChange={handlePhoneChange}
              />
            </div>
          )}
        </div>
        <div className="my-[16px] w-full h-[1px] bg-[#DBDCDF]" />

        {/* date of birth */}
        <div className="h-[56px] flex items-center">
          <div className="flex flex-105 text-[#70737C] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] mr-[12px]">
            <span>date of birth</span>
          </div>
          {isEdit && (
            <div className="relative flex-214 w-full flex items-center gap-[10px]">
              <MyProfileMobileCalendar
                className={inputStyle}
                birthDate={birthDate}
                setBirthDate={setBirthDate}
              />
              <Image
                src="/input_calendar.svg"
                alt="input_calendar"
                width={16}
                height={16}
                className="w-[16px] h-[16px] absolute top-1/2 right-[14px] -translate-y-1/2 pointer-events-none"
                draggable={false}
              />
            </div>
          )}
        </div>
        <div className="my-[16px] w-full h-[1px] bg-[#DBDCDF]" />

        {/* 영문이름 */}
        <div className="h-[56px] flex items-center">
          <div className="flex flex-105 text-[#70737C] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] mr-[12px]">
            <span>영문이름</span>
          </div>
          {isEdit && (
            <div className="flex flex-214 w-full">
              <input
                placeholder="영문이름을 입력해주세요"
                className={inputStyle}
              />
            </div>
          )}
        </div>
        <div className="my-[16px] w-full h-[1px] bg-[#DBDCDF]" />

        {/* 신분 */}
        <div className="h-[56px] flex items-center">
          <div className="flex flex-105 text-[#70737C] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] mr-[12px]">
            <span>신분</span>
          </div>
          {isEdit && (
            <div className="flex flex-214 w-full">
              <input placeholder="학생" className={inputStyle} />
            </div>
          )}
        </div>
        <div className="my-[16px] w-full h-[1px] bg-[#DBDCDF]" />

        {/* 소속 */}
        <div className="h-[56px] flex items-center">
          <div className="flex flex-105 text-[#70737C] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] mr-[12px]">
            <span>소속</span>
          </div>
          {isEdit && (
            <div className="flex flex-214 relative">
              <PositionDropDown
                className={inputStyle}
                position={position}
                setPosition={setPosition}
              />
              <Image
                src="/arrow_down.svg"
                alt="arrow_down"
                width={10}
                height={5}
                className="w-[10px] h-[5px] absolute top-1/2 right-[14px] -translate-y-1/2 pointer-events-none z-[10]"
                draggable={false}
              />
            </div>
          )}
        </div>

        <div className="mt-[23px]" />
        {!isEdit ? (
          <Button
            onClick={handleEdit}
            type="button"
            className="
                flex flex-col justify-center items-center
                w-full min-h-[48px] px-[28px] py-[12px]
                rounded-[10px] bg-[#0626A9] 
                text-white text-[16px] font-medium leading-[162.5%] tracking-[0.091px] font-pretendard
                hover:bg-[#0626A9] hover:text-white cursor-pointer
                "
          >
            <span>Edit</span>
          </Button>
        ) : (
          <Button
            type="button"
            className="
                flex flex-col justify-center items-center
                w-full min-h-[48px] px-[28px] py-[12px]
                rounded-[10px] bg-[#0626A9] 
                text-white text-[16px] font-medium leading-[162.5%] tracking-[0.091px] font-pretendard
                hover:bg-[#0626A9] hover:text-white cursor-pointer
                "
          >
            <span>Save</span>
          </Button>
        )}
        <div className="mt-[48px]" />
      </form>
    </div>
  );
};

export default MyProfileMobile;
