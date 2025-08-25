"use client";

import Image from "next/image";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { studyHubApi } from "@/api/study_hub/api";
import { StudyHubResDto } from "@/api/study_hub/dto/study_hub.dto";
import { gotoCanvas } from "@/common/utils/gotoCanvas";

const StudyHubCard = ({ item }: { item: StudyHubResDto }) => {
  return (
    <div className="bg-white rounded-[8px] border border-non-opaque-primary shadow-[4px_6px_18px_rgba(0,0,0,0.06)] p-4 flex flex-col">
      <div className="gap-1">
        <div className="flex items-center">
          <span className="text-semantic-label-neutral label2-medium">{item.courseCode}</span>
        </div>
        <h3 className="heading2-bold truncate">{item.courseName}</h3>
        <div className="flex items-center gap-[6px]">
          <p className="caption1-regular text-semantic-label-alternative">Professor</p>
          <p className="label2-medium text-semantic-label-neutral">{item.professorName}</p>
        </div>
      </div>

        <div className="flex gap-1 mt-5 caption1-medium text-hy-blue min-w-0">
         <button 
           className="flex-1 flex flex-col items-center gap-[4px] px-[4px] py-[6px] rounded-[6px] cursor-pointer bg-white border border-hy-blue-gray hover:border-hy-blue active:border-hy-blue active:bg-hy-blue-gray min-w-0"
           onClick={() => gotoCanvas(item.courseHomeUrl)}
         >
           <Image src="/studyhub_home.svg" alt="home" width={16} height={16} draggable={false} />
           <span className="truncate">Home</span>
         </button>
         <button 
           className="flex-1 flex flex-col items-center gap-[4px] px-[4px] py-[6px] rounded-[6px] cursor-pointer bg-white border border-hy-blue-gray hover:border-hy-blue active:border-hy-blue active:bg-hy-blue-gray min-w-0"
           onClick={() => gotoCanvas(item.projectUrl)}
         >
           <Image src="/studyhub_document.svg" alt="projects" width={16} height={16} draggable={false} />
           <span className="truncate">Projects</span>
         </button>
         {/*
          <button 
           className="flex-1 flex flex-col items-center gap-[4px] px-[4px] py-[6px] rounded-[6px] cursor-pointer bg-white border border-hy-blue-gray hover:border-hy-blue active:border-hy-blue active:bg-hy-blue-gray min-w-0"
           onClick={() => window.open(item.slackUrl, '_blank')}
         >
           <Image src="/studyhub_message.svg" alt="messages" width={16} height={16} draggable={false} />
           <span className="truncate">Messages</span>
         </button>
         */}
       </div>
    </div>
  );
};

const StudyHubMobile = () => {
  const [visibleCount, setVisibleCount] = useState(3);
  const { data: studyHubData } = useQuery({
    queryKey: ["studyHubsMobile", 1, 10],
    queryFn: () => studyHubApi.getStudyHubs(10, 1),
  });
  
  // 모바일에서는 항상 3개씩
  const maxCards = 3;
  const displayedCards = studyHubData?.items?.slice(0, visibleCount) || [];
  const hasMoreCards = (studyHubData?.items?.length || 0) > visibleCount;
  
  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + maxCards, studyHubData?.items?.length || 0));
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center text-[#0F0F10] font-pretendard text-[22px] font-semibold leading-[136.4%] tracking-[-0.427px] cursor-pointer" onClick={() => gotoCanvas()}>
          <Image
            src="/study_hub_home.svg"
            alt="study_hub_home"
            width={22}
            height={22}
            className="w-[22px] h-[22px]"
            draggable={false}
          />
          <div className="ml-[8px]" />
          <span>Study Hub</span>
          <div className="ml-[20px]" />
        </div>
        <div className="flex items-center gap-[6px] text-[#0626A9] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] underline cursor-pointer" onClick={() => gotoCanvas()}>
          <Image src="/arrow_right_blue.svg" alt="arrow_right" width={24} height={24} draggable={false} className="cursor-pointer" />
        </div>  
      </div>
      <div className="mt-[20px]" />
      <div className="flex flex-col gap-[16px]">
        {displayedCards.map((item: StudyHubResDto, idx: number) => (
          <StudyHubCard key={idx} item={item} />
        ))}
      </div>
              {hasMoreCards && (
          <div className="flex justify-center mt-4 w-full">
            <div 
              onClick={handleLoadMore}
              className="px-[16px] justify-center cursor-pointer label1-reading-medium flex items-center gap-[8px] w-full border border-line-non-opaque-primary rounded-[8px] py-[7px]"
            >
              Load more
              <Image src="/arrow_down.svg" alt="arrow_down" width={12} height={6} draggable={false} />
            </div>
          </div>
        )}
    </div>
  );
};

  export default StudyHubMobile;
