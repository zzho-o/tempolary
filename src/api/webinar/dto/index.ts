export type WebinarType = "VOD" | "LIVE";

export interface WebinarDto {
  id: number,
  webinarType: WebinarType;
  title: string;
  content: string;
  startDate: string;
  endDate: string;
  fileUrl: string;
  participants: string;
  host: string;
  isBookmarked: boolean;
}

export interface CreateWebinarDto {
  title: string;
  content: string;
  participants?: string;
  startDate: Date;
  endDate: Date;
  webinarType: WebinarType;
  isImageFileUsed: boolean;
  fileKey?: string;
  panoptoUrl?: string;
  isZoomPasswordUsed?: boolean;
  zoomPassword?: string;
  isZoomApproved?: boolean;
  isZoomLogin?: boolean;
}
