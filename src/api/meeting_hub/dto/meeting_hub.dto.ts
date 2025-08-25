export type MeetingHubType = "ONLINE" | "OFFLINE";
export type MeetingHubDateFilterType = "ALL" | "UPCOMING" | "PAST";
export type MeetingHubSortType = "TIME" | "DATE";
export type MeetingHubSortOrder = "ASC" | "DESC";

export type MeetingHubResmDto = {
  id: number;
  title: string;
  type: MeetingHubType;
  startTime: string;
  startDate: string;
  approvedParticipantCount: number;
};

export type MeetingHubDetailDto = {
  id: number;
  type: MeetingHubType,
  title: string;
  content: string;
  place: string;
  startDate: string;
  endDate: string;
  hostName: string;
  zoomPassword: string;
  isZoomApproved: boolean;
  isZoomLogin: boolean;
  invitedParticipants: {
    id: string;
    userId: string;
    userName: string;
    userEname: string;
    email: string;
    registerType: string;
    organizationName: string;
    department: string;
    role: string;
    isHost: boolean;
  }[];
  participantPossibleType: string;
};

export type CreateMeetingHubDto = {
  type: MeetingHubType;
  title: string;
  content: string;
  place?: string;
  startDate: Date;
  endDate: Date;
  isZoomApproved: boolean;
  isZoomLogin: boolean;
  isZoomPasswordUsed: boolean;
  zoomPassword?: string;
  participantIds?: string[];
};
