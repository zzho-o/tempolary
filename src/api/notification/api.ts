// notification 목록 조회

import { API } from "../api";
import { NotificationResDto, RequestActionNotificationReqDto } from "./dto/notification.dto";
import { tokenManager } from "@/lib/tokenManager";
import { EventSourcePolyfill, Event as EventSourceEvent } from 'event-source-polyfill';

export const NOTIFICATION_URL = "/notifications";

export interface NotificationParams {
  cursorId?: number;
  cursorSize?: number;
  orderType?: "ASC" | "DESC";
  filter?: "ALL" | "UNREAD";
}

export const notificationAPI = {
  // 알림 목록 조회
  getNotification: async (params?: NotificationParams): Promise<NotificationResDto> => {
    const res = await API.get<NotificationResDto>(NOTIFICATION_URL, {
      params,
    });
    return res.data;
  },

  // 알림 삭제
  deleteNotification: async (id: number): Promise<void> => {
    const res = await API.delete(`${NOTIFICATION_URL}/${id}`);
    return res.data;
  },

  // 초대/참가 요청 수락, 거절
  requestAction: async (id: number, data: RequestActionNotificationReqDto): Promise<void> => {
    const res = await API.post(`${NOTIFICATION_URL}/request-action/${id}`, data);
    return res.data;
  },

  // SSE 알림 구독
  subscribeToNotifications: (onMessage: (data: unknown) => void, onError?: (error: EventSourceEvent | Error) => void) => {
    const accessToken = tokenManager.getAccessToken();
    
    if (!accessToken) {
      console.error('Access token not available for SSE connection');
      onError?.(new Error('Access token not available'));
      return null;
    }

    const eventSource = new EventSourcePolyfill(`${process.env.NEXT_PUBLIC_BASE_URL}/v1/sse/notification`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
    
    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (error) {
        console.error('SSE message parsing error:', error);
      }
    };

    eventSource.onerror = (error) => {
      onError?.(error);
    };

    return eventSource;
  },


};