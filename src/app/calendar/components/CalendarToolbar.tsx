import { View } from "react-big-calendar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { memo } from "react";
import { ScheduleType } from "@/api/calendar";
import Image from "next/image";

interface CalendarToolbarProps {
  onNavigate: (action: 'PREV' | 'NEXT') => void;
  label: string;
  view: View;
  setView: (view: View) => void;
  setIsCreateModalOpen: (isOpen: boolean) => void;
  checkboxStates: {
    all: boolean;
    [ScheduleType.LEARNING_JOURNEY]: boolean;
    [ScheduleType.LMS]: boolean;
    [ScheduleType.MEETING_HUB]: boolean;
    [ScheduleType.INDIVIDUAL]: boolean;
  };
  handleAllCheckboxChange: (checked: boolean) => void;
  handleIndividualCheckboxChange: (key: string, checked: boolean) => void;
}

const IconButton = memo(({ onClick, icon }: { onClick: () => void, icon: string }) => {
  return (
    <button onClick={onClick} className={`w-[30px] h-[30px] inline-flex justify-center items-center border border-[#DBDCDF] cursor-pointer`}>
      <Image src={icon} alt="arrow_left" width={7} height={13} draggable={false} />
    </button>
  )
});

const ViewButton = memo(({ onClick, view, text, className }: { onClick: () => void, view: string, text: string, className?: string }) => {
  return (
    <Button variant="hy"
      className={`flex-1 h-[48px] border-none body-1-normal-bold ${view.toLowerCase() === text.toLowerCase() ? 'bg-hy-blue' : 'bg-[#F1F1F3]'} ${className}`}
      onClick={onClick}
    >
      <span className={`${view.toLowerCase() === text.toLowerCase() ? 'text-white' : 'text-[rgba(70,71,76,0.68)]'}`}>{text}</span>
    </Button>
  )
});

const CheckboxLabel = memo(({ label, checked, onChange }: { label: string, checked: boolean, onChange: (checked: boolean) => void }) => {
  return (
    <div className="flex items-center gap-[8px]">
      <Checkbox
        className="data-[state=checked]:bg-hy-blue data-[state=checked]:border-none rounded-[10px] w-[20px] h-[20px] cursor-pointer"
        icon={<div className="w-[9px] h-[9px] bg-white rounded-[5px]" />}
        checked={checked}
        onCheckedChange={onChange}
      />
      <span className="label-1-normal-medium">{label}</span>
    </div>
  )
});

IconButton.displayName = 'IconButton';
ViewButton.displayName = 'ViewButton';
CheckboxLabel.displayName = 'CheckboxLabel';

const CalendarToolbar = memo(({
  onNavigate,
  label,
  view,
  setView,
  setIsCreateModalOpen,
  checkboxStates,
  handleAllCheckboxChange,
  handleIndividualCheckboxChange,
}: CalendarToolbarProps) => {
  return (
    <div className="w-full">
      <div className="flex flex-row gap-[8px] mb-[20px]">
        <ViewButton onClick={() => setView('day')} view={view} text="Day" />
        <ViewButton onClick={() => setView('week')} view={view} text="Week" className="hidden lg:block" />
        <ViewButton onClick={() => setView('month')} view={view} text="Month" />
      </div>
      <div className="w-full flex flex-col gap-[12px] lg:flex-row justify-between lg:items-center py-[8px] mb-[16px] ">
        <div className="flex flex-row ">
          <div className="flex items-center gap-[12px] mx-[16px]">
            <span className="title-2-medium">{label}</span>
            <div className="flex items-center gap-[8px]" >
              <IconButton onClick={() => {
                onNavigate('PREV');
              }} icon="/arrow_left.svg" />
              <IconButton onClick={() => {
                onNavigate('NEXT');
              }} icon="/arrow_right.svg" />
            </div>
          </div>
          <div className="flex items-center">
            <Button
              variant="outline"
              className="w-[76px] h-[32px] bg-[rgba(6,38,169,0.10)] border-none cursor-pointer"
              onClick={() => setIsCreateModalOpen(true)}
            >
              <span className="text-hy-blue">Create</span>
            </Button>
          </div>
        </div>
        {/* 모바일에서는 grid로 변경 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:flex items-center gap-[12px]">
          <CheckboxLabel
            label="All"
            checked={checkboxStates.all}
            onChange={handleAllCheckboxChange}
          />
          <CheckboxLabel
            label="Learning Journal"
            checked={checkboxStates[ScheduleType.LEARNING_JOURNEY]}
            onChange={(checked) => handleIndividualCheckboxChange(ScheduleType.LEARNING_JOURNEY, checked)}
          />
          <CheckboxLabel
            label="LMS"
            checked={checkboxStates[ScheduleType.LMS]}
            onChange={(checked) => handleIndividualCheckboxChange(ScheduleType.LMS, checked)}
          />
          <CheckboxLabel
            label="Meeting Hub"
            checked={checkboxStates[ScheduleType.MEETING_HUB]}
            onChange={(checked) => handleIndividualCheckboxChange(ScheduleType.MEETING_HUB, checked)}
          />
          <CheckboxLabel
            label="Individual"
            checked={checkboxStates[ScheduleType.INDIVIDUAL]}
            onChange={(checked) => handleIndividualCheckboxChange(ScheduleType.INDIVIDUAL, checked)}
          />
        </div>
      </div>
    </div>
  );
});

CalendarToolbar.displayName = 'CalendarToolbar';

export default CalendarToolbar; 