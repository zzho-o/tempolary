"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import Image from "next/image";
import { useState } from "react";
import { NotificationItemDto } from "@/api/notification/dto/notification.dto";
import { useNotifications } from "./hooks/useNotifications";
import { NotificationItem } from "./components/NotificationItem";

export const NotificationsMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const {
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
  } = useNotifications(isOpen);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      setActiveTab("unread");
    }
  };

  const filteredNotifications = activeTab === "unread" 
    ? allNotifications.filter(n => !n.isRead)
    : allNotifications;

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger className="cursor-pointer p-1 rounded-[10px] relative">
        {allNotifications.some(n => !n.isRead) ? (
          <Image src="/bell_unread.svg" alt="notifications" width={24} height={24} />
        ) : (
          <Image src="/bell.svg" alt="notifications" width={24} height={24} />
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="mr-[-5px] lg:mr-[-10px] w-[360px] h-[570px] p-0 relative" >
        <div className="absolute top-4 right-5 cursor-pointer" onClick={() => setIsOpen(false)}>
          <Image src="/close_icon.svg" alt="close" width={16} height={16} />
        </div>
        <div className="pt-6">
          <h3 className="px-5 heading2-medium">Notifications</h3>
          <div className="mx-3 flex mt-3 label1-normal-medium border-b border-line-non-opaque-primary">
            <button
              className={`px-6 py-2 border-b-[1px] relative cursor-pointer ${
                activeTab === "unread"
                  ? "border-hy-blue text-hy-blue mb-[-1px]"
                  : "border-transparent text-semantic-label-assistive"
              }`}
              onClick={() => setActiveTab("unread")}
            >
              Unread
            </button>
            <button
              className={`px-4 py-2 border-b-[1px] relative cursor-pointer ${
                activeTab === "all"
                  ? "border-hy-blue text-hy-blue mb-[-1px]"
                  : "border-transparent text-semantic-label-assistive"
              }`}
              onClick={() => setActiveTab("all")}
            >
              All Notifications
            </button>
          </div>
        </div>
        <div className="overflow-y-auto h-[465px]">
          {filteredNotifications.length === 0 ? (
            <div className="p-5 text-center">
              No notifications
            </div>
          ) : (
            <>
              {filteredNotifications.map((notification: NotificationItemDto, index) => (
                <NotificationItem
                  key={`${notification.id}-${index}`}
                  notification={notification}
                  index={index}
                  isLast={index === filteredNotifications.length - 1}
                  expandedNotifications={expandedNotifications}
                  lastItemRefCallback={lastItemRefCallback}
                  toggleNotificationExpansion={toggleNotificationExpansion}
                  handleDecline={handleDecline}
                  handleApprove={handleApprove}
                  handleClose={handleClose}
                  isNotificationLoading={isNotificationLoading}
                  isDeleting={isDeleting}
                />
              ))}
            </>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}; 