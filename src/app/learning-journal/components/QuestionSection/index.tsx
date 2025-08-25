"use client";

import { Input } from "@/components/ui/input";
import { Controller, useFormContext } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { DeleteCircleIcon } from "@/common/icons";

interface QuestionSectionProps {
  order: number;
  questionType: string;
  question: string;
  index: number;
  onRemove?: (index: number) => void;
  canRemove?: boolean;
}

export default function QuestionSection({
  order,
  questionType,
  question,
  index,
  onRemove,
  canRemove = true,
}: QuestionSectionProps) {
  const { control, setValue } = useFormContext();

  // questionType과 question이 변경될 때 폼 값 업데이트
  useEffect(() => {
    setValue(`items.${index}.questionType`, questionType);
    setValue(`items.${index}.question`, question);
  }, [questionType, question, index, setValue]);

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-2">
        <span className="label1-reading-bold lg:hidden">Question {order}</span>
        <span className="label1-reading-bold hidden lg:block">Q{order}.</span>
        {canRemove && onRemove && (
          <DeleteCircleIcon
            onClick={() => onRemove(index)}
            className="cursor-pointer"
          />
        )}
      </div>
      <section className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-5">
        <div className="lg:flex-1 relative z-10">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-5">
            <Controller
              name={`items.${index}.questionType`}
              control={control}
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  value={field.value || questionType}
                >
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
              name={`items.${index}.question`}
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  type="text"
                  placeholder="질문을 입력해주세요"
                  value={field.value || question}
                  className={cn(
                    "label2-regular placeholder:text-semantic-label-assistive lg:flex-1"
                  )}
                />
              )}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
