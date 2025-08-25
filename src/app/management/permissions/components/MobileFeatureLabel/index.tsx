import React from 'react';

interface MobileFeatureLabelProps {
  label: string;
}

const MobileFeatureLabel = ({ label }: MobileFeatureLabelProps) => (
  <div className="w-full h-[60px] flex items-center justify-center bg-[rgba(6,38,169,0.1)] rounded-[8px] p-[3px]">
    <span className="text-[#0626A9] font-pretendard text-[13px] font-semibold leading-[138.5%] tracking-[0.252px] text-center whitespace-pre-line">
      {label}
    </span>
  </div>
);

export default MobileFeatureLabel; 