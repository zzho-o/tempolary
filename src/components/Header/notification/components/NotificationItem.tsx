import { DeleteIcon } from "@/common/icons";
import Image from "next/image";
import { NotificationItemDto, NotificationSubjectType } from "@/api/notification/dto/notification.dto";
import { formatDateTimeToDateAndTime } from "@/common/utils";
import { getNotificationIcon, getNotificationDescription } from "../utils/notificationUtils";

interface NotificationItemProps {
  notification: NotificationItemDto;
  index: number;
  isLast: boolean;
  expandedNotifications: Set<number>;
  lastItemRefCallback: (node: HTMLDivElement | null) => void;
  toggleNotificationExpansion: (notificationId: number) => void;
  handleDecline: (notificationId: number, subjectType: NotificationSubjectType) => void;
  handleApprove: (notificationId: number, subjectType: NotificationSubjectType) => void;
  handleClose: (notificationId: number) => void;
  isNotificationLoading: (notificationId: number) => boolean;
  isDeleting: (notificationId: number) => boolean;
}

export const NotificationItem = ({
  notification,
  index,
  isLast,
  expandedNotifications,
  lastItemRefCallback,
  toggleNotificationExpansion,
  handleDecline,
  handleApprove,
  handleClose,
  isNotificationLoading,
  isDeleting,
}: NotificationItemProps) => {

  const getStatusText = (status: string) => {
    switch (status) {
      case "approved":
        return "Approved";
      case "declined":
        return "Declined";
      default:
        return "";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "#32CD32";
      case "declined":
        return "#E00";
      default:
        return "";
    }
  };

  return (
    <div 
      key={`${notification.id}-${index}`} 
      ref={isLast ? lastItemRefCallback : null}
      className={`mx-4 relative py-5 ${index < 999 ? 'border-b border-line-non-opaque-primary' : ''}`}
      data-index={index}
      data-is-last={isLast}
    >
      <div className="flex items-start gap-[14px]">
        <div className="relative">
          <div className="w-[30px] h-[30px] rounded-lg bg-gray-200 flex items-center justify-center">
            <Image 
              src={getNotificationIcon(notification.subjectType, notification.actionType || '')} 
              alt="notification" 
              width={30} 
              height={30} 
            />
          </div>
          {!notification.isRead && (
            <div className="absolute top-[-3px] right-[-3px]">
              <Image src="/nofitication_unread_ellipse.svg" alt="unread" width={10} height={10} />
            </div>
          )}
        </div>
        <div className="flex-1 flex flex-col min-w-0 gap-[2px]">
          <span className="body1-reading-medium truncate">{notification.title}</span>
          <div className="flex items-start gap-2">
            <div className={`flex flex-col gap-1 mb-2 w-[245px]  ${(() => {
              const content = notification.content;
              if (expandedNotifications.has(notification.id) || content.data || (content.from && content.joinTo)) {
                return '';
              }
              return 'max-h-[22px] overflow-hidden';
            })()}`}>
              {getNotificationDescription(notification, expandedNotifications.has(notification.id) || !!notification.content.data || !!(notification.content.from && notification.content.joinTo))}
            </div>
            {(() => {
              const content = notification.content;
              // from과 joinTo만 있거나 data만 있거나 content가 빈 객체인 경우 arrow_down 버튼 숨김
              if ((content.from && content.joinTo) || content.data || Object.keys(content).length === 0) {
                return null;
              }
              return (
                <div className="flex-shrink-0 mt-[10px]">
                  <Image
                    src="/arrow_down.svg"
                    alt="arrow_down"
                    width={10}
                    height={5}
                    className={`w-[10px] h-[5px] cursor-pointer transition-transform ${expandedNotifications.has(notification.id) ? 'rotate-180' : ''}`}
                    draggable={false}
                    onClick={() => toggleNotificationExpansion(notification.id)}
                  />
                </div>
              );
            })()}
          </div>
          <span className="label2-medium text-semantic-label-alternative">
            {formatDateTimeToDateAndTime(notification.createdAt)}
          </span>
          {(notification.actionType === "INVITE" || notification.actionType === "JOIN_REQUEST" || notification.actionType === "UPDATE") && (
            <div className="flex gap-[6px] mt-3 label2-medium mr-3">
              {notification.isApproved === null || notification.isApproved === undefined ? (
                <>
                  <button 
                    className="flex-1 py-[7px] bg-hy-blue-gray text-hy-blue rounded-[8px] cursor-pointer disabled:opacity-50"
                    onClick={() => handleDecline(notification.id, notification.subjectType)}
                    disabled={isNotificationLoading(notification.id)}
                  >
                    {isNotificationLoading(notification.id) ? "처리중..." : "Decline"}
                  </button>
                  <button 
                    className="flex-1 py-[7px] bg-hy-blue text-white rounded-[8px] cursor-pointer disabled:opacity-50"
                    onClick={() => handleApprove(notification.id, notification.subjectType)}
                    disabled={isNotificationLoading(notification.id)}
                  >
                    {isNotificationLoading(notification.id) ? "처리중..." : "Approve"}
                  </button>
                </>
              ) : (
                <button 
                  className="w-full py-[7px] bg-[#F1F1F3] text-semantic-label-disabled rounded-[8px]"
                  disabled
                >
                  {notification.isApproved === true ? "Approved" : "Declined"}
                </button>
              )}
            </div>
          )}
          {(notification.actionType === "APPROVE" || notification.actionType === "DECLINE") && (
            <div className="flex items-center gap-2 mt-[14px]">
              <Image 
                src={notification.isApproved ? "/notification_check.svg" : "/notification_close.svg"} 
                alt="status" 
                width={12} 
                height={12} 
              />
              <span className={`label1-reading-medium text-[${getStatusColor(notification.isApproved ? 'approved' : 'declined')}]`}>
                {getStatusText(notification.isApproved ? 'approved' : 'declined')}
              </span>
            </div>
          )}
        </div>
      </div>
      <button 
        className="absolute top-4 right-0 cursor-pointer disabled:opacity-50"
        onClick={() => handleClose(notification.id)}
        disabled={isDeleting(notification.id)}
      >
        {isDeleting(notification.id) ? (
          <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
        ) : (
          <DeleteIcon width={16} height={16} fill="#70737C" />
        )}
      </button>
    </div>
  );
}; 