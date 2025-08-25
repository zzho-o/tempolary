import React from 'react';

interface VerticalDividerProps {
  userTypesCount: number;
}

const VerticalDivider = ({ userTypesCount }: VerticalDividerProps) => (
  <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
    {/* 각 사용자 유형 사이의 세로선 */}
    {Array.from({ length: userTypesCount - 1 }).map((_, index) => (
      <div
        key={index}
        className="absolute w-[1px] h-full bg-[#F1F1F3]"
        style={{
          left: `${140 + (index + 1) * 264}px`,
        }}
      />
    ))}
  </div>
);

export default VerticalDivider; 