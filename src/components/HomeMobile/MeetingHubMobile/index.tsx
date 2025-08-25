"use client";
import { meetingHubAPI } from "@/api/meeting_hub/api";
import { formatTimeToTimeFormat } from "@/common/utils";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";

const MeetingHubMobile = () => {
  const router = useRouter();
  const { data: meeting_hub } = useQuery({
    queryKey: ["meeting_hub"],
    queryFn: () => {
      return meetingHubAPI.getMeetingHubList(3, 1, "ALL", "ALL");
    },
  });
  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center cursor-pointer" onClick={() => router.push("/meeting_hub")}>
        <Image
          src="/meeting_hub_home.svg"
          alt="meeting_hub_home"
          width={22}
          height={22}
          className="w-[22px] h-[22px]"
          draggable={false}
        />
        <div className="ml-[8px] heading1-bold">
          <span>Meeting Hub</span>
        </div>
        </div>
        <div className="flex items-center gap-[6px] text-[#0626A9] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] underline cursor-pointer">
          <Image src="/arrow_right_blue.svg" alt="arrow_right" width={24} height={24} draggable={false} onClick={() => router.push("/meeting_hub")} className="cursor-pointer" />
        </div>
      </div>
      <div className="mt-[20px]" />
      {/* <Button className="flex cursor-pointer w-full h-[36px] px-[16px] py-[5px] flex-col justify-center items-center gap-[10px] flex-shrink-0 rounded-[8px] bg-[rgba(6,38,169,0.10)] text-[#0626A9] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] not-italic">
        <span>Create</span>
      </Button> */}
      <div className="mt-[12px]" />
      <div className="flex flex-col gap-[8px]">
        {meeting_hub?.items?.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-start gap-[10px] overflow-hidden h-[94px] p-[16px] flex-shrink-0 self-stretch rounded-[8px] border border-[#EEEEF0] bg-[#FFF] shadow-[4px_6px_18px_0px_rgba(0,0,0,0.06)]"
          >
            <div className="text-[#292A2D]  whitespace-nowrap font-pretendard text-[18px] font-semibold leading-[144.5%] tracking-[-0.004px] not-italic">
              <span>{item.title}</span>
              <div className="mt-[8px] flex items-center">
                {item.type === "OFFLINE" ? (
                  <div className="flex justify-center w-[73px] items-center gap-[6px] px-[6px] py-[3px] rounded-[8px] bg-[#DBDCDF] text-[#5A5C63] label2-medium">
                    <div className="w-[4px] h-[4px] rounded-full bg-[#5A5C63]"></div>
                    <span>Offline</span>
                  </div>
                ) : (
                  <div className="flex w-[73px] px-[7px] py-[4px] justify-center items-center gap-[6px] rounded-[8px] bg-[rgba(50,205,50,0.10)] text-[#32CD32] label2-medium">
                    <div className="w-[4px] h-[4px] rounded-full bg-[#32CD32]"></div>
                    <span>Online</span>
                  </div>
                )}
                <div className="ml-[12px]" />
                <div className="text-[#70737C] font-pretendard text-[12px] font-medium leading-[133.4%] tracking-[0.302px] not-italic">
                  <span>{item.startDate}</span>
                </div>
                <div className="ml-[8px]" />
                <div className="text-[#70737C] font-pretendard text-[12px] font-medium leading-[133.4%] tracking-[0.302px] not-italic">
                  <span>{formatTimeToTimeFormat(item.startTime)}</span>
                </div>
                <div className="ml-[10px]" />
                <Image
                  src="/person.svg"
                  alt="person"
                  width={18}
                  height={18}
                  className="w-[18px] h-[18px]"
                  draggable={false}
                />
                <div className="ml-[5px]" />
                <div className="text-[#70737C] font-pretendard text-[12px] font-medium leading-[133.4%] tracking-[0.302px] not-italic">
                  <span>{item.approvedParticipantCount}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MeetingHubMobile;
