import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Editor } from "@tiptap/react";

interface FontSelectorProps {
  placeholder?: string;
  options?: { label: string; value: string }[];
  onChange: (value: string) => void;
  className?: string;
  value?: string;
  defaultValue?: string;
  editor?: Editor;
}

const FontSelector = ({
  placeholder = "Select an option",
  options = [],
  onChange,
  className,
  value,
  defaultValue,
  editor,
}: FontSelectorProps) => {
  return (
    <Select 
      onValueChange={(value) => {
        onChange(value);
        editor?.commands.focus();
      }} 
      value={value} 
      defaultValue={defaultValue} 
      disabled={options.length === 0}
    >
      <SelectTrigger className={cn("w-[100px] border-none shadow-none focus-visible:ring-0 focus-visible:border-hy-blue", className)}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      {options.length > 0 && <SelectContent className="h-[200px] overflow-auto">
        {options.map((option) => (
          <SelectItem 
            key={option.value} 
            value={option.value} 
            className="rounded-none" 
            onMouseDown={(e) => {
              // 기본 동작 방지
              e.preventDefault();
            }}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>}
    </Select>
  );
};

export default FontSelector;