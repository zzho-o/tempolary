import { Button } from "@/components/ui/button";
import Tags from "./Tags";
import Margin from "@/components/Margin";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useModalStore } from "@/stores/useStore";
import NewMeetingHubModal from "../NewMeetingHubModal";
import { useRef } from "react";
import { MeetingHubDateFilterType } from "@/api/meeting_hub/dto/meeting_hub.dto";

type NoticeHeaderProps = {
  onSearch: (search: string) => void;
  onTypeChange: (type: MeetingHubDateFilterType) => void;
};

const MeetingHubHeader = ({
  onSearch,
  onTypeChange,
}: NoticeHeaderProps) => {
  const handleNewMeeting = () => {
    openModal("createMeeting");
  };
  const { openModal } = useModalStore();
  const searchInputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="flex lg:items-center lg:justify-between lg:flex-row flex-col gap-4">
      {/* 미팅허브 생성모달 */}
      <NewMeetingHubModal />
      <Tags onChange={onTypeChange} />
      <div className="flex">
        <Button
          variant="solid"
          size="medium"
          className="bg-hy-blue-gray hover:bg-hy-blue-gray/90 text-hy-blue hidden lg:block mr-4"
          onClick={handleNewMeeting}
        >
          Create
        </Button>

        <Input
          ref={searchInputRef}
          placeholder="Please enter your search term"
          className="w-full lg:w-[260px] h-[40px] mr-2"
        />
        <Margin W={8} />
        <Button variant="icon" size="icon" className="w-[40px] h-[40px]"
          onClick={() => {
            onSearch(searchInputRef.current?.value || "");
          }}
        >
          <Image
            src="/search_icon.svg"
            alt="search"
            width={13.5}
            height={13.5}
            className="w-[13.5px] h-[13.5px]"
          />
        </Button>
      </div>
    </div >
  );
};
export default MeetingHubHeader;
