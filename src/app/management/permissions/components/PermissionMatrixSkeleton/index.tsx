import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const PermissionMatrixSkeleton = () => {
  return (
    <>
      {/* Desktop Matrix Skeleton */}
      <div className="hidden lg:block">
        <div className="relative w-full h-[calc(100vh-300px)] overflow-hidden">
          {/* Header Row Skeleton */}
          <div className="flex gap-[40px] mb-[12px]">
            <Skeleton className="min-w-[100px] w-[100px] h-[36px]  rounded-[8px] p-[3px]" />
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="min-w-[224px] w-[224px] h-[36px]  rounded-[8px] p-[3px]" />
            ))}
          </div>

          {/* Matrix Content Skeleton */}
          <div className="flex flex-col gap-[40px] mb-[12px]">
            {Array.from({ length: 6 }).map((_, rowIndex) => (
              <div key={rowIndex} className="flex gap-[40px]">
                {/* Feature Label Skeleton */}
                <Skeleton className="min-w-[100px] w-[100px] h-[240px] rounded-[8px] p-[3px]" />
                
                {/* Permission Cards Skeleton */}
                {Array.from({ length: 4 }).map((_, cardIndex) => (
                  <div key={cardIndex} className="min-w-[224px] w-[224px] bg-white rounded-[8px] border border-[#EEEEF0] flex items-center justify-center">
                    <div className="flex items-center gap-1">
                      <Skeleton className="w-4 h-4 rounded-full" />
                      <Skeleton className="w-4 h-4 rounded-sm" />
                      <Skeleton className="w-4 h-4 rounded-sm" />
                      <Skeleton className="w-4 h-4 rounded-sm" />
                      <Skeleton className="w-4 h-4 rounded-sm" />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Matrix Skeleton */}
      <div className="block lg:hidden">
        {/* Mobile User Type Selector Skeleton */}
        <div className="mb-[24px]">
          <Skeleton className="h-[36px] w-full rounded-[8px]" />
        </div>

        {/* Mobile Feature Cards Skeleton */}
        <div className="space-y-[16px]">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="space-y-[8px]">
              {/* Feature Label Skeleton */}
              <Skeleton className="h-[36px] w-full rounded-[8px]" />
              
              {/* Permission Card Skeleton */}
              <div className="bg-white rounded-[8px] border border-[#EEEEF0] p-4">
                <div className="flex items-center justify-between mb-3">
                  <Skeleton className="w-4 h-4 rounded-full" />
                  <Skeleton className="w-12 h-4" />
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {Array.from({ length: 4 }).map((_, btnIndex) => (
                    <Skeleton key={btnIndex} className="h-[32px] rounded-[6px]" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Add Permission Button Skeleton */}
        <div className="flex justify-center mt-[24px] mb-[46px]">
          <Skeleton className="h-[36px] w-[120px] rounded-[8px]" />
        </div>
      </div>
    </>
  );
};

export default PermissionMatrixSkeleton; 