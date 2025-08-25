"use client";

import { Input } from "@/components/ui/input";
import { FormSectionProps } from "./FormSection.types";
import { DateRangePicker } from "@/components/customUi/datePicker/dateRangePicker";
import { Button } from "@/components/ui/button";
import { Controller, useFormContext } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export default function FormSection({
  title,
  inputType,
  name,
  error,
}: FormSectionProps) {
  const { control, setValue, getValues } = useFormContext();

  const renderInput = () => {
    switch (inputType) {
      case "text":
        return (
          <Controller
            name={name || "title"}
            control={control}
            render={({ field, fieldState }) => (
              <Input
                {...field}
                variant="outline_gray"
                placeholder="제목을 입력해주세요"
                className={cn(
                  "placeholder:text-semantic-label-assistive placeholder:label2-regular label1-normal-medium",
                  error &&
                    "border-semantic-negative focus:border-semantic-negative"
                )}
                aria-invalid={!!fieldState.error || !!error}
              />
            )}
          />
        );
      case "date":
        return (
          <DateRangePicker
            placeholder="기간을 선택해주세요"
            className="w-full"
            onSelect={(dateRange) => {
              if (dateRange?.from && dateRange?.to) {
                // startDate와 endDate를 각각 설정
                const startDate = dateRange.from;
                const endDate = dateRange.to;

                // startDate 설정
                const startYear = startDate.getFullYear();
                const startMonth = String(startDate.getMonth() + 1).padStart(
                  2,
                  "0"
                );
                const startDay = String(startDate.getDate()).padStart(2, "0");
                const startDateString = `${startYear}-${startMonth}-${startDay}`;

                // endDate 설정
                const endYear = endDate.getFullYear();
                const endMonth = String(endDate.getMonth() + 1).padStart(
                  2,
                  "0"
                );
                const endDay = String(endDate.getDate()).padStart(2, "0");
                const endDateString = `${endYear}-${endMonth}-${endDay}`;

                // 폼 값 업데이트
                setValue("startDate", startDateString);
                setValue("endDate", endDateString);
              }
            }}
            defaultDate={(() => {
              const startDate = getValues("startDate");
              const endDate = getValues("endDate");
              if (startDate && endDate) {
                return {
                  from: new Date(startDate + "T00:00:00"),
                  to: new Date(endDate + "T00:00:00"),
                };
              }
              return undefined;
            })()}
          />
        );
      case "evaluation":
        return (
          <Controller
            name={name || "evaluationType"}
            control={control}
            render={({ field }) => (
              <div className="flex gap-2 *:flex-1 *:px-[14px] *:py-[7px]">
                <Button
                  type="button"
                  variant="outline"
                  className={cn(
                    "border lg:w-[156px]",
                    field.value === "PASS_OR_NONPASS"
                      ? "bg-hy-blue-gray border-hy-blue text-hy-blue"
                      : "bg-white border-hy-menu-light-gray text-hy-menu-light-gray"
                  )}
                  onClick={() => field.onChange("PASS_OR_NONPASS")}
                >
                  Pass or Nonpass
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className={cn(
                    "border lg:w-[156px]",
                    field.value === "NONE"
                      ? "bg-hy-blue-gray border-hy-blue text-hy-blue"
                      : "bg-white border-hy-menu-light-gray text-hy-menu-light-gray"
                  )}
                  onClick={() => field.onChange("NONE")}
                >
                  No Evaluation
                </Button>
              </div>
            )}
          />
        );

      case "question":
        return (
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-5">
            <Controller
              name={`${name || "question"}.questionType`}
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger
                    className="w-full lg:w-[270px] px-[14px] py-2 data-[placeholder]:text-semantic-label-assistive label2-regular"
                    size="sm"
                  >
                    <SelectValue
                      placeholder="구분 선택"
                      className="label2-regular"
                    />
                  </SelectTrigger>
                  <SelectContent className="*:label1-normal-medium z-100">
                    <SelectItem value="LONG_TEXT">
                      장문형(300자 미만)
                    </SelectItem>
                    <SelectItem value="SHORT_TEXT">
                      단문형(50자 미만)
                    </SelectItem>
                    <SelectItem value="EVALUATION_SCORE">Evaluation</SelectItem>
                    <SelectItem value="FILE_OR_IMAGE">
                      파일/이미지 첨부(최대 2개)
                    </SelectItem>
                    <SelectItem value="VIDEO">비디오 첨부</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            <Controller
              name={`${name || "question"}.question`}
              control={control}
              render={({ field, fieldState }) => (
                <Input
                  {...field}
                  type="text"
                  placeholder="질문을 입력해주세요"
                  className={cn(
                    "label2-regular placeholder:text-semantic-label-assistive lg:flex-1",
                    error &&
                      "border-semantic-negative focus:border-semantic-negative"
                  )}
                  aria-invalid={!!fieldState.error || !!error}
                />
              )}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section
      className={cn(
        "flex flex-col gap-2",
        (inputType === "date" || inputType === "evaluation") &&
          "lg:flex-row lg:items-center lg:gap-6",
        inputType === "question" && "lg:flex-row lg:items-center lg:gap-5"
      )}
    >
      <h3 className="label1-reading-bold text-semantic-label-ragular">
        {inputType === "question" ? (
          <>
            <span className="lg:hidden">{title}</span>
            <span className="hidden lg:inline">
              Q{title.match(/\d+/)?.[0] || "?"}.
            </span>
          </>
        ) : (
          title
        )}
      </h3>
      <div
        className={cn(inputType === "question" && "lg:flex-1", "relative z-10")}
      >
        {renderInput()}
      </div>
    </section>
  );
}
