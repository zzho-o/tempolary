"use client";
import PersonalGroup from "./PersonalGroup";
import MeetingHub from "./MeetingHub";
import Webinars from "./Webinars";
import NoticeCard from "./noticeCard/noticeCard";
import LearningJournalCard from "./learningJournalCard/learningJournalCard";
import { ArrowRightThinIcon } from "@/common/icons";
import StudyHub from "./StudyHub";
import { gotoCanvas } from "@/common/utils/gotoCanvas";

const HomeLeftSide = ({ className = "" }: { className?: string }) => {
  return (
    <div className={className}>
      {/* Desktop Layout (1440px 이상) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[12px] w-full ">
        <div className="justify-center items-start relative flex flex-col px-[40px] py-[28px] flex-shrink-0 rounded-[8px] border border-[#EEEFF0] bg-white shadow-[4px_6px_18px_rgba(0,0,0,0.06)] overflow-hidden cursor-pointer"
          style={{
            backgroundImage: "url('/home_banner.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
          onClick={() => gotoCanvas()}
        >
          <span className="text-[rgba(255,255,255,0.8)] leading-[100%] display-bold lg:title1-bold desktop:display-bold">Go to<br/>Courses</span>
          <span className="text-white body1-normal-medium flex items-center gap-[8px]">
            LMS 바로가기 
            <ArrowRightThinIcon width={16} height={5} />
          </span>
        </div>
        <div className="flex-1 desktop:min-w-[300px] lg:col-span-2 desktop:col-span-1">
          <LearningJournalCard />
        </div>
        <div className="flex-1 desktop:min-w-[300px] lg:col-span-3 desktop:col-span-1">
          <NoticeCard />
        </div>
      </div>

      {/* Laptop Layout (1440px 미만) */}
      {/* <div className="flex flex-col gap-[12px] desktop:hidden">
        <div className="flex gap-[12px] w-full">
          <div className="w-[33%] h-[320px] justify-center items-start relative flex flex-col px-[40px] py-[28px] flex-shrink-0 rounded-[8px] border border-[#EEEFF0] bg-white shadow-[4px_6px_18px_rgba(0,0,0,0.06)] overflow-hidden"
            style={{
              backgroundImage: "url('/home_banner.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <span className="text-[64px] text-[rgba(255,255,255,0.8)] font-bold leading-[100%]">Go to<br/>Courses</span>
            <span className="text-white body1-normal-medium flex items-center gap-[8px]">
              LMS 바로가기 
              <ArrowRightThinIcon width={16} height={5} />
            </span>
          </div>
          <div className="w-[67%]">
            <LearningJournalCard />
          </div>
        </div>
        <NoticeCard />
      </div> */}

      <div className="mt-[40px]" />
      <StudyHub />
      <div className="mt-[40px]" />
      <PersonalGroup />
      <div className="mt-[40px]" />
      <MeetingHub />
      <div className="mt-[40px]" />
      <Webinars />
      <div className="mt-[28px] " />
    </div>
  );
};

export default HomeLeftSide;
