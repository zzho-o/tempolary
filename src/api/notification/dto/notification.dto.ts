export enum NotificationSubjectType {
  SYSTEM = 'SYSTEM',
  MEETING_HUB = 'MEETING_HUB',
  PERSONAL_GROUP = 'PERSONAL_GROUP',
  TODO_LIST = 'TODO_LIST',
  CALENDAR = 'CALENDAR',
}

export enum NotificationActionType {
  CREATE = 'CREATE',
  INVITE = 'INVITE',
  JOIN_REQUEST = 'JOIN_REQUEST',
  APPROVE = 'APPROVE',
  DECLINE = 'DECLINE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  REMIND = 'REMIND',
}

export enum MeetingHubType {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
}

export interface NotificationContentDto {
  id?: number;
  title?: string;
  host?: string;
  place?: string;
  content?: string;
  endDate?: string;
  startDate?: string;
  meetingType?: MeetingHubType;
  data?: string;
  from?: string;
  joinTo?: string;
}

export interface NotificationItemDto {
  id: number;
  title: string;
  content: NotificationContentDto;
  actionType: NotificationActionType | null;
  subjectType: NotificationSubjectType;
  isRead: boolean;
  isApproved: boolean | null;
  createdAt: string;
}

export interface NotificationMetaDto {
  cursorSize: number;
  total: number;
  itemCount: number;
  hasNextPage: boolean;
}

export interface NotificationResDto {
  success: boolean;
  rawData: NotificationItemDto[];
  metaData: NotificationMetaDto;
}

// 초대/참가 요청 수락/거절 요청 DTO
export interface RequestActionNotificationReqDto {
  subjectType: 'MEETING_HUB' | 'PERSONAL_GROUP';
  isApproved: boolean;
}