import { PermissionAction, PermissionResource } from "@/api/auth";

// 기능 영역 정의
export const features = [
  { id: PermissionResource.CALENDAR, label: "Calendar" },
  { id: PermissionResource.NOTICE, label: "공지사항" },
  { id: PermissionResource.MEETING_HUB, label: "meeting\nhub" },
  { id: PermissionResource.PERSONAL_GROUP, label: "personal\ngroup" },
  { id: PermissionResource.WEBINAR, label: "Webinar" },
  { id: PermissionResource.MANAGEMENT, label: "관리" },
];

// CRUD 권한 정의
export const permissions = [
  { id: PermissionAction.READ, label: "Create" },
  { id: PermissionAction.WRITE, label: "Read" },
  { id: PermissionAction.UPDATE, label: "Upadate" },
  { id: PermissionAction.DELETE, label: "Delete" },
];