import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface LxpSelectProps {
  placeholder?: string;
  options?: { label: string; value: string }[];
  onChange: (value: string) => void;
  className?: string;
  value?: string;
  zIndex?: number;
  defaultValue?: string;
  error?: string;
  maxHeight?: number;
  disabled?: boolean;
}

const LxpSelect = ({
  placeholder = "Select an option",
  options = [],
  onChange,
  className,
  value,
  zIndex,
  defaultValue,
  maxHeight,
  error,
  disabled,
}: LxpSelectProps) => {
  return (
    <Select
      onValueChange={onChange}
      value={value}
      defaultValue={defaultValue}
      disabled={options.length === 0 || disabled}>
      <SelectTrigger size="sm" className={cn("w-full focus-visible:ring-0 focus-visible:border-hy-blue", className, error && "border-semantic-negative")}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className={cn(zIndex && `z-[${zIndex}]`, maxHeight && `max-h-[${maxHeight}px]`)}>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value} className="rounded-none">
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default LxpSelect;