// SSE 응답 타입 정의
export interface SSEEventData {
  event?: string;
  message?: NotificationMessageData;
}

export interface NotificationMessageData {
  id: number;
  title: string;
  subjectType: string;
  actionType: string;
  content: {
    id?: number;
    host?: string;
    title?: string;
    content?: string;
    startDate?: string;
    endDate?: string;
    meetingType?: string;
    place?: string;
    from?: string;
    joinTo?: string;
    data?: string;
  };
  isRead: boolean;
  isApproved: boolean | null;
}

export interface SSEResponse {
  data: SSEEventData;
  type: string;
} 