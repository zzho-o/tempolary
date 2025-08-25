import React from 'react';
import { Switch } from "@/components/ui/switch";
import { PermissionAction, PermissionResource } from '@/api/auth';

// CRUD 권한 정의
const permissions = [
  { id: PermissionAction.READ, label: "Create" },
  { id: PermissionAction.WRITE, label: "Read" },
  { id: PermissionAction.UPDATE, label: "Upadate" },
  { id: PermissionAction.DELETE, label: "Delete" },
];

interface MobilePermissionCardProps {
  resource: PermissionResource;
  roleId: string;
  resourcePermissions: { [key in PermissionAction]: boolean };
  onToggleActive: (roleId: string, resource: PermissionResource) => void;
  onTogglePermission: (roleId: string, resource: PermissionResource, action: PermissionAction) => void;
}

const MobilePermissionCard = ({ 
  resource, 
  roleId, 
  resourcePermissions, 
  onToggleActive, 
  onTogglePermission 
}: MobilePermissionCardProps) => {
  const isActive = resourcePermissions && resourcePermissions[PermissionAction.ACTIVE];

  return (
    <div
      className={`w-full bg-white border border-[#EEEEF0] rounded-[8px] shadow-[4px_6px_18px_0px_rgba(0,0,0,0.06)] p-[20px] ${!isActive ? "opacity-70" : ""}`}
    >
      {/* Active/Disable Toggle */}
      <div className="flex items-center gap-[8px] mb-[14px]">
        <div
          className="w-[16px] h-[16px] rounded-full border-[1.5px] border-[#0626A9] bg-white flex items-center justify-center cursor-pointer"
          onClick={() => onToggleActive(roleId, resource)}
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
          const isPermissionEnabled = resourcePermissions[permissionKey];

          return (
            <div key={permissionKey} className="flex items-center justify-between">
              <span className="text-[#171719] font-pretendard text-[14px] font-medium leading-[142.9%] tracking-[0.203px]">
                {permissionKey}
              </span>
              <Switch
                checked={isPermissionEnabled}
                onCheckedChange={() => onTogglePermission(roleId, resource, permission.id)}
                disabled={!isActive}
                className={`w-[44px] h-[24px] ${isPermissionEnabled ? "bg-[#0626A9]" : "bg-[#F1F1F3]"}`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MobilePermissionCard; 