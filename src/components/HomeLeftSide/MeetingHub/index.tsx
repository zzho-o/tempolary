"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { meetingHubAPI } from "@/api/meeting_hub/api";
import { MeetingHubResmDto } from "@/api/meeting_hub/dto/meeting_hub.dto";

const MeetingHub = () => {
  const [dynamicData, setDynamicData] = useState<MeetingHubResmDto[]>([]);
  const [page, setPage] = useState(1);

  const { data: meetingHubs } = useQuery({
    queryKey: ["meeting-hubs-dashboard", page, 4, "ALL", "ALL"],
    queryFn: () => meetingHubAPI.getMeetingHubList(4, page, "ALL", "ALL"),
    placeholderData: (prev) => prev,
  });

  useEffect(() => {
    setDynamicData([]);
  }, []);

  useEffect(() => {
    if (meetingHubs) {
      setDynamicData(prev => [...prev, ...meetingHubs.items]);
    }
  }, [meetingHubs]);
  
  const hasMoreCards = meetingHubs?.meta.totalPages && meetingHubs.meta.totalPages > page;
  
  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  const router = useRouter();
  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center heading1-bold cursor-pointer" onClick={() => router.push("/meeting_hub")}>
          <Image
            src="/meeting_hub_home.svg"
            alt="meeting_hub_home"
            width={22}
            height={22}
            className="w-[22px] h-[22px]"
            draggable={false}
          />
          <div className="ml-[8px]" />
          <span>Meeting Hub</span>
          <div className="ml-[20px]" />
          {/* <Button variant="solid_secondary" size="small">
            Create
          </Button> */}
        </div>
        <div className="flex items-center gap-[6px] text-hy-blue label1-reading-medium underline cursor-pointer" onClick={() => router.push("/meeting_hub")}>
          <span>GO TO</span>
        </div>
      </div>
      <div className="mt-[20px]" />

      <div className="flex flex-col gap-[4px]">
        <div className="flex w-full rounded-[8px] h-[40px] justify-center items-center bg-semantic-fill-alternative body1-reading-medium text-semantic-label-neutral">
          <div className="flex-180 px-[20px] ">
            <span>Title</span>
          </div>
          <div className="flex-80 px-[20px]">
            <span>Type</span>
          </div>
          <div className="flex-90 px-4">
            <span>Time</span>
          </div>  
          <div className="flex-120 px-1">
            <span>Date</span>
          </div>
          <div className="flex-110 px-[20px]">
            <span>Participants</span>
          </div>
        </div>
        {dynamicData.map((item, idx) => (
          <div
            key={idx}
            className="flex w-full rounded-[8px] h-[54px] justify-center items-center border boder-[1px] border-line-non-opaque-primary label1-normal-medium"
          >
            <div className="flex-180 px-[20px] truncate">
              <span>{item.title}</span>
            </div>
            <div className="flex-100 px-1 flex label2-medium">
              {item.type === "OFFLINE" ? (
                <div className="flex justify-center w-[70px] items-center gap-[6px] h-[26px] px-[7px] py-[4px] rounded-[8px] bg-semantic-fill-alternative">
                  <div className="w-[6px] h-[6px] rounded-full bg-black"></div>
                  <span>Offline</span>
                </div>
              ) : (
                <div className="flex justify-center items-center w-[70px] gap-[6px] px-[7px] py-[4px] rounded-[8px] bg-[#D6F5D6] text-[#32CD32]">
                  <div className="w-[6px] h-[6px] rounded-full bg-[#32CD32]"></div>
                  <span>Online</span>
                </div>
              )}
            </div>
            <div className="flex-90 px-4 truncate">
              <span>{item.startTime}</span>
            </div>
            <div className="flex-120 px-1 truncate">
              <span>{item.startDate}</span>
            </div>
            <div className="flex-110 px-[20px]">
              <span>{item.approvedParticipantCount}</span>
            </div>
          </div>
        ))}
      </div>

          {hasMoreCards && (
            <div className="flex justify-center mt-4 w-full">
              <div
                onClick={handleLoadMore}
                className="px-[16px] justify-center cursor-pointer label1-reading-medium flex items-center gap-[8px] w-full py-[7px]"
              >
                Load more
                <Image src="/arrow_down.svg" alt="arrow_down" width={12} height={6} draggable={false} />
              </div>
            </div>
          )}
    </div>
  );
};

export default MeetingHub;
