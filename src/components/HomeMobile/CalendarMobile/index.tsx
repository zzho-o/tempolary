"use client";

import React, { useState, useMemo, memo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { calendarApi, CalendarResDto, ScheduleType } from "@/api/calendar";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

const CalendarMobile = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [schedule, setSchedule] = useState<CalendarResDto[]>([]);
  const [visibleCount, setVisibleCount] = useState(4);
  const router = useRouter();
  const { data: calendarData } = useQuery({
    queryKey: ['calendar', selectedDate.getFullYear(), selectedDate.getMonth() + 1],
    queryFn: () => calendarApi.getCalendar(selectedDate.getFullYear(), selectedDate.getMonth() + 1),
  });

  useEffect(() => {
    if (calendarData) {
      const newSchedule = calendarData.map((item) => ({
        ...item,
        start: new Date(item.start),
        end: new Date(item.end),
      })).filter((item) => {
        const selectedDateStart = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
        const startDate = new Date(item.start.getFullYear(), item.start.getMonth(), item.start.getDate());
        const endDate = new Date(item.end.getFullYear(), item.end.getMonth(), item.end.getDate());
        return selectedDateStart >= startDate && selectedDateStart <= endDate;
      });
      setSchedule(newSchedule);
    }
  }, [calendarData, selectedDate]);

  const goToPreviousWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 7);
    setSelectedDate(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 7);
    setSelectedDate(newDate);
  };

  const weekDays = useMemo(() => {
    const curr = new Date(selectedDate);
    const week: Date[] = [];
    const currentDay = curr.getDay();
    const mondayDiff = currentDay === 0 ? -6 : 1 - currentDay;
    curr.setDate(curr.getDate() + mondayDiff);
    for (let i = 0; i < 7; i++) {
      week.push(new Date(new Date(curr).setDate(curr.getDate() + i)));
    }
    return week;
  }, [selectedDate]);

  const maxCards = 4;
  const displayedSchedule = schedule.slice(0, visibleCount);
  const hasMoreCards = schedule.length > visibleCount;
  
  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + maxCards, schedule.length));
  };

  const isCurrentTimeInSchedule = (item: CalendarResDto) => {
    const now = new Date();
    if (!item.start || !item.end) return false;
    
    const startTime = new Date(item.start);
    const endTime = new Date(item.end);
    
    return now >= startTime && now <= endTime;
  };

  const IconButton = memo(({ onClick, icon }: { onClick: () => void, icon: string }) => {
    return (
      <button onClick={onClick} className="flex cursor-pointer w-[32px] h-[32px] justify-center items-center border border-[#DBDCDF]">
        <Image src={icon} alt="arrow" width={10} height={20} draggable={false} />
      </button>
    )
  });

  const CalendarCard = memo(({ item }: { item: CalendarResDto }) => {

    return (
      <div className={`w-full p-4 border-1 rounded-[8px] flex gap-[10px] items-start relative overflow-visible ${isCurrentTimeInSchedule(item) ? `border-hy-blue` : 'border-line-non-opaque-primary'}`}>
        {
          isCurrentTimeInSchedule(item) && (
            <div className="absolute top-[-10px] right-5 z-[1]">
              <Image src="/now_calendar.svg" alt="now" width={62} height={35} draggable={false} />
            </div>
          )
        }
        <Icon type={item.type} />
        <div className="flex flex-col items-start flex-1 min-w-0">
          <span className="caption1-medium text-hy-blue">{item.type.toLowerCase().replace('_', ' ')}</span>
          <span className="heading1-medium line-clamp-2">{item.title}</span>
          {
            item.start && item.end && !item.isAllDay && (
              <div className="flex items-center gap-[4px] mt-2">
                <Image src="/webinar_time.svg" alt="time_icon" width={14} height={14} draggable={false} />
                <span className="label2-medium">
                  {new Date(item.start).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' })} - {new Date(item.end).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>)
          }
        </div>
      </div>
    )
  });

  const Icon = memo(({ type }: { type: string }) => {
    const iconMap = {
      [ScheduleType.INDIVIDUAL]: '/personal_group_active.svg',
      [ScheduleType.LMS]: '/personal_group_active.svg',
      [ScheduleType.MEETING_HUB]: '/personal_group_active.svg',
      [ScheduleType.LEARNING_JOURNEY]: '/personal_group_active.svg'
    }
    return (
      <Image src={iconMap[type as keyof typeof iconMap]} alt={type} width={32} height={24} draggable={false} />
    )
  });

  IconButton.displayName = 'IconButton';
  CalendarCard.displayName = 'CalendarCard';
  Icon.displayName = 'Icon';

  const CalendarFilter = memo(() => {
    return (
      <div className="w-fit px-[24px] flex gap-[6px] items-center">
        <span className="label1-normal-medium">Filter</span>
        <Image src="/arrow_down.svg" alt="arrow_down" width={10} height={5} draggable={true} className="cursor-pointer" />
      </div>
    )
  });
  CalendarFilter.displayName = 'CalendarFilter';

  const MobileWeekHeader = memo(() => {
    const today = new Date();
    const mobileWeekDays = ["M", "T", "W", "T", "F", "S", "S"];
    
    return (
      <div className="relative mx-[-20px]">
      <div className="absolute w-full h-[48px] bg-semantic-fill-normal z-[1] rounded-t-[8px]" />
      <div className="flex justify-between w-full px-[30px] relative z-[2]">
        {mobileWeekDays.map((day, i) => {
          const isToday = weekDays[i].toDateString() === today.toDateString();
          const isSelected = weekDays[i].toDateString() === selectedDate.toDateString();
          return (
            <div
              key={i}
              className="flex flex-col items-center justify-start h-[96px] cursor-pointer py-2 gap-[12px] relative"
              onClick={() => {
                setSelectedDate(weekDays[i]);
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
                className={`p-1 z-[3] h-[30px] w-[35px]
                  ${isToday ? 'text-hy-blue' : ''}
                  ${isSelected ? 'bg-hy-blue text-white body1-normal-bold hover:bg-hy-blue hover:text-white cursor-pointer' : ''}
                `}
              >
                {day}
              </Button>
              <span className={`pt-[10px] ${isSelected ? 'text-hy-blue label1-normal-bold' : 'label1-normal-medium text-semantic-label-alternative'}`}>{weekDays[i].getDate().toString().padStart(2, '0')}</span>
            </div>
          );
        })}
      </div>
    </div>
    )
  });
  MobileWeekHeader.displayName = 'MobileWeekHeader';

  return (
    <div className="w-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-[10px] heading2-medium whitespace-nowrap cursor-pointer" onClick={() => router.push("/calendar")}>
          <span>WEEK <span className="text-hy-blue">{Math.floor(weekDays[2].getDate() / 7) + 1}</span></span>
          <span>{weekDays[0].toLocaleString('en-US', { month: 'short' }).toUpperCase()}</span>
          <span>{weekDays[0].getFullYear()}</span>
          <IconButton onClick={goToPreviousWeek} icon="/arrow_left.svg" />
          <IconButton onClick={goToNextWeek} icon="/arrow_right.svg" />
        </div>
        <div>
          <Image src="/arrow_right_blue.svg" alt="arrow_right" width={24} height={24} draggable={false} onClick={() => router.push("/calendar")} className="cursor-pointer" />
        </div>
      </div>
      <MobileWeekHeader />
      <CalendarFilter />
      <div className="flex flex-col gap-[10px] overflow-y-auto overflow-visible pt-[10px]">
        {displayedSchedule ? displayedSchedule.length > 0 ? displayedSchedule.map((item) => (
          <CalendarCard key={item.id} item={item} />
        )) : <div className="flex justify-center items-center h-full">
          <span className="label2-medium">No schedule</span>
        </div> : null}
      </div>
      {hasMoreCards && (
        <div className="flex justify-center mt-4 w-full">
          <div
            onClick={handleLoadMore}
            className="flex w-full cursor-pointer gap-[8px] px-0 py-[7px] justify-center items-center gap-[10px] rounded-[8px] border border-[#E2E2E2] label1-reading-medium"
          >
            <span>Load more</span>
            <Image
              src="/arrow_down.svg"
              alt="arrow_down"
              width={12}
              height={6}
              className="w-[12px] h-[6px]"
              draggable={false}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarMobile;
