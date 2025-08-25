import { PaginationReqDto } from "@/api/dto";

export type UserResDto = {
  id: string;
  userId: string;
  userName: string;
  userEname: string;
  email: string;
  registerType: string;
  role: string;
  organizationName: string;
  department: string;
}

export interface UserSearchReqDto extends PaginationReqDto {
  keyword?: string;
  registerType?: string;
  role?: string;
  sortOrder?: string;
  sortType?: string;
}

// 일반 회원 추가 요청 타입
export interface AddUserReqDto {
  userId: string;
  password: string;
  userName: string;
  userEname: string;
  email: string;
  userRole: string;
  organizationName: string;
  departmentName: string;
}

export interface InviteeResDto {
  id: string;
  userId: string;
  userName: string;
  userEname: string;
  email: string;
}