import { LxpSelect } from "@/components";
import { useRef } from "react";

interface BirthDateSelectProps {
  birthDate?: string;
  setBirthDate?: (birthDate: string) => void;
}
const years = Array.from({ length: 100 }, (_, i) => ({ label: `${2025 - i}`, value: `${2025 - i}` }));
const months = Array.from({ length: 12 }, (_, i) => ({ label: `${i + 1}`, value: `${(i + 1).toString().padStart(2, "0")}` }));
const days = Array.from({ length: 31 }, (_, i) => ({ label: `${i + 1}`, value: `${(i + 1).toString().padStart(2, "0")}` }));

const BirthDateSelect = ({ birthDate, setBirthDate }: BirthDateSelectProps) => {
  const yearRef = useRef<string>(birthDate?.split("-")[0]);
  const monthRef = useRef<string>(birthDate?.split("-")[1]);
  const dayRef = useRef<string>(birthDate?.split("-")[2]);

  const handleChange = (value: string, type: "year" | "month" | "day") => {
    if (type === "year") {
      yearRef.current = value;
    } else if (type === "month") {
      monthRef.current = value;
    } else if (type === "day") {
      dayRef.current = value;
    }
    if (setBirthDate) {
      setBirthDate(`${yearRef.current}.${monthRef.current}.${dayRef.current}`);
    }
  }

  return (
    <div className="flex items-center">
      {/* Year */}
      <LxpSelect
        options={years}
        onChange={(value) => handleChange(value, "year")}
        placeholder="Year"
        className="w-[120px]"
        maxHeight={200}
        defaultValue={birthDate?.split("-")[0]}
      />
      <div className="ml-[10px] text-[#70737C] font-pretendard text-[13px] font-normal leading-[138.5%] tracking-[0.252px]">
        <span>Year</span>
      </div>
      <div className="ml-[16px]" />
      {/* Month */}
      <LxpSelect
        options={months}
        onChange={(value) => handleChange(value, "month")}
        placeholder="Month"
        className="w-[120px]"
        maxHeight={200}
        defaultValue={birthDate?.split("-")[1]}
      />
      <div className="ml-[10px] text-[#70737C] font-pretendard text-[13px] font-normal leading-[138.5%] tracking-[0.252px]">
        <span>Month</span>
      </div>
      <div className="ml-[16px]" />
      {/* Day */}
      <LxpSelect
        options={days}
        onChange={(value) => handleChange(value, "day")}
        placeholder="Date"
        className="w-[120px]"
        maxHeight={200}
        defaultValue={birthDate?.split("-")[2]}
      />
      <div className="ml-[10px] text-[#70737C] font-pretendard text-[13px] font-normal leading-[138.5%] tracking-[0.252px]">
        <span>Date</span>
      </div>
    </div>
  );
};

export default BirthDateSelect;
