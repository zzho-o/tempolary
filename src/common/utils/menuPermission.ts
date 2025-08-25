import { PermissionResource, PermissionAction, ResourceList } from "@/api/auth/dto/role";
import { MenuType } from "@/common/const/menu";

/**
 * 특정 리소스에 대한 권한이 있는지 확인
 */
export const hasPermission = (
  permissionList: ResourceList,
  resource: PermissionResource,
  action: PermissionAction = PermissionAction.READ
): boolean => {
  // 권한 지정이 없으면 public
  if( !resource ) return true;
  return permissionList[resource]?.[action] || false;
};

/** 권한에 따라 메뉴 필터링 */
export const filterMenuByPermissions = (
  menuList: MenuType[],
  permissionList: ResourceList
): MenuType[] => {
  return menuList.filter(menu => {
    return hasPermission(permissionList, menu.resource as PermissionResource, PermissionAction.READ);
  });
};