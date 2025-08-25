import { meetingHubAPI } from "@/api/meeting_hub/api";
import { MeetingHubDetailDto, MeetingHubResmDto } from "@/api/meeting_hub/dto/meeting_hub.dto";
import { formatDateTimeToDateAndTime } from "@/common/utils";

import Margin from "@/components/Margin";
import { CommonModal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useAuthStore, useModalStore } from "@/stores/useStore";
import { useQuery } from "@tanstack/react-query";

const MeetingModal = () => {
  const { modalType, closeModal, modalData, openModal } = useModalStore();
  const { user } = useAuthStore();

  const data = modalData as MeetingHubResmDto;

  const { data: meetingHubDetailData } = useQuery({
    queryKey: ["meetingHubDetail", data?.id],
    queryFn: () => meetingHubAPI.getMeetingHubDetail(data?.id),
    enabled: !!data?.id,
  });

  const isOpen = modalType === "meeting" && !!meetingHubDetailData;

  const handleJoin = () => {
    closeModal();
  };
  const handleEdit = () => {
    openModal("editMeeting", { ...meetingHubDetailData, id: data?.id } as MeetingHubDetailDto);
  };

  const InfoLabel = ({ label, value }: { label: string, value: string | number | undefined }) => {
    return (
      <div className="caption1-medium text-semantic-label-alternative flex flex-col items-start w-full">
        <span>{label}</span>
        <Margin H={8} />
        <div className="label1-reading-medium text-semantic-label-ragular">
          <span>{value}</span>
        </div>
      </div>
    );
  };

  const DateInfoLabel = ({ label, value }: { label: string, value: string | undefined }) => {
    return (
      <div className="caption1-medium text-semantic-label-alternative flex items-center w-full">
        <span>{label}</span>
        <Margin W={8} />
        <div className="label1-reading-medium text-semantic-label-ragular">
          <span>{formatDateTimeToDateAndTime(value)}</span>
        </div>
      </div>
    );
  };

  return (
    <CommonModal
      title={meetingHubDetailData?.type === "ONLINE" ? "Online Meeting" : "Offline Meeting"}
      open={isOpen}
      onOpenChange={closeModal}
      action={(
        <div className="flex gap-[8px] w-full">
          {
            // 관리자 전용 수정버튼
            user?.role === "ADMIN" ? (
              <></>
            ) : (
              <Button
                className="flex-1"
                size="medium"
                variant="solid_grey"
                onClick={handleEdit}
              >
                수정
              </Button>
            )
          }
          <Button
            className="flex-1"
            size="medium"
            variant="solid"
            onClick={handleJoin}
          >
            참여
          </Button>
        </div>
      )}
    >
      <Margin H={16} />
      <div className="flex flex-col items-start text-center gap-[20px]">
        <InfoLabel label="제목" value={meetingHubDetailData?.title} />
        <div className="flex flex-col gap-[8px]">
          <DateInfoLabel label="시작시간" value={meetingHubDetailData?.startDate} />
          <DateInfoLabel label="종료시간" value={meetingHubDetailData?.endDate} />
        </div>
        {
          meetingHubDetailData?.type === "OFFLINE" && (
            <InfoLabel label="장소" value={meetingHubDetailData?.place} />
          )
        }
        <InfoLabel label="Host" value={meetingHubDetailData?.hostName} />
        <InfoLabel label="내용" value={meetingHubDetailData?.content} />
        {
          meetingHubDetailData?.type === "ONLINE" &&
          meetingHubDetailData?.zoomPassword && (
            <InfoLabel label="Password" value={meetingHubDetailData?.zoomPassword} />
          )
        }
      </div>
    </CommonModal>
  );
};

export default MeetingModal;
