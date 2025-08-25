"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { personalGroupAPI } from "@/api/personal_group/api";
import { formatDateTimeToDate } from "@/common/utils";

type PersonalGroupItem = {
  id: number;
  title: string;
  createdat: string;
  viewcount: number;
  createdBy: string;
  memberCount: string;
};

const PersonalGroupMobile = () => {
  const { data: personalGroups } = useQuery({
    queryKey: ["personal-groups-mobile", 1, 3],
    queryFn: () => personalGroupAPI.getPersonalGroups(1, 3),
  });

  const router = useRouter();
  return (
    <div className="flex flex-col w-full">
      <div className="flex justify-between items-center">
        <div className="flex items-center cursor-pointer" onClick={() => router.push("/personal_group")}>
          <Image
            src="/personal_group_home.svg"
            alt="personal_group_home"
            width={22}
            height={22}
            className="w-[22px] h-[22px]"
            draggable={false}
          />
          <div className="ml-[8px] heading1-bold">
            <span>Personal Group</span>
          </div>
        </div>
        <div className="flex items-center gap-[6px] text-[#0626A9] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] underline cursor-pointer">
          <Image src="/arrow_right_blue.svg" alt="arrow_right" width={24} height={24} draggable={false} onClick={() => router.push("/personal_group")} className="cursor-pointer" />
        </div>
      </div>
      <div className="mt-[20px]" />
      <div className="flex flex-col gap-[8px]">
        {personalGroups?.items && personalGroups.items.length > 0 ? (
          (personalGroups.items as unknown as PersonalGroupItem[]).map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-start h-[126px] p-[16px] self-stretch rounded-[8px] border border-[#EEEEF0] bg-[#FFF] shadow-[4px_6px_18px_0px_rgba(0,0,0,0.06)]"
            >
              <div className="text-[#292A2D] font-pretendard text-[18px] font-semibold leading-[144.5%] tracking-[-0.004px] not-italic">
                <span>{item.title}</span>
              </div>
              <div className="flex mt-[8px] items-center gap-[10px]">
                <div className="flex flex-col items-start gap-[10px] px-[6px] py-[1px] border border-[#0626A9] text-[#0626A9] font-pretendard text-[13px] font-medium leading-[138.5%] tracking-[0.252px] not-italic">
                  <span>{idx + 1}</span>
                </div>
                <div className="ml-[] text-[#70737C] font-pretendard text-[13px] font-medium leading-[138.5%] tracking-[0.252px] not-italic">
                  <span>{formatDateTimeToDate(item.createdat)}</span>
                </div>
              </div>
              <div className="flex mt-[16px] items-center justify-between w-full">
                <div className="flex items-center">
                  <div className="flex items-center">
                    <Image
                      src="/crown.svg"
                      alt="crown"
                      width={20}
                      height={20}
                      className="w-[20px] h-[20px]"
                      draggable={false}
                    />
                    <div className="ml-[4px]" />
                    <div className="text-[#70737C] label2-medium">
                      <span>{item.createdBy}</span>
                    </div>

                    <div className="ml-3" />
                    <Image
                      src="/person.svg"
                      alt="person"
                      width={18}
                      height={18}
                      className="w-[18px] h-[18px]"
                      draggable={false}
                    />
                    <div className="ml-[5px]" />
                    <div className="text-[#70737C] label2-medium">
                      <span>{item.memberCount}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="flex items-center">
                    <Image src="/eye.svg" alt="eye" width={20} height={20} className="w-[20px] h-[20px]" draggable={false} />
                    <div className="ml-[5px]" />
                    <div className="text-[#70737C] caption1-medium">
                      <span>{item.viewcount}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex justify-center items-center py-[20px]">
            <span className="text-[#0F0F10] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px]">
              퍼스널 그룹이 없습니다.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalGroupMobile;
