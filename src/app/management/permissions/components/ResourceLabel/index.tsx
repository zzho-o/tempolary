import React from 'react';

interface ResourceLabelProps {
  label: string;
  isMobile?: boolean;
}

const ResourceLabel = ({ label, isMobile = false }: ResourceLabelProps) => (
  <div className={`${isMobile ? "w-full h-[36px]" : "min-w-[100px] w-[100px] h-[240px]"} flex items-center justify-center bg-[rgba(6,38,169,0.1)] rounded-[8px] p-[3px]`}>
    <span className="text-[#0626A9] font-pretendard text-[13px] font-semibold leading-[138.5%] tracking-[0.252px] text-center whitespace-pre-line">
      {label}
    </span>
  </div>
);

export default ResourceLabel; 