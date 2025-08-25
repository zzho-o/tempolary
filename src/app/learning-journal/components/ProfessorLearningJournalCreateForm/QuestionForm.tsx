"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";
import { DeleteCircleIcon } from "@/common/icons";

interface QuestionFormProps {
  index: number;
  onRemove: () => void;
  canRemove: boolean;
}

export default function QuestionForm({
  index,
  onRemove,
  canRemove,
}: QuestionFormProps) {
  const { control } = useFormContext();

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-2">
        <span className="label1-reading-bold lg:hidden">
          Question {index + 1}
        </span>
        <span className="label1-reading-bold hidden lg:block">
          Q{index + 1}.
        </span>
        {canRemove && <DeleteCircleIcon onClick={onRemove} />}
      </div>
      <div className="flex flex-col gap-2">
        <Controller
          name={`questionItems.${index}.questionType`}
          control={control}
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger
                className="w-full px-[14px] py-2 data-[placeholder]:text-semantic-label-assistive label2-regular"
                size="sm"
              >
                <SelectValue
                  placeholder="구분 선택"
                  className="label2-regular"
                />
              </SelectTrigger>
              <SelectContent className="*:label1-normal-medium z-100">
                <SelectItem value="LONG_TEXT">장문형(300자 미만)</SelectItem>
                <SelectItem value="SHORT_TEXT">단문형(50자 미만)</SelectItem>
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
          name={`questionItems.${index}.question`}
          control={control}
          render={({ field, fieldState }) => (
            <Input
              {...field}
              type="text"
              placeholder="질문을 입력해주세요"
              className={cn(
                "label2-regular placeholder:text-semantic-label-assistive lg:flex-1",
                fieldState.error &&
                  "border-semantic-negative focus:border-semantic-negative"
              )}
              aria-invalid={!!fieldState.error}
            />
          )}
        />
      </div>
    </div>
  );
}
