import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { Dispatch, SetStateAction } from "react";

type Props = {
  className?: string;
  position: string;
  setPosition: Dispatch<SetStateAction<string>>;
};

const PositionDropDown = ({ className, position, setPosition }: Props) => {
  return (
    <Select value={position} onValueChange={setPosition}>
      <SelectTrigger className={cn("w-full [&>svg]:hidden", className)}>
        <div className="w-full"></div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="student">학생</SelectItem>
        <SelectItem value="professor">교수</SelectItem>
        <SelectItem value="staff">관리자</SelectItem>
      </SelectContent>
    </Select>
  );
};

export default PositionDropDown;
