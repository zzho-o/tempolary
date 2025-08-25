import React from 'react';

interface DropdownOptionProps {
  userType: string;
  selectedUserType: string;
  index: number;
  totalCount: number;
  onSelect: (userType: string) => void;
}

const DropdownOption = ({ 
  userType, 
  selectedUserType, 
  index, 
  totalCount, 
  onSelect 
}: DropdownOptionProps) => (
  <div
    className={`flex items-center justify-center py-[8px] cursor-pointer ${index === 0 ? "pt-[16px]" : ""} ${index === totalCount - 1 ? "pb-[16px]" : ""}`}
    onClick={() => onSelect(userType)}
  >
    <span
      className={`font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.145px] ${userType === selectedUserType ? "text-[#0626A9]" : "text-[#171719]"}`}
    >
      {userType}
    </span>
  </div>
);

export default DropdownOption; 