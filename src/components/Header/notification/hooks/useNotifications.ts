import { useState, useEffect, useRef, useCallback } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { notificationAPI } from "@/api/notification/api";
import { NotificationItemDto, NotificationSubjectType } from "@/api/notification/dto/notification.dto";
import { EventSourcePolyfill } from 'event-source-polyfill';
import { SSEResponse } from "../types";

export const useNotifications = (isOpen: boolean) => {
  const [activeTab, setActiveTab] = useState<"unread" | "all">("unread");
  const [expandedNotifications, setExpandedNotifications] = useState<Set<number>>(new Set());
  const [cursorId, setCursorId] = useState<number | null | undefined>(undefined);
  const [allNotifications, setAllNotifications] = useState<NotificationItemDto[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const eventSourceRef = useRef<EventSourcePolyfill | null>(null);

  // ALL 탭용 데이터 (읽음 처리됨)
  const { data: allNotificationData } = useQuery({
    queryKey: ["notifications", cursorId, "all"],
    queryFn: () => {
      return notificationAPI.getNotification({
        cursorId: cursorId || undefined,
        cursorSize: 10,
        orderType: "DESC",
        filter: "ALL"
      });
    },
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 0,
    enabled: isOpen && activeTab === "all",
  });

  // UNREAD 탭용 데이터 (읽음 처리되지 않음)
  const { data: unreadNotificationData } = useQuery({
    queryKey: ["notifications", cursorId, "unread"],
    queryFn: () => {
      return notificationAPI.getNotification({
        cursorId: cursorId || undefined,
        cursorSize: 10,
        orderType: "DESC",
        filter: "UNREAD"
      });
    },
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 0,
    enabled: isOpen && activeTab === "unread",
  });

  const notificationData = activeTab === "unread" ? unreadNotificationData : allNotificationData;

  // SSE 연결 설정
  useEffect(() => {
    // 기존 연결이 있다면 닫기
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    // 새로운 SSE 연결 생성
    eventSourceRef.current = notificationAPI.subscribeToNotifications(
      (data) => {
        //console.log('SSE notification received:', data);
        
        // data가 객체이고 event 필드가 있는지 확인
        if (data && typeof data === 'object' && 'data' in data) {
          const eventData = (data as SSEResponse).data;          
          // event가 init인 경우 무시
          if (eventData && eventData.event === 'init') {
            return;
          }
          
          // 실제 알림 데이터 처리
          if (eventData && typeof eventData === 'object' && eventData.message) {
            
            // eventData.message를 NotificationItemDto 형태로 변환
            const newNotification: NotificationItemDto = {
              id: eventData.message.id,
              title: eventData.message.title,
              subjectType: eventData.message.subjectType as NotificationSubjectType,
              actionType: eventData.message.actionType as NotificationItemDto['actionType'],
              content: eventData.message.content as NotificationItemDto['content'],
              isRead: eventData.message.isRead,
              isApproved: eventData.message.isApproved,
              createdAt: new Date().toISOString(), // SSE로 받은 시간이 없으므로 현재 시간 사용
            };
            
            // 새로운 알림을 시간순으로 정렬하여 추가
            setAllNotifications(prev => {
              console.log('Adding new SSE notification:', newNotification);
              const updatedNotifications = [...prev, newNotification];
              
              // createdAt 기준으로 내림차순 정렬 (최신이 위로)
              updatedNotifications.sort((a, b) => 
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
              );
              
              // data가 있는 경우 자동으로 펼쳐진 상태로 설정
              if (newNotification.content.data) {
                setExpandedNotifications(prevExpanded => {
                  const newExpanded = new Set(prevExpanded);
                  newExpanded.add(newNotification.id);
                  return newExpanded;
                });
              }
              
              return updatedNotifications;
            });
          }
        }
      },
      (error) => {
        console.error('SSE connection error:', error);
      }
    );

    // 컴포넌트 언마운트 시 연결 정리
    return () => {
      if (eventSourceRef.current) {
        console.log('Closing SSE connection');
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }
    };
  }, []);

  // activeTab 변경 시 cursorId 리셋 (알림 목록은 초기화하지 않음)
  useEffect(() => {
    if (isOpen) {
      setCursorId(null);
    }
  }, [isOpen, activeTab]);

  useEffect(() => {
    console.log('useEffect triggered:', { 
      notificationData: !!notificationData, 
      rawDataLength: notificationData?.rawData?.length,
      metaData: notificationData?.metaData,
      cursorId 
    });
    
    if (notificationData?.rawData) {
      if (cursorId === null) {
        setAllNotifications(prev => {
          const existingSSENotifications = prev.filter(n => !notificationData.rawData.some(apiNotification => apiNotification.id === n.id));
          const mergedNotifications = [...existingSSENotifications, ...notificationData.rawData];
          
          // 전체 목록을 시간순으로 정렬 (최신이 위로)
          return mergedNotifications.sort((a, b) => 
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
      } else {
        // 페이지네이션 시에는 API 데이터를 뒤에 추가
        setAllNotifications(prev => {
          const mergedNotifications = [...prev, ...notificationData.rawData];
          
          // 전체 목록을 시간순으로 정렬 (최신이 위로)
          return mergedNotifications.sort((a, b) => 
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
      }
    }
  }, [notificationData, cursorId]);

  const lastItemRefCallback = useCallback((node: HTMLDivElement | null) => {
    if (observerRef.current) observerRef.current.disconnect();
    
    observerRef.current = new IntersectionObserver(entries => {      
      // metaData가 완전히 로드되었는지 확인
      const isMetaDataLoaded = notificationData?.metaData && typeof notificationData.metaData.hasNextPage === 'boolean';
      
      if (entries[0].isIntersecting && notificationData?.metaData?.hasNextPage === true && isMetaDataLoaded) {
        const lastItem = allNotifications[allNotifications.length - 1];
        if (lastItem) {
          setCursorId(lastItem.id);
        } else {
          console.log('No last item found');
        }
      }
    }, {
      threshold: 0.1,
      rootMargin: '100px'
    });
    
    if (node) {
      observerRef.current.observe(node);
    }
  }, [notificationData?.metaData?.hasNextPage, allNotifications.length]);

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const toggleNotificationExpansion = (notificationId: number) => {
    setExpandedNotifications(prev => {
      const newSet = new Set(prev);
      if (newSet.has(notificationId)) {
        newSet.delete(notificationId);
      } else {
        newSet.add(notificationId);
      }
      return newSet;
    });
  };

  // 초대/참가 요청 수락/거절 mutation
  const requestActionMutation = useMutation({
    mutationFn: ({ id, subjectType, isApproved }: { id: number; subjectType: 'MEETING_HUB' | 'PERSONAL_GROUP'; isApproved: boolean }) =>
      notificationAPI.requestAction(id, { subjectType, isApproved }),
    onSuccess: (_, variables) => {
      setAllNotifications(prev => 
        prev.map(notification => 
          notification.id === variables.id 
            ? { ...notification, isApproved: variables.isApproved }
            : notification
        )
      );
    },
  });

  // 알림 삭제 mutation
  const deleteNotificationMutation = useMutation({
    mutationFn: (id: number) => notificationAPI.deleteNotification(id),
    onSuccess: (_, variables) => {
      setAllNotifications(prev => 
        prev.filter(notification => notification.id !== variables)
      );
    },
  });

  const handleDecline = (notificationId: number, subjectType: NotificationSubjectType) => {
    if (subjectType === 'MEETING_HUB' || subjectType === 'PERSONAL_GROUP') {
      requestActionMutation.mutate({ id: notificationId, subjectType, isApproved: false });
    }
  };

  const handleApprove = (notificationId: number, subjectType: NotificationSubjectType) => {
    if (subjectType === 'MEETING_HUB' || subjectType === 'PERSONAL_GROUP') {
      requestActionMutation.mutate({ id: notificationId, subjectType, isApproved: true });
    }
  };

  const handleClose = (notificationId: number) => {
    deleteNotificationMutation.mutate(notificationId);
  };

  const isNotificationLoading = (notificationId: number) => {
    return requestActionMutation.isPending && requestActionMutation.variables?.id === notificationId;
  };

  const isDeleting = (notificationId: number) => {
    return deleteNotificationMutation.isPending && deleteNotificationMutation.variables === notificationId;
  };

  return {
    activeTab,
    setActiveTab,
    expandedNotifications,
    allNotifications,
    lastItemRefCallback,
    toggleNotificationExpansion,
    handleDecline,
    handleApprove,
    handleClose,
    isNotificationLoading,
    isDeleting,
  };
}; 