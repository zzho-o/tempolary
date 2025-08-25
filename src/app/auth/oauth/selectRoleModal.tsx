import { OauthRoleResDto } from "@/api/auth/dto/auth.dto";
import { CommonModal } from "@/components/modal";

interface SelectRoleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roles: OauthRoleResDto[];
  onSelectRole: (role: OauthRoleResDto) => void;
}

export const SelectRoleModal = ({ open, onOpenChange, roles, onSelectRole }: SelectRoleModalProps) => {
  console.log(roles);
  return (
    <CommonModal
      title="권한 선택"
      open={open}
      onOpenChange={onOpenChange}
    >
      <div className="flex flex-col gap-4 p-[20px]">
        {roles.map((role) => (
          <div key={role.roleId} className="flex items-center gap-2" onClick={() => onSelectRole(role)}>
            <span>{role.roleName}</span>
            <span>{role.organizationName}</span>
            <span>{role.subjectName}</span>
          </div>
        ))}
      </div>
    </CommonModal>
  );
};