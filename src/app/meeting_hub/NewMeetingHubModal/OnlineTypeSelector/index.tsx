import { MeetingHubType } from "@/api/meeting_hub/dto/meeting_hub.dto";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type OnlineType = MeetingHubType

type Props = {
  setIsOnline: (value: OnlineType) => void;
  disable?: boolean;
};

const OnlineTypeSelector = ({
  setIsOnline,
  disable = false,
}: Props) => {
  return (
    <div className="flex items-center w-full">
      <Select
        onValueChange={(val) => {
          if (!disable) setIsOnline(val as OnlineType);
        }}
        disabled={disable}
        defaultValue={"ONLINE"}
      >
        <SelectTrigger
          className={`
            w-full
            ${disable ? "opacity-50 cursor-not-allowed" : ""}
          `}
          disabled={disable}
        >
          <div className="flex items-center w-full">
            <SelectValue
              placeholder="타입 선택"
              className="flex mt-[8px] px-[14px] py-[8px] justify-between items-center self-stretch rounded-[8px] border border-[#DBDCDF] bg-white w-full"
            />
          </div>
        </SelectTrigger>
        <SelectContent className="z-[90]">
          <SelectItem value="OFFLINE" className="font-pretendard">
            Offline
          </SelectItem>
          <SelectItem value="ONLINE" className="font-pretendard">
            Online
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default OnlineTypeSelector;
