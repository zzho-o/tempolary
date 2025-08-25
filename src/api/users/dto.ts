export type RoleDto = {
  id: string;
  name: string;
  deletable: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  version: number;
};

export type UserMeDto = {
  id: string;
  userId: string;
  userName: string;
  userEname: string | null;
  userType: string | null;
  subjectCode: string | null;
  subjectName: string | null;
  subjectEname: string | null;
  email: string;
  workflowState: string | null;
  generalUser: boolean;
  createdAtByHaksa: string | null;
  organizationName: string;
  phoneNumber: string | null;
  birthDate: string | null;
  role: RoleDto;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  version: number;
};
