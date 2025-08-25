"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { studyHubApi, teachingHubApi } from "@/api/study_hub/api";
import { StudyHubResDto } from "@/api/study_hub/dto/study_hub.dto";
import { gotoCanvas } from "@/common/utils/gotoCanvas";
import { useAuthStore } from "@/stores/useStore";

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
          onClick={() => gotoCanvas(`/courses/${item.id}`)}
        >
          <Image src="/studyhub_home.svg" alt="home" width={16} height={16} draggable={false} />
          <span className="truncate">Home</span>
        </button>
        <button
          className="flex-1 flex flex-col items-center gap-[4px] px-[4px] py-[6px] rounded-[6px] cursor-pointer bg-white border border-hy-blue-gray hover:border-hy-blue active:border-hy-blue active:bg-hy-blue-gray min-w-0"
          onClick={() => gotoCanvas(`courses/${item.id}/projects`)}
        >
          <Image src="/studyhub_document.svg" alt="projects" width={16} height={16} draggable={false} />
          <span className="truncate">Projects</span>
        </button>
        {/*
        <button
          className="flex-1 flex flex-col items-center gap-[4px] px-[4px] py-[6px] rounded-[6px] cursor-pointer bg-white border border-hy-blue-gray hover:border-hy-blue active:border-hy-blue active:bg-hy-blue-gray min-w-0"
          onClick={() => gotoCanvas(item.slackUrl)}
        >
          <Image src="/studyhub_message.svg" alt="messages" width={16} height={16} draggable={false} />
          <span className="truncate">Messages</span>
        </button>
        */}
      </div>
    </div>
  );
};

const StudyHub = () => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const { user } = useAuthStore();

  useEffect(() => {
    const checkScreenSize = () => {
      const newIsLargeScreen = window.innerWidth >= 1440;
      setIsLargeScreen(newIsLargeScreen);

      // 화면 크기가 변경되면 초기 개수로 리셋
      setVisibleCount(newIsLargeScreen ? 8 : 4);
    };

    // 초기 체크
    checkScreenSize();

    // 화면 크기 변경 시 체크
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const { data: studyHubData, isPending } = useQuery({
    queryKey: ["studyHubs", 1, 10],
    queryFn: () => studyHubApi.getStudyHubs(10, 1),
  });

  const { data: teachingHubData, isPending: isTeachingHubPending } = useQuery({
    queryKey: ["teachingHubs", 1, 10],
    queryFn: () => teachingHubApi.getTeachingHubs(10, 1),
  });

  // 화면 크기에 따라 보여줄 카드 개수 결정
  const maxCards = isLargeScreen ? 8 : 4;
  const displayedCards = user?.role === "교수" ? teachingHubData?.items?.slice(0, visibleCount) || [] : studyHubData?.items?.slice(0, visibleCount) || [];
  const hasMoreCards = user?.role === "교수" ? (teachingHubData?.items?.length || 0) > visibleCount : (studyHubData?.items?.length || 0) > visibleCount;

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + maxCards, user?.role === "교수" ? teachingHubData?.items?.length || 0 : studyHubData?.items?.length || 0));
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center heading1-bold cursor-pointer" onClick={() => gotoCanvas()}>
          <Image
            src="/study_hub_home.svg"
            alt="study_hub_home"
            width={22}
            height={22}
            className="w-[22px] h-[22px]"
            draggable={false}
          />
          <div className="ml-[8px]" />
          {
            user?.role === "교수" ? (
              <span>Teaching Hub</span>
            ) : (
              <span>Study Hub</span>
            )
          }
        </div>
        <div className="flex items-center gap-[6px] text-[#0626A9] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] underline cursor-pointer" onClick={() => gotoCanvas()}>
          <span>GO TO</span>
        </div>
      </div>
      <div className="mt-[20px]" />
      <div className="grid grid-cols-2 desktop:grid-cols-4 gap-[16px]">
        {
          isPending || isTeachingHubPending ? (
            Array.from({ length: 8 }).map((_, idx) => (
              <StudyHubSkeleton key={idx} />
            ))
          ) : (
            displayedCards.map((item: StudyHubResDto, idx: number) => (
              <StudyHubCard key={idx} item={item} />
            ))
          )
        }
      </div>
      {hasMoreCards && (
        <div className="flex justify-center mt-5">
          <div
            onClick={handleLoadMore}
            className="px-[16px] justify-center cursor-pointer label1-reading-medium flex items-center gap-[8px]"
          >
            Load more
            <Image src="/arrow_down.svg" alt="arrow_down" width={12} height={6} draggable={false} />
          </div>
        </div>
      )}
    </div>
  );
};

const StudyHubSkeleton = () => {
  return (
    <div className="bg-white rounded-[8px] border border-non-opaque-primary shadow-[4px_6px_18px_rgba(0,0,0,0.06)] p-4 flex flex-col animate-pulse">
      <div className="gap-1">
        <div className="flex items-center">
          <div className="w-16 h-4 bg-gray-200 rounded"></div>
        </div>
        <div className="w-32 h-5 bg-gray-200 rounded mt-2"></div>
        <div className="flex items-center gap-[6px] mt-2">
          <div className="w-12 h-3 bg-gray-200 rounded"></div>
          <div className="w-20 h-3 bg-gray-200 rounded"></div>
        </div>
      </div>
      <div className="flex gap-1 mt-5">
        <div className="flex-1 h-12 bg-gray-200 rounded-[6px]"></div>
        <div className="flex-1 h-12 bg-gray-200 rounded-[6px]"></div>
        <div className="flex-1 h-12 bg-gray-200 rounded-[6px]"></div>
      </div>
    </div>
  );
};

export default StudyHub;
