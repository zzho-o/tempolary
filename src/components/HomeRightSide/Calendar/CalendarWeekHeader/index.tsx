"use client";
import { Button } from "@/components/ui/button";
import React from "react";

type CalendarWeekHeaderProps = {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  days: Date[];
};

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const CalendarWeekHeader = ({
  selectedDate,
  onSelectDate,
  days
}: CalendarWeekHeaderProps) => {
  const today = new Date();
  return (
    <div className="relative w-full">
      <div className="absolute w-full h-[48px] bg-semantic-fill-normal z-[1] rounded-t-[8px]" />
      <div className="flex justify-between w-full px-[30px] relative z-[2]">
        {weekDays.map((day, i) => {
          const isToday = days[i].toDateString() === today.toDateString();
          const isSelected = days[i].toDateString() === selectedDate.toDateString();
          return (
            <div
              key={i}
              className="flex flex-col items-center justify-start h-[96px] cursor-pointer py-2 gap-[10px] relative"
              onClick={() => {
                onSelectDate(days[i]);
              }}
            >
              {
                isToday && (
                  <div className="absolute z-[4] top-[-10px] rounded-[8px] bg-hy-blue-gray text-hy-blue caption1-medium px-[3px] py-[2px]">
                    Today
                  </div>
                )
              }
              <Button variant="ghost"
                className={`p-1 z-[3]
                  ${isToday ? 'text-hy-blue' : ''}
                  ${isSelected ? 'bg-hy-blue text-white body1-normal-bold hover:bg-hy-blue hover:text-white cursor-pointer' : ''}
                `}
              >
                {day}
              </Button>
              <span className={`pt-[10px] ${isSelected ? 'text-hy-blue label1-normal-bold' : 'label1-normal-medium text-semantic-label-alternative'}`}>{days[i].getDate().toString().padStart(2, '0')}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarWeekHeader;
