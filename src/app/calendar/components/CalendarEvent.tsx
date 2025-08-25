import { memo } from 'react';
import { CalendarResDto, ScheduleType } from '@/api/calendar';

interface CalendarEventProps {
  event: CalendarResDto;
  title: string;
  setSelectedEvent: (event: CalendarResDto) => void;
  setIsUpdateModalOpen: (isOpen: boolean) => void;
}

const getEventColor = (type: string) => {
  switch (type) {
    case ScheduleType.LEARNING_JOURNEY:
      return '#FF2967';
    case ScheduleType.LMS:
      return '#FF9401';
    case ScheduleType.MEETING_HUB:
      return '#FDCC03';
    case ScheduleType.INDIVIDUAL:
      return '#65D936';
    default:
      return '#A2845E';
  }
}

const CalendarEvent = memo(({ event, title, setSelectedEvent, setIsUpdateModalOpen }: CalendarEventProps) => {
  const eventColor = getEventColor(event.type);

  return (
    <div
      className="w-full min-h-[20px] h-full flex flex-row items-center gap-[4px] rounded-[4px]"
      style={{ backgroundColor: `${eventColor}20` }}
      onDoubleClick={() => {
        setSelectedEvent(event);
        setIsUpdateModalOpen(true);
      }}
    >
      <div
        className="min-w-[2px] w-[2px] self-stretch rounded-[2px] ml-[4px] my-[2px]"
        style={{ backgroundColor: eventColor }}
      />
      <div className="body-2-normal-medium text-ellipsis overflow-hidden whitespace-nowrap">
        {title}
      </div>
    </div>
  );
});

CalendarEvent.displayName = 'CalendarEvent';

export default CalendarEvent; 