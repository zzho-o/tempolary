"use client";

import React, { useState, useMemo, memo, useEffect } from "react";
import CalendarWeekHeader from "./CalendarWeekHeader";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { calendarApi, CalendarResDto, ScheduleType } from "@/api/calendar";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [schedule, setSchedule] = useState<CalendarResDto[]>([]);
  const router = useRouter();
  const { data: calendarData } = useQuery({
    queryKey: ['calendar', selectedDate.getFullYear(), selectedDate.getMonth() + 1],
    queryFn: () => calendarApi.getCalendar(selectedDate.getFullYear(), selectedDate.getMonth() + 1),
    // select: (data) => data.map((item) => ({
    //   ...item,
    //   start: new Date(item.start),
    //   end: new Date(item.end),
    // })),
  });

  useEffect(() => {
    if (calendarData) {
      const newSchedule = calendarData.map((item) => ({
        ...item,
        start: new Date(item.start),
        end: new Date(item.end),
      })).filter((item) => {
        // 선택된 날짜의 0시 0분으로 설정
        const selectedDateStart = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
        // 시작일의 0시 0분으로 설정
        const startDate = new Date(item.start.getFullYear(), item.start.getMonth(), item.start.getDate());
        // 종료일의 0시 0분으로 설정
        const endDate = new Date(item.end.getFullYear(), item.end.getMonth(), item.end.getDate());

        // 선택된 날짜가 시작일과 종료일 사이에 있는지 확인
        return selectedDateStart >= startDate && selectedDateStart <= endDate;
      });
      setSchedule(newSchedule);
      console.log(newSchedule);
    }
  }, [calendarData, selectedDate]);

  // 이전 주로 이동
  const goToPreviousWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 7);
    setSelectedDate(newDate);
  };

  // 다음 주로 이동
  const goToNextWeek = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 7);
    setSelectedDate(newDate);
  };

  // 오늘로 이동
  // const goToToday = () => {
  //   setSelectedDate(new Date());
  // };

  // 현재 주의 날짜들을 계산
  const weekDays = useMemo(() => {
    const curr = new Date(selectedDate);
    const week: Date[] = [];

    // 현재 요일 구하기 (0: 일요일, 1: 월요일, ..., 6: 토요일)
    const currentDay = curr.getDay();

    // 월요일부터 시작하도록 조정
    const mondayDiff = currentDay === 0 ? -6 : 1 - currentDay;

    // 월요일 날짜 설정
    curr.setDate(curr.getDate() + mondayDiff);

    // 월요일부터 일요일까지의 날짜를 배열에 추가
    for (let i = 0; i < 7; i++) {
      week.push(new Date(new Date(curr).setDate(curr.getDate() + i)));
    }

    return week;
  }, [selectedDate]);

    // 특정 스케줄이 현재 시각에 포함되는지 확인하는 함수
    const isCurrentTimeInSchedule = (item: CalendarResDto) => {
      const now = new Date();
      if (!item.start || !item.end) return false;
      
      const startTime = new Date(item.start);
      const endTime = new Date(item.end);
      
      return now >= startTime && now <= endTime;
    };
  

  const IconButton = memo(({ onClick, icon }: { onClick: () => void, icon: string }) => {
    return (
      <button onClick={onClick} className={`w-[30px] h-[30px] inline-flex justify-center items-center border border-[#DBDCDF] cursor-pointer`}>
        <Image src={icon} alt="arrow_left" width={7} height={13} draggable={false} />
      </button>
    )
  });

  const CalendarCard = memo(({ item }: { item: CalendarResDto }) => {

    return (
      <div className={`w-full p-4 border-1 rounded-[8px] flex gap-[10px] items-start relative overflow-visible ${isCurrentTimeInSchedule(item) ? `border-hy-blue` : 'border-line-non-opaque-primary'}`}>
        {isCurrentTimeInSchedule(item) && (
          <div className="absolute top-[-10px] right-5 z-[1]">
            <Image src="/now_calendar.svg" alt="now" width={62} height={35} draggable={false} />
          </div>
        )}
        <Icon type={item.type} />
        <div className="flex flex-col items-start flex-1 min-w-0">
          <span className="caption1-medium text-hy-blue">{item.type.toLowerCase().replace('_', ' ')}</span>
          <span className="heading1-medium">{item.title}</span>
          {
            item.start && item.end && !item.isAllDay && (
              <div className="flex items-center gap-[4px] mt-2">
                <Image src="/webinar_time.svg" alt="time_icon" width={14} height={14} draggable={false} />
                <span className="label2-medium">
                  {new Date(item.start).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' })} - {new Date(item.end).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>)
          }
          {
            false && (
              <div className="flex items-center gap-[4px] mt-[6px]">
                <Image src="/location.svg" alt="time_icon" width={14} height={14} draggable={false} />
                <span className="label2-medium">
                  {new Date(item.start).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' })} - {new Date(item.end).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            )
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
      [ScheduleType.LEARNING_JOURNEY]: '/personal_group_active.svg',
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
      <div className="w-fit px-[28px] flex gap-[6px] flex-center">
        <span className="label1-normal-medium">Filter</span>
        <Image src="/arrow_down.svg" alt="arrow_down" width={10} height={5} draggable={true} />
      </div>
    )
  });
  CalendarFilter.displayName = 'CalendarFilter';

  return (
    <div className={`w-full flex flex-col h-[420px] lg:h-[638px] aspect-[462/615] rounded-[8px] w-full aspect-[462/520] border bg-white shadow-[4px_6px_18px_0px_rgba(0,0,0,0.06)] border-[#EEEEF0]`}>
      <div className="flex justify-between items-center mb-4 pt-[26px] px-[24px]">
        <div className="flex flex-col items-start lg:flex-row lg:items-center gap-[10px] heading2-medium whitespace-nowrap">
          <div className="flex items-center gap-[10px]">
            <span>WEEK <span className="text-hy-blue">{Math.floor(weekDays[2].getDate() / 7) + 1}</span></span>
            {/* JUN 이런식으로 월 표시 */}
            <span>{weekDays[0].toLocaleString('en-US', { month: 'short' }).toUpperCase()}</span>
            <span>{weekDays[0].getFullYear()}</span>
          </div>
          <div className="flex items-center gap-[10px]">
            <IconButton onClick={goToPreviousWeek} icon="/arrow_left.svg" />
            {/* <button onClick={goToToday}>오늘</button> */}
            <IconButton onClick={goToNextWeek} icon="/arrow_right.svg" />
          </div>
        </div>
        <div><Button variant="link" className="underline label1-reading-medium text-hy-blue" onClick={() => router.push('/calendar')} >GO TO</Button></div>
      </div>
      <CalendarWeekHeader
        selectedDate={selectedDate}
        days={weekDays}
        onSelectDate={setSelectedDate}
      />
      <CalendarFilter />
      <div className="flex flex-col gap-[10px] overflow-y-auto overflow-visible h-[calc(100%-100px)] pl-[24px] pr-[20px] pb-[24px] pt-[10px]">
        {schedule ? schedule.length > 0 ? schedule.map((item) => (
          <CalendarCard key={item.id} item={item} />
        )) : <div className="flex justify-center items-center h-full">
          <span className="label2-medium">No schedule</span>
        </div> : null}
      </div>
      {/* 나머지 캘린더 컴포넌트 내용 */}
    </div>
  );
};

export default Calendar;
