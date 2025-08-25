import React from 'react';
import { Switch } from "@/components/ui/switch";
import { PermissionAction, PermissionResource } from '@/api/auth';

const permissions = [
  { id: PermissionAction.READ, label: "Read" },
  { id: PermissionAction.WRITE, label: "Create" },
  { id: PermissionAction.UPDATE, label: "Upadate" },
  { id: PermissionAction.DELETE, label: "Delete" },
];

interface PermissionCardProps {
  resource: PermissionResource;
  roleId: string;
  resourcePermissions: { [key in PermissionAction]: boolean };
  onToggleActive: (roleId: string, resource: PermissionResource) => void;
  onTogglePermission: (roleId: string, resource: PermissionResource, action: PermissionAction) => void;
  isMobile?: boolean;
}

const PermissionCard = ({ 
  resource, 
  roleId, 
  resourcePermissions, 
  onToggleActive, 
  onTogglePermission,
  isMobile = false,
}: PermissionCardProps) => {
  const isActive = resourcePermissions[PermissionAction.ACTIVE];

  return (
    <div
      className={`${isMobile ? "w-full" : "min-w-[224px] w-[224px]"} bg-white border border-[#EEEEF0] rounded-[8px] shadow-[4px_6px_18px_0px_rgba(0,0,0,0.06)] p-[20px] ${!isActive ? "opacity-70" : ""}`}
    >
      {/* Active/Disable Toggle */}
      <div className="flex items-center gap-[8px] mb-[14px] cursor-pointer" onClick={() => onToggleActive(roleId, resource)}>
        <div
          className={`w-[16px] h-[16px] rounded-full border-[1.5px] ${isActive ? "border-[#0626A9]" : "border-[rgba(70, 71, 76, 0.36)]"} bg-white flex items-center justify-center cursor-pointer`}
        >
          {isActive && (
            <div className="w-[7px] h-[7px] rounded-full bg-[#0626A9]"></div>
          )}
        </div>
        <span
          className={`font-pretendard text-[12px] font-medium leading-[133.4%] tracking-[0.252px] ${isActive ? "text-[#0626A9]" : "text-[#474747]"}`}
        >
          {isActive ? "Active" : "Disable"}
        </span>
      </div>

      {/* Divider */}
      <div className="w-full h-[1px] bg-[#F1F1F3] mb-[14px]"></div>

      {/* CRUD Permissions */}
      <div className="flex flex-col gap-[20px]">
        {permissions.map((permission) => {
          const permissionKey = permission.id as keyof typeof resourcePermissions;
          const isPermissionEnabled = resourcePermissions[permission.id];

          return (
            <div key={permissionKey} className="flex items-center justify-between">
              <span className="text-[#171719] font-pretendard text-[14px] font-medium leading-[142.9%] tracking-[0.203px]">
                {permission.label}
              </span>
              <Switch
                checked={isPermissionEnabled}
                onCheckedChange={() => onTogglePermission(roleId, resource, permission.id)}
                disabled={!isActive}
                className={`data-[state=checked]:bg-hy-blue data-[state=unchecked]:bg-[#F1F1F3]`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PermissionCard; 