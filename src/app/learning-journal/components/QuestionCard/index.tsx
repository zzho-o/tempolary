import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { QuestionCardProps } from "./questionCard.types";
import { SurveyButtonGroup } from "../SurveyButtonGroup";
import { Controller, useFormContext } from "react-hook-form";
import FileUploadInput, {
  FileUploadInputRef,
} from "@/components/customUi/input/FileUploadInput";
import { FileAttachIcon } from "@/common/icons/common";
import ActionButton from "@/components/ActionButton/ActionButton";
import { useRef } from "react";

const selectOptions = [
  { value: "1" },
  { value: "2" },
  { value: "3" },
  { value: "4" },
  { value: "5" },
];

export default function QuestionCard({
  questionNumber,
  question,
  questionType,
  answer,
  files,
  onFileUploadSuccess,
}: QuestionCardProps) {
  const { control } = useFormContext();
  const videoInputRef = useRef<FileUploadInputRef>(null);
  const imageInputRef = useRef<FileUploadInputRef>(null);

  // questionType에 따라 다른 컴포넌트 렌더링
  const renderInput = () => {
    switch (questionType) {
      case "LONG_TEXT":
      case "SHORT_TEXT":
        return (
          <Controller
            name={`question${questionNumber}`}
            control={control}
            render={({ field: { value, onChange } }) => (
              <div className="relative">
                <Textarea
                  className={cn(
                    "resize-none label2-regular placeholder:text-semantic-label-assistive",
                    questionType === "LONG_TEXT"
                      ? "min-h-[200px]"
                      : "min-h-[100px]"
                  )}
                  placeholder="상세 내용을 입력해주세요"
                  value={value}
                  onChange={onChange}
                  defaultValue={answer}
                />
                <div className="flex absolute label2-regular text-semantic-label-assistive bottom-4 right-3">
                  <span>{value?.length}</span>
                  <span>/300</span>
                </div>
              </div>
            )}
          />
        );
      case "EVALUATION_SCORE":
        return (
          <SurveyButtonGroup
            name={`question${questionNumber}`}
            options={selectOptions}
            defaultValue={answer}
          />
        );
      case "VIDEO":
        return (
          <Controller
            name={`question${questionNumber}`}
            control={control}
            render={({ field: { value, onChange } }) => (
              <div className="flex items-center justify-between gap-2">
                <FileUploadInput
                  ref={videoInputRef}
                  value={value}
                  onChange={onChange}
                  placeholder="+ Attach Video"
                  fileType="video"
                  defaultFiles={
                    files && files.length > 0
                      ? files.map((file) => file.name).join(", ")
                      : undefined
                  }
                  autoUpload={true}
                  onUploadSuccess={(uploadedFiles) => {
                    console.log("비디오 업로드 성공:", uploadedFiles);
                    // 업로드된 파일의 key 값들을 부모 컴포넌트로 전달
                    const keys = uploadedFiles.map((file) => file.key);
                    onFileUploadSuccess?.(keys);
                    // 파일 업로드 완료 후에도 폼 value는 유지 (FileUploadInput에서 파일명 표시)
                  }}
                  onUploadError={(error) => {
                    console.error("비디오 업로드 실패:", error);
                    // 에러 처리 로직
                  }}
                />
                <ActionButton
                  onClick={() => videoInputRef.current?.openFileDialog()}
                >
                  <FileAttachIcon />
                </ActionButton>
              </div>
            )}
          />
        );
      case "FILE_OR_IMAGE":
        return (
          <Controller
            name={`question${questionNumber}`}
            control={control}
            render={({ field: { value, onChange } }) => (
              <div className="flex items-center justify-between gap-2">
                <FileUploadInput
                  ref={imageInputRef}
                  value={value}
                  onChange={onChange}
                  placeholder="+ Attach Files"
                  fileType="image"
                  defaultFiles={
                    files && files.length > 0
                      ? files.map((file) => file.name).join(", ")
                      : undefined
                  }
                  autoUpload={true}
                  onUploadSuccess={(uploadedFiles) => {
                    console.log("이미지 업로드 성공:", uploadedFiles);
                    // 업로드된 파일의 key 값들을 부모 컴포넌트로 전달
                    const keys = uploadedFiles.map((file) => file.key);
                    onFileUploadSuccess?.(keys);
                    // 파일 업로드 완료 후에도 폼 value는 유지 (FileUploadInput에서 파일명 표시)
                  }}
                  onUploadError={(error) => {
                    console.error("이미지 업로드 실패:", error);
                    // 에러 처리 로직
                  }}
                />
              </div>
            )}
          />
        );
      default:
        return null;
    }
  };

  return (
    <article>
      <h3 className="body1-reading-medium text-hy-blue mb-1">
        Question {questionNumber}
      </h3>
      <h4 className="body1-reading-medium text-semantic-label-ragular mb-4">
        {question}
      </h4>
      {renderInput()}
    </article>
  );
}
