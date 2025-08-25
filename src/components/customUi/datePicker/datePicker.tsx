"use client";

import { InputCalendarIcon } from "@/common/icons";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { formatDate } from "date-fns";

interface DatePickerProps {
  onSelect?: (date: Date | undefined) => void;
  placeholder?: string;
  defaultDate?: Date | undefined;
  className?: string;
  error?: string;
  placeholderClassName?: string;
  id?: string;
}

export const DatePicker = ({
  onSelect,
  placeholder = "기간을 선택해주세요",
  defaultDate = undefined,
  className,
  error,
  placeholderClassName,
  id,
}: DatePickerProps) => {
  const [date, setDate] = useState<Date | undefined>(defaultDate);
  const uniqueId = id || `date-picker-${Math.random().toString(36).substr(2, 9)}`;

  const handleSelect = (date: Date | undefined) => {
    // popover close
    document.getElementById(uniqueId)?.click();
    setDate(date);
    onSelect?.(date);
  };

  return (
    <Popover>
      <PopoverTrigger asChild id={uniqueId}>
        <Button
          variant="outline"
          className={cn(
            "border-semantic-line-opaque-secondary",
            className,
            error && "border-destructive"
          )}
        >
          <span
            className={`w-full text-left text-primary label1-normal-medium ${date ? "text-semantic-label-primary" : placeholderClassName || "text-semantic-label-alternative text-sm"}`}
          >
            {date
              ? `${formatDate(date, "yyyy.MM.dd") || formatDate(new Date(), "yyyy.MM.dd")}`
              : placeholder}
          </span>
          <InputCalendarIcon
            fill="var(--color-semantic-label-alternative)"
            width={24}
            height={24}
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 z-100" align="start">
        <Calendar
          mode="single"
          numberOfMonths={1}
          defaultMonth={new Date()}
          onSelect={handleSelect}
          selected={date}
        />
      </PopoverContent>
    </Popover>
  );
};
