import { useRef, forwardRef, useImperativeHandle } from "react";
import { toast } from "sonner";

export interface FileUploadInputRef {
  openFileDialog: () => void;
}

export default forwardRef<
  FileUploadInputRef,
  {
    value: File[] | File | null;
    onChange: (files: File[] | File | null) => void;
    placeholder: string;
    fileType: string;
    defaultFiles?: string;
  }
>(function FileUploadInput(
  { value, onChange, placeholder, fileType, defaultFiles },
  ref
) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => ({
    openFileDialog: () => {
      fileInputRef.current?.click();
    },
  }));

  const renderFileName = () => {
    if (!value) {
      return defaultFiles || placeholder;
    }

    if (fileType === "image") {
      // image는 항상 배열
      const files = Array.isArray(value) ? value : [value];
      if (files.length === 0) {
        return placeholder;
      }
      return files.length > 1
        ? files.map((file) => file.name).join(", ")
        : files[0].name;
    }

    if (fileType === "video") {
      // video는 단일 파일
      const file = Array.isArray(value) ? value[0] : value;
      return file ? file.name : placeholder;
    }

    return placeholder;
  };

  return (
    <div className="flex flex-1">
      <input
        ref={fileInputRef}
        type="file"
        multiple={fileType === "image"}
        accept={`${fileType}/*`}
        className="hidden"
        onChange={(e) => {
          const fileList = e.target.files;
          if (fileList && fileList.length > 0) {
            const files = Array.from(fileList);
            // 파일 개수 제한
            if (files.length > 2) {
              toast.error("최대 2개까지 업로드 가능합니다.");
              return;
            }
            // 비디오는 단일 파일만
            if (fileType === "video") {
              onChange(files[0]);
            } else {
              // 이미지는 배열
              onChange(files);
            }
          } else {
            onChange(null);
          }
        }}
      />
      <div
        onClick={() => fileInputRef.current?.click()}
        className="flex items-center w-full h-[40px] px-[14px] border border-[#DBDCDF] rounded-[8px] bg-white cursor-pointer hover:bg-gray-50"
      >
        <span className="label2-regular text-semantic-label-assistive">
          {renderFileName()}
        </span>
      </div>
    </div>
  );
});
