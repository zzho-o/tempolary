"use client";

import { CommonModal } from "@/components/modal";
import { useModalStore } from "@/stores/useStore";
import Image from "next/image";
import dayjs from "dayjs";
import { UserMeDto } from "@/api/users/dto";
import { Button } from "@/components/ui/button";
import { WebinarDto } from "@/api/webinar/dto";

const formatDateTime = (dateStr: string) => {
  return dayjs(dateStr).format("YYYY.MM.DD h:mm A");
};
type MyComponentProps = {
  user: UserMeDto | null;
};
const VODWebinar = (user: MyComponentProps | null) => {
  const { modalType, closeModal, modalData, openModal } = useModalStore();
  const data = modalData as WebinarDto;
  const isOpen = modalType === "VODWebinar";
  const handleEditClick = () => {
    openModal("VODWebinarEdit", data);
  };
  return (
    <CommonModal title={"VOD Webinar"} open={isOpen} onOpenChange={closeModal} className="max-h-[676px]">
      <div className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto max-h-[600px]">
          <div className="flex flex-col gap-[20px] mt-[16px]">
            <div className="w-full flex justify-center">
              {data?.fileUrl ? (
                <Image
                  src={data?.fileUrl}
                  alt="check_active"
                  width={313.5}
                  height={178}
                  className="w-[313.5px] h-[178px]"
                  draggable={false}
                />
              ) : null}
            </div>
            <div>
              <div className="text-[rgba(70,71,76,0.68)] text-[12px] font-medium leading-[133.4%] tracking-[0.302px]">
                <span>제목</span>
              </div>
              <div className="mt-[10px]" />
              <div className="text-[#171719] text-[14px] font-medium leading-[143%] tracking-[0.203px]">
                <span>{data?.title}</span>
              </div>
            </div>
            <div>
              <div className="flex items-center text-[rgba(70,71,76,0.68)] text-[12px] font-medium leading-[133.4%] tracking-[0.302px]">
                <span>시작시간</span>
                <div className="ml-[8px]" />
                <div className="text-[#171719] text-[14px] font-medium leading-[142.9%] tracking-[0.203px]">
                  <span>{data?.startDate && formatDateTime(data.startDate)}</span>
                </div>
              </div>
              <div className="mt-[12px]" />
              <div className="flex items-center text-[rgba(70,71,76,0.68)] text-[12px] font-medium leading-[133.4%] tracking-[0.302px]">
                <span>종료시간</span>
                <div className="ml-[8px]" />
                <div className="text-[#171719] text-[14px] font-medium leading-[142.9%] tracking-[0.203px]">
                  <span>{data?.endDate && formatDateTime(data.endDate)}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="text-[rgba(70,71,76,0.68)] text-[12px] font-medium leading-[133.4%] tracking-[0.302px]">
                <span>제목</span>
              </div>
              <div className="mt-[10px] text-[#171719] text-[14px] font-medium leading-[142.9%] tracking-[0.203px]">
                <span>{data?.host}</span>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="text-[rgba(70,71,76,0.68)] text-[12px] font-medium leading-[133.4%] tracking-[0.302px]">
                <span>대상</span>
              </div>
              <div className="mt-[10px] text-[#171719] text-[14px] font-medium leading-[142.9%] tracking-[0.203px]">
                <span>{data?.participants}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* 고정된 버튼 영역 */}
        <div className="flex-shrink-0 mt-[20px]">
          {user?.user?.userType === "student" ? (
            <div className="flex items-center gap-[8px]">
              <Button size="medium" variant="solid" className="w-full">
                참여
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-[8px]">
              <Button
                size="medium"
                variant="solid_grey"
                onClick={handleEditClick}
                className="flex-1"
              >
                수정
              </Button>
              <Button className="flex-1" size="medium" variant="solid">
                참여
              </Button>
            </div>
          )}
        </div>
      </div>
    </CommonModal>
  );
};

export default VODWebinar;
