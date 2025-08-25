
import { InputClockIcon } from "@/common/icons";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface TimePickerProps {
  defaultValue?: string;
  className?: string;
  onChange?: (time: string) => void;
}

export const TimePicker = ({ defaultValue, className, onChange }: TimePickerProps) => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const time = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  return (
    <div className={
      cn("flex flex-row items-center justify-between pr-[4px]",
        "border-semantic-line-opaque-secondary border-1 rounded-md",
        className)
    }
    >
      <Input
        type="time"
        id="time-picker"
        step="60"
        defaultValue={defaultValue ?? time}
        onChange={(e) => onChange?.(e.target.value)}
        className={
          cn("bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none",
            "border-none shadow-none py-0 h-auto",
          )
        }
      />
      <InputClockIcon fill="var(--color-semantic-label-alternative)" width={24} height={20} />
    </div>
  );
};