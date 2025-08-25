export enum ScheduleType {
  LEARNING_JOURNEY = 'LEARNING_JOURNEY',
  LMS = "LMS",
  MEETING_HUB = 'MEETING_HUB',
  INDIVIDUAL = 'INDIVIDUAL',
}

export interface CalendarResDto {
  id: string;
  title: string;
  start: Date;
  end: Date;
  isAllDay: boolean;
  type: ScheduleType;
  desc: string;
}

export interface CreateScheduleReqDto {
  title: string;
  desc: string;
  start: Date;
  end: Date;
  isAllDay: boolean;
  scheduleType: ScheduleType;
}