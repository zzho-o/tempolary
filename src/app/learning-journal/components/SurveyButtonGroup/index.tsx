import { cn } from "@/lib/utils";
import { Controller, useFormContext } from "react-hook-form";

interface SurveyButtonGroupProps {
  name: string; // form field name
  options: {
    value: string;
  }[];
  defaultValue?: string;
}

export const SurveyButtonGroup = ({
  name,
  options,
  defaultValue,
}: SurveyButtonGroupProps) => {
  const { control } = useFormContext();

  // 버튼 텍스트 렌더링
  const renderText = (value: string) => {
    if (value === "1") return "전혀";
    if (value === "3") return "보통";
    if (value === "5") return "매우";
  };

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field: { value, onChange } }) => (
        <div className="flex gap-2">
          {options.map((option) => (
            <div
              key={option.value}
              className="flex flex-col items-center gap-2"
            >
              <button
                key={option.value}
                type="button"
                onClick={() => onChange(option.value)}
                className={cn(
                  "size-9 bg-white rounded-[8px] border border-hy-blue-gray cursor-pointer hover:bg-hy-blue-gray",
                  value === option.value &&
                    "bg-hy-blue hover:bg-hy-blue/90 text-white border-none"
                )}
              >
                {option.value}
              </button>
              <span className="caption1-medium text-semantic-label-neutral">
                {renderText(option.value)}
              </span>
            </div>
          ))}
        </div>
      )}
    />
  );
};
