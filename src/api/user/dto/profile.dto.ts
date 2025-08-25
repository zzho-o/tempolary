export interface ProfileResDto {
  id: string;
  userId: string;
  userName: string;
  userEname: string;
  email: string;
  registerType: string;
  role: string;
  organizationName: string;
  department: string;
  isGeneralUser: boolean;
  mobile: string;
  dateOfBirth: string;
}

export interface ProfileUpdateReqDto {
  mobile: string;
  dateOfBirth: string;
}

export interface ChangePasswordReqDto {
  password: string;
}