import React, { useEffect, useState } from 'react';
import { RoleType } from '../../interface';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRole } from '@/api/auth/roleApi';
import { RoleUpdateDto } from '@/api/auth';
import { Loader2Icon } from 'lucide-react';

interface RoleHeaderProps {
  role: RoleType;
}

const RoleHeader = ({ role }: RoleHeaderProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedLabel, setEditedLabel] = useState(role.label);
  const queryClient = useQueryClient();

   // role 수정
   const { mutate: updateRole, isPending: isUpdateRolePending, isSuccess: isUpdateRoleSuccess } = useMutation({
    mutationFn: (props: RoleUpdateDto) => apiRole.updateRole(props),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rolePermissions"] });
    },
  });

  // role 삭제
  const { mutate: deleteRole } = useMutation({
    mutationFn: (roleId: string) => apiRole.deleteRole(roleId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rolePermissions"] });
    },
  });

  const handleSave = () => {
    updateRole({ roleId: role.id, name: editedLabel });
  };

  const handleDelete = () => {
    deleteRole(role.id);
  };

  useEffect(() => {
    if (isUpdateRoleSuccess) {
      setTimeout(() => {
        setIsEditing(false);
      }, 100);
    }
  }, [isUpdateRoleSuccess]);

  return (
    <div className="min-w-[224px] w-[224px] h-[36px] flex items-center justify-center px-[16px] py-[5px] border border-[#0626A9] bg-white rounded-[8px] relative">
      <span className="text-[#0626A9] font-pretendard text-[16px] font-medium leading-[162.5%] tracking-[0.091px]">
        {isEditing ? (
          <input
            type="text"
            value={editedLabel}
            onChange={(e) => setEditedLabel(e.target.value)}
            className="text-[#0626A9] font-pretendard text-[16px] font-medium leading-[162.5%] tracking-[0.091px] border-none outline-none"
          />
        ) : (
          role.label
        )}
      </span>
      {role.deletable && (
        <div className="flex items-center gap-[3px] absolute right-[16px]">
          <Button className="flex items-center p-0 m-0" variant="hy" onClick={() => {
            if (isEditing) {
              handleSave();
            } else {
              setIsEditing(true);
            }
          }}>
            {isUpdateRolePending ? <Loader2Icon className="animate-spin w-[16px] h-[16px]" /> : <Image src={"/pencil.svg"} alt="pencil" width={16} height={16} />}
          </Button>
          <Button className="flex items-center p-0 m-0" variant="hy" onClick={() => {
            handleDelete();
          }}>
            <Image src={"/trash.svg"} alt="delete" width={16} height={16} />
          </Button>
        </div>
      )}
    </div>
  );
};

export default RoleHeader; 