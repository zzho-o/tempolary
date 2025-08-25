export enum PermissionAction {
  ACTIVE = 'ACTIVE',
  READ = 'READ',
  WRITE = 'WRITE',
  DELETE = 'DELETE',
  UPDATE = 'UPDATE',
}

export enum PermissionResource {
  NOTICE = 'NOTICE',
  PERSONAL_GROUP = 'PERSONAL_GROUP',
  CALENDAR = 'CALENDAR',
  MEETING_HUB = 'MEETING_HUB',
  WEBINAR = 'WEBINAR',
  MANAGEMENT = 'MANAGEMENT',
}

export type ResourceList = Record<PermissionResource, { [key in PermissionAction]: boolean }>;

export interface PermissionResDto {
  action: PermissionAction;
  resource: PermissionResource;
}

export interface RolePermissionResDto {
  roleId: string;
  roleName: string;
  deletable: boolean;
  permissionList: ResourceList;
}

export interface RolePermissionUpdateDto {
  roleId: string;
  resource: PermissionResource;
  action: PermissionAction;
}

export interface RoleAddDto {
  name: string;
}

export interface RoleUpdateDto {
  roleId: string;
  name: string;
}

export interface RoleResDto {
  id: string;
  name: string;
}