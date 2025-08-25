import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { MeetingHubDateFilterType } from "@/api/meeting_hub/dto/meeting_hub.dto";

const tabs: { label: string, value: MeetingHubDateFilterType }[] = [
  {
    label: "ALL",
    value: "ALL",
  },
  {
    label: "Upcoming",
    value: "UPCOMING",
  },
  {
    label: "Past",
    value: "PAST",
  },
] as const;

const Tags = ({ onChange }: { onChange: (value: MeetingHubDateFilterType) => void }) => {
  const [selectedTabs, setSelectedTabs] = useState<MeetingHubDateFilterType>("ALL");
  const handleClickTag = (value: MeetingHubDateFilterType) => {
    if (value === "ALL") {
      setSelectedTabs("ALL");
    } else if( value === "PAST") {
      setSelectedTabs(prev => {
        return prev === value ? "ALL" : "PAST";
      });
    } else {
      setSelectedTabs(prev => {
        return prev === value ? "ALL" : "UPCOMING";
      });
    }
  };

  useEffect(() => {
    onChange(selectedTabs);
  }, [onChange, selectedTabs]);

  const isTabActive = (value: MeetingHubDateFilterType) => {
    if (value === selectedTabs || selectedTabs === "ALL") {
      return true;
    }
    return false;
  };

  return (
    <div className="flex gap-[10px]">
      {tabs.map((item) => {
        const isActive = isTabActive(item.value);
        return (
        <Button
          key={item.value}
          onClick={() => handleClickTag(item.value)}
          variant="outline_reverse"
          className={cn("h-[40px]", {
            "data-[state=active]": isActive,
            "bg-white border-hy-blue text-hy-blue": isActive,

            "border-semantic-label-disabled text-semantic-label-disabled": !isActive,
          })}
        >
          <span>{item.label}</span>
          <div className="w-[18px] h-[18px] p-[3.75px] cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" width={10.5} height={10.5}>
              <path
                d="M4.80193 11.25C4.49099 11.25 4.22669 11.1123 4.00904 10.8369L0.989035 7.01767C0.903526 6.91391 0.841338 6.81214 0.802471 6.71237C0.76749 6.6126 0.75 6.50884 0.75 6.40108C0.75 6.16163 0.827735 5.96408 0.983205 5.80844C1.13867 5.65279 1.33496 5.57497 1.57205 5.57497C1.84023 5.57497 2.06566 5.6927 2.24834 5.92816L4.77861 9.22064L9.71672 1.187C9.81777 1.02737 9.92272 0.915621 10.0315 0.851767C10.1404 0.783922 10.2764 0.75 10.4397 0.75C10.6767 0.75 10.8711 0.825827 11.0227 0.97748C11.1742 1.12913 11.25 1.32269 11.25 1.55815C11.25 1.65393 11.2345 1.74971 11.2034 1.8455C11.1723 1.94128 11.1237 2.04105 11.0576 2.14481L5.60066 10.813C5.41409 11.1043 5.14785 11.25 4.80193 11.25Z"
                fill={isActive ? "#0626a9" : "rgba(70, 71, 76, 0.2)"}
              />
            </svg>
          </div>
        </Button>
      )})}
    </div>
  );
};

export default Tags;
