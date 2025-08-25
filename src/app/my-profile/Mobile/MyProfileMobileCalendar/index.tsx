import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils"; // shadcn class 병합 유틸
import type { Dispatch, SetStateAction } from "react";

const MyProfileMobileCalendar = ({
  className,
  birthDate,
  setBirthDate,
}: {
  className?: string;
  birthDate?: string;
  setBirthDate: Dispatch<SetStateAction<string>>;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-[280px] justify-start text-left font-normal",
            className
          )}
        >
          {birthDate ? birthDate : "날짜 선택"}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={birthDate ? new Date(birthDate) : undefined}
          onSelect={(selected) => {
            if (selected) {
              const formatted = format(selected, "yyyy-MM-dd");
              setBirthDate(formatted);
              setOpen(false); // 선택하면 자동 닫기
            }
          }}
        />
      </PopoverContent>
    </Popover>
  );
};

export default MyProfileMobileCalendar;
