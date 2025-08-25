import { ResourceList } from "@/api/auth";

// 타입 정의
export interface RoleType {
  id: string;
  label: string;
  deletable: boolean;
}

export interface FeaturePermission {
  active: boolean;
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface PermissionState {
  [key: string]: ResourceList;
}