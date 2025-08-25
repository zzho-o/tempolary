import Image from "next/image";
import NoticeMobile from "./NoticeMobile";
import LearningJournalMobile from "./LearningJournalMobile";
import PersonalGroupMobile from "./PersonalGroupMobile";
import MeetingHubMobile from "./MeetingHubMobile";
import WebinarMobile from "./WebinarMobile";
import StudyHubMobile from "./StudyHubMobile";
import { cn } from "@/lib/utils";
import ToDoList from "../HomeRightSide/ToDoList";
import CalendarMobile from "./CalendarMobile";

const HomeMobile = ({ className = "" }: { className?: string }) => {
  return (
    <div className={cn("flex flex-col w-full gap-[56px] pb-[32px]", className)}>
      <Image
        src="/home_banner_mobile.svg"
        alt="home_banner_mobile"
        width={320}
        height={352}
        className="w-[100%] cursor-pointer"
        draggable={false}
      />
      <NoticeMobile />
      <LearningJournalMobile />
      <CalendarMobile />
      <ToDoList />
      <StudyHubMobile />
      <PersonalGroupMobile />
      <MeetingHubMobile />
      <WebinarMobile />
    </div>
  );
};

export default HomeMobile;
