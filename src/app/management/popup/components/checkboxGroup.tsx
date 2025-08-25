import { Checkbox } from "@/components/ui/checkbox";

interface CheckboxGroupProps {
  label: string;
  checked: string;
  options: {
    label: React.ReactNode;
    value: string;
    children?: React.ReactNode;
    gridCol?: number;
  }[];
  onChange: (value: string) => void;
}
// 모양은 check box지만 radio 형태로 동작함.
export const CheckboxGroup = ({ label, checked, options, onChange }: CheckboxGroupProps) => {
  return (
    <div className="flex lg:items-center lg:gap-6 flex-col lg:flex-row">
      <span className="text-[#171719] text-sm font-semibold">{label}</span>
      <div className="grid grid-cols-2 lg:grid-cols-3 lg:gap-[20px]">
        {options.map((option) => {
          const isChecked = option.value === checked;
          return (
            <div className={`flex items-center gap-2 h-[40px] ${option.gridCol ? `col-span-${option.gridCol}` : ""}`} key={option.value}>
              <Checkbox
                checked={isChecked}
                onCheckedChange={() => onChange(option.value)}
              />
              <span className="text-[#46474C] text-sm">{option.label}</span>
              {isChecked && option.children}
            </div>
          )
        })}
      </div>
    </div>
  );
};