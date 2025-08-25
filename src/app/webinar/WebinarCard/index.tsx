import { WebinarDto } from "@/api/webinar/dto";
import { FixIcon } from "@/common/icons";
import { formatDateToDateFormat, formatTimeToTimeFormat } from "@/common/utils";
import { useModalStore } from "@/stores/useStore";
import Image from "next/image";

type WebinarCardProps = {
  webinarData: WebinarDto;
};

const WebinarCard = ({ webinarData }: WebinarCardProps) => {
  const { openModal } = useModalStore();

  const handleClickCard = (data: WebinarDto) => {
    openModal("VODWebinar", data);
  };
  if (!webinarData) return null;

  return (
    <div
      key={webinarData.id}
      className="w-full flex flex-col rounded-[10px] overflow-hidden cursor-pointer min-w-[90%] lg:min-w-auto"
      onClick={() => handleClickCard(webinarData)}
    >
      {/* 카드 상단 */}
      <div
        className="aspect-[313/178] w-full rounded-t-[10px] bg-cover bg-center p-[16px] flex gap-[8px]"
        style={{ backgroundImage: webinarData.fileUrl ? `url(${webinarData.fileUrl})` : "url(/webinar_default.png)" }}
      >
        {/* 타입 뱃지 */}
        <div
          className={`w-fit h-fit px-[9px] py-[4px] text-white label2-medium rounded-[8px] backdrop-blur-[5px] bg-semantic-meterial-dimmer`}
        >
          {webinarData.webinarType === "LIVE" ? "Live" : webinarData.webinarType}
        </div>
        {/* 고정 아이콘 */}
        <div className="flex w-[30px] h-[30px] px-[1px] py-[2px] justify-center items-center left-[70.5px] top-[14px] rounded-full bg-[rgba(0,0,0,0.5)] backdrop-blur-[5px]">
          <FixIcon />
        </div>
      </div>

      {/* 카드 하단 */}
      <div className="flex flex-col gap-[10px] h-[144px] p-[16px] rounded-b-[8px] border border-[#EEEEF0] bg-white shadow-[4px_6px_18px_rgba(0,0,0,0.06)]">
        <div className="text-[#0F0F10] text-[20px] font-medium leading-[140%] tracking-[-0.24px]">
          {webinarData.title}
        </div>
        <div className="text-[13px] text-[#5A5C63] font-medium">
          {webinarData.participants}
        </div>
        <div className="text-[13px] text-[#878A93] font-normal">
          Host {webinarData.host}
        </div>
        <div className="flex items-center gap-[16px] text-[#989BA2] text-[12px] font-medium">
          <div className="flex items-center gap-[8px]">
            <Image
              src="/webinar_date.svg"
              alt="date"
              width={14}
              height={16}
            />
            <span>{formatDateToDateFormat(webinarData.startDate)}</span>
          </div>
          <div className="flex items-center gap-[8px]">
            <Image
              src="/webinar_time.svg"
              alt="time"
              width={14}
              height={14}
            />
            <span>
              {formatTimeToTimeFormat(webinarData.startDate)} -{" "}
              {formatTimeToTimeFormat(webinarData.endDate)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebinarCard;
