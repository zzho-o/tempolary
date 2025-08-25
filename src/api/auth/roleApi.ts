import { API } from "../api";
import { RoleAddDto, RolePermissionResDto, RolePermissionUpdateDto, RoleResDto, RoleUpdateDto } from "./dto/role";

const ROLE_URL = "/auth/role";

export const apiRole = {
  getRole: async (): Promise<RoleResDto[]> => {
    const url = `${ROLE_URL}`;
    const res = await API.get<RoleResDto[]>(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  getRolePermissions: async (): Promise<RolePermissionResDto[]> => {
    const url = `${ROLE_URL}/permissions`;
    const res = await API.get<RolePermissionResDto[]>(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  getRolePermissionsByRoleId: async (roleId: string): Promise<RolePermissionResDto> => {
    const url = `${ROLE_URL}/permissions/${roleId}`;
    const res = await API.get<RolePermissionResDto>(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  updateRolePermission: async (props: RolePermissionUpdateDto): Promise<void> => {
    const url = `${ROLE_URL}/${props.roleId}/permission/active`;
    const res = await API.patch(url, { resource: props.resource, action: props.action })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  deleteRolePermission: async (props: RolePermissionUpdateDto): Promise<void> => {
    const url = `${ROLE_URL}/${props.roleId}/permission/unactive`;
    const res = await API.patch(url, { resource: props.resource, action: props.action })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  addRole: async (props: RoleAddDto): Promise<void> => {
    const url = `${ROLE_URL}`;
    const res = await API.post(url, props)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  updateRole: async (props: RoleUpdateDto): Promise<void> => {
    const url = `${ROLE_URL}/${props.roleId}`;
    const res = await API.patch(url, { name: props.name })
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },

  deleteRole: async (roleId: string): Promise<void> => {
    const url = `${ROLE_URL}/${roleId}`;
    const res = await API.delete(url)
      .then((res) => res.data)
      .catch((e) => {
        throw e;
      });
    return res;
  },
};