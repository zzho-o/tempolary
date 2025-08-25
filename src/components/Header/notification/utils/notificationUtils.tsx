import { ReactElement } from "react";
import { NotificationItemDto, NotificationSubjectType } from "@/api/notification/dto/notification.dto";
import { formatDateTimeToDateAndTime } from "@/common/utils";

export const getNotificationIcon = (subjectType: NotificationSubjectType, actionType: string) => {
  if (actionType === "APPROVE") {
    return "/notification_approve.svg";
  } else if (actionType === "DECLINE") {
    return "/notification_decline.svg";
  } else if (actionType === "DELETE") {
    return "/notification_delete.svg";
  }
  // default notification icon
  return "/notification_invitation.svg";
};

export const getNotificationDescription = (notification: NotificationItemDto, isExpanded: boolean = false) => {
  const content = notification.content;
  
  if (isExpanded) {
    // 펼쳐진 상태: 각 필드를 별도 div로 표시
    const descriptions: ReactElement[] = [];

    if (content.title) {
      descriptions.push(
        <div key="title" className="break-words">
          <span className="caption1-medium text-semantic-label-alternative">Meeting Title </span>
          <span className="label1-reading-bold">
            {content.title}
          </span>
        </div>
      );
    }
    
    if (content.host) {
      descriptions.push(
        <div key="host" className="flex items-center gap-1">
          <span className="caption1-medium text-semantic-label-alternative">Host </span>  
          <span className="label1-reading-bold truncate">{content.host}</span>
        </div>
      );
    }
    if (content.startDate) {
      descriptions.push(
        <div key="startDate" className="flex items-center gap-1">
          <span className="caption1-medium text-semantic-label-alternative">Start Time </span>
          <span className="label1-reading-bold truncate">{formatDateTimeToDateAndTime(content.startDate)}</span>
        </div>
      );
    }
    if (content.endDate) {
      descriptions.push(
        <div key="endDate" className="flex items-center gap-1">
          <span className="caption1-medium text-semantic-label-alternative">End Time </span>
          <span className="label1-reading-bold truncate">{formatDateTimeToDateAndTime(content.endDate)}</span>
        </div>
      );
    }
    if (content.meetingType) {
      descriptions.push(
        <div key="meetingType" className="flex items-center gap-1">
          <span className="caption1-medium text-semantic-label-alternative">Type </span>
          <span className="label1-reading-bold truncate">{content.meetingType}</span>
        </div>
      );
    }
    if (content.place) {
      descriptions.push(
        <div key="place" className="flex items-center gap-1">
          <span className="caption1-medium text-semantic-label-alternative">Location </span>
          <span className="label1-reading-bold truncate">{content.place}</span>
        </div>
      );
    }
    if (content.content) {
      descriptions.push(
        <div key="content" className="flex items-center gap-1">
          <span className="caption1-medium text-semantic-label-alternative">Note </span>
          <span className="label1-reading-bold truncate">{content.content}</span>
        </div>
      );
    }
    if (content.from && content.joinTo) {
      descriptions.push(
        <>
        <div key="fromTo" className="flex items-center gap-1">
          <span className="caption1-medium text-semantic-label-alternative">From </span>
          <span className="label1-reading-bold">{content.from}</span>
        </div>
        <div key="to" className="flex items-center gap-1">
          <span className="caption1-medium text-semantic-label-alternative">Join to </span>
          <span className="label1-reading-bold">{content.joinTo}</span>
        </div>
        </>
      );
    }
    if (content.data) {
      descriptions.push(
        <div key="data" className="label1-reading-medium line-clamp-2">
          {content.data}
        </div>
      );
    }

    return descriptions;
  } else {
    // 접힌 상태: 모든 내용을 한 줄로 표시
    const parts: string[] = [];
    
    if (content.title) parts.push(`Meeting Title ${content.title}`);
    if (content.host) parts.push(`Host ${content.host}`);
    if (content.startDate) parts.push(`Start Time ${formatDateTimeToDateAndTime(content.startDate)}`);
    if (content.endDate) parts.push(`End Time ${formatDateTimeToDateAndTime(content.endDate)}`);

    return [
      <div key="summary" className="truncate">
        <span className="label1-reading-medium">
          {parts.join(' ')}
        </span>
      </div>
    ];
  }
}; 