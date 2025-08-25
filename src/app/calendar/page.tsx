/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Calendar, momentLocalizer, View } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import withDragAndDrop, { EventInteractionArgs } from "react-big-calendar/lib/addons/dragAndDrop";
import './custom-calendar.scss';
import { useCallback, useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { calendarApi, CalendarResDto, ScheduleType } from "@/api/calendar";
import CreateScheduleModal from "./modal/createScheduleModal";
import UpdateScheduleModal from "./modal/updateScheduleModal";
import CalendarToolbar from "./components/CalendarToolbar";
import CalendarEvent from "./components/CalendarEvent";

const localizer = momentLocalizer(moment);

const LxpCalendar = () => {
  const DragAndDropCalendar = useMemo(() => withDragAndDrop(Calendar), []);
  const queryClient = useQueryClient();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState<boolean>(false);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());

  const [event, setEvent] = useState<CalendarResDto[]>([]);
  const [dynamicEvent, setDynamicEvent] = useState<CalendarResDto[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<CalendarResDto | undefined>(undefined);
  const [view, setView] = useState<View>('month');
  
  // 체크박스 상태 관리
  const [checkboxStates, setCheckboxStates] = useState({
    all: true,
    [ScheduleType.LEARNING_JOURNEY]: true,
    [ScheduleType.LMS]: true,
    [ScheduleType.MEETING_HUB]: true,
    [ScheduleType.INDIVIDUAL]: true,
  });

  /** 
   * API
  */
  const { data: calendar } = useQuery<CalendarResDto[]>({
    queryKey: ["calendar"],
    queryFn: () => calendarApi.getCalendar(moment().year(), moment().month()),
  });

  const { mutate: updateSchedule } = useMutation({
    mutationFn: (event: CalendarResDto) => calendarApi.updateSchedule(event.id, {
      title: event.title,
      desc: event.desc,
      start: event.start,
      end: event.end,
      scheduleType: event.type,
      isAllDay: event.isAllDay,
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["calendar"] });
    }
  });

  /**
   * useEffect
   */
  useEffect(() => {
    if (selectedEvent) {
      setIsUpdateModalOpen(true);
    }
  }, [selectedEvent]);

  useEffect(() => {
    if (isUpdateModalOpen === false) {
      setSelectedEvent(undefined);
    }
  }, [isUpdateModalOpen]);

  useEffect(() => {
    if (calendar) {
      setEvent(calendar.map((item) => {
        const start = new Date(item.start);
        const end = new Date(item.end);
        
        return {
          ...item,
          key: `${item.id}-${item.type}`,
          start,
          end,
        };
      }));
    }
  }, [calendar]);

  useEffect(() => {
    if (event && event.length > 0) {
      setDynamicEvent(event.filter((item) => {
        if (checkboxStates.all) {
          return true;
        }
        return checkboxStates[item.type as keyof typeof checkboxStates];
      }));
    }
  }, [checkboxStates, event]);

  /**
   * local function
   */
  // "All" 체크박스 클릭 핸들러
  const handleAllCheckboxChange = useCallback((checked: boolean) => {
    // all이 이미 활성화된 상태에서 클릭하면 아무 일도 하지 않음
    if (checkboxStates.all) return;
    setCheckboxStates({
      all: checked,
      [ScheduleType.LEARNING_JOURNEY]: checked,
      [ScheduleType.LMS]: checked,
      [ScheduleType.MEETING_HUB]: checked,
      [ScheduleType.INDIVIDUAL]: checked,
    });
  }, [checkboxStates.all]);

  // 개별 체크박스 클릭 핸들러
  const handleIndividualCheckboxChange = useCallback((key: string, checked: boolean) => {
    const newStates = {
      ...checkboxStates,
      [key]: checked
    };

    // 개별 체크박스들의 상태를 확인하여 "All" 체크박스 상태 결정
    const individualStates = [
      newStates[ScheduleType.LEARNING_JOURNEY],
      newStates[ScheduleType.LMS],
      newStates[ScheduleType.MEETING_HUB],
      newStates[ScheduleType.INDIVIDUAL],
    ];

    // 모든 개별 체크박스가 선택되어 있으면 "All"도 선택, 하나라도 빠지면 "All"은 해제
    newStates.all = individualStates.every(state => state);

    setCheckboxStates(newStates);
  }, [checkboxStates]);

  const handleEventDrop = useCallback((event: EventInteractionArgs<CalendarResDto>) => {
    const start = new Date(event.start);
    const end =new Date(event.end);
    
    updateSchedule({
      ...event.event,
      isAllDay: event.isAllDay,
      start,
      end,
    } as CalendarResDto);
  }, [updateSchedule]);

  const calendarComponents = useMemo(() => ({
    timeGutterHeader: () => (
      <div className="body-2-normal-medium w-[68px] h-[32px] ">all-day</div>
    ),
    header: ({ label }: { label: string }) => (
      <div className="w-[68px] h-[32px] ">
        {label}
      </div>
    ),
    toolbar: (toolbarProps: any) => (
      <CalendarToolbar
        {...toolbarProps}
        view={view}
        setView={setView}
        setIsCreateModalOpen={setIsCreateModalOpen}
        checkboxStates={checkboxStates}
        handleAllCheckboxChange={handleAllCheckboxChange}
        handleIndividualCheckboxChange={handleIndividualCheckboxChange}
      />
    ),
    event: (eventProps: any) => (
      <CalendarEvent
        event={eventProps.event}
        title={eventProps.title}
        setSelectedEvent={setSelectedEvent}
        setIsUpdateModalOpen={setIsUpdateModalOpen}
      />
    )
  }), [view, checkboxStates, handleAllCheckboxChange, handleIndividualCheckboxChange]);

  return (
    <div className="w-full h-full p-10">
      <DragAndDropCalendar
        localizer={localizer}
        view={view}
        date={currentDate}
        onNavigate={(newDate: Date) => setCurrentDate(newDate)}
        enableAutoScroll
        events={dynamicEvent}
        resizable
        selectable
        style={{ height: "calc(100vh - 140px)" }}
        draggableAccessor={() => true}
        onEventDrop={handleEventDrop as (args: EventInteractionArgs<object>) => void}
        onEventResize={handleEventDrop as (args: EventInteractionArgs<object>) => void}
        popup
        dayLayoutAlgorithm="no-overlap"
        timeslots={4}
        step={15}
        components={calendarComponents}
        resourceIdAccessor={() => "key"}
        allDayAccessor={(event: any) => event.isAllDay}
      />
      <CreateScheduleModal setIsOpen={setIsCreateModalOpen} open={isCreateModalOpen} />
      <UpdateScheduleModal setIsOpen={setIsUpdateModalOpen} open={isUpdateModalOpen} event={selectedEvent!} />
    </div>
  );
};

export default LxpCalendar;
