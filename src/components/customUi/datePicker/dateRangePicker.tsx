"use client";

import { InputCalendarIcon } from "@/common/icons";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState, useEffect } from "react";
import { DateRange } from "react-day-picker";

interface DateRangePickerProps {
  onSelect?: (date: DateRange | undefined) => void;
  placeholder?: string;
  defaultDate?: DateRange | undefined;
  className?: string;
}

export const DateRangePicker = ({
  onSelect,
  placeholder = "기간을 선택해주세요",
  defaultDate = undefined,
  className,
}: DateRangePickerProps) => {
  const [date, setDate] = useState<DateRange | undefined>(defaultDate);

  // defaultDate가 변경될 때 date state 업데이트
  useEffect(() => {
    setDate(defaultDate);
  }, [defaultDate]);

  const handleSelect = (date: DateRange | undefined) => {
    setDate(date);
    onSelect?.(date);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={`border-semantic-line-opaque-secondary lg:w-auto ${className}`}
        >
          <span
            className={`text-left text-primary ${date ? "text-semantic-label-primary" : "text-semantic-label-alternative text-sm"}`}
          >
            {date
              ? `${date?.from?.toLocaleDateString()} ~ ${date?.to?.toLocaleDateString()}`
              : placeholder}
          </span>
          <InputCalendarIcon
            fill="var(--color-semantic-label-alternative)"
            width={24}
            height={24}
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          numberOfMonths={2}
          defaultMonth={new Date()}
          onSelect={handleSelect}
          selected={date}
        />
      </PopoverContent>
    </Popover>
  );
};
