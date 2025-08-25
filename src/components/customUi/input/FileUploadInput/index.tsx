import { useRef, forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { toast } from "sonner";

export interface FileUploadInputRef {
  openFileDialog: () => void;
}

export interface FileUploadInputProps {
  value: File[] | File | null;
  onChange: (files: File[] | File | null) => void;
  placeholder: string;
  fileType: "image" | "video" | "all";
  pageType?: "learning-journal" | "personal-group";
  defaultFiles?: string;
  onUploadSuccess?: (uploadedFiles: Array<{ url: string; key: string }>) => void;
  onUploadError?: (error: string) => void;
  autoUpload?: boolean;
}

export default forwardRef<FileUploadInputRef, FileUploadInputProps>(function FileUploadInput(
  { value, onChange, placeholder, fileType, pageType = "learning-journal", defaultFiles, onUploadSuccess, onUploadError, autoUpload = true },
  ref,
) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFileNames, setUploadedFileNames] = useState<string[]>([]);

  useImperativeHandle(ref, () => ({
    openFileDialog: () => {
      fileInputRef.current?.click();
    },
  }));

  // 파일이 변경되면 자동으로 업로드
  useEffect(() => {
    if (autoUpload && value) {
      handleAutoUpload();
    }
  }, [value, autoUpload]);

  const handleAutoUpload = async () => {
    if (!value) return;

    setIsUploading(true);
    try {
      let uploadedFiles: Array<{ url: string; key: string }> = [];

      if (fileType === "image") {
        // 이미지는 여러 파일
        const files = Array.isArray(value) ? value : [value];
        if (files.length === 0) return;

        if (pageType === "personal-group") {
          // personal group용 업로드 함수
          const { uploadMultipleFilesToPersonalGroup } = await import("@/common/utils/getPresignedUrl");
          uploadedFiles = await uploadMultipleFilesToPersonalGroup(files);
        } else {
          // learning journal용 업로드 함수
          const { uploadMultipleFilesToS3 } = await import("@/common/utils/getPresignedUrl");
          uploadedFiles = await uploadMultipleFilesToS3(files);
        }

        // 업로드된 파일명들을 저장
        setUploadedFileNames(files.map((f) => f.name));
      } else if (fileType === "video") {
        // 비디오는 단일 파일
        const file = Array.isArray(value) ? value[0] : value;
        if (!file) return;

        if (pageType === "personal-group") {
          // personal group용 업로드 함수
          const { uploadFileToPersonalGroup } = await import("@/common/utils/getPresignedUrl");
          const result = await uploadFileToPersonalGroup(file);
          uploadedFiles = [result];
        } else {
          // learning journal용 업로드 함수
          const { uploadFileToS3 } = await import("@/common/utils/getPresignedUrl");
          const result = await uploadFileToS3(file);
          uploadedFiles = [result];
        }

        // 업로드된 파일명을 저장
        setUploadedFileNames([file.name]);
      } else if (fileType === "all") {
        // all은 모든 파일, 무제한 개수
        const files = Array.isArray(value) ? value : [value];
        if (files.length === 0) return;

        if (pageType === "personal-group") {
          // personal group용 업로드 함수
          const { uploadMultipleFilesToPersonalGroup } = await import("@/common/utils/getPresignedUrl");
          uploadedFiles = await uploadMultipleFilesToPersonalGroup(files);
        } else {
          // learning journal용 업로드 함수
          const { uploadMultipleFilesToS3 } = await import("@/common/utils/getPresignedUrl");
          uploadedFiles = await uploadMultipleFilesToS3(files);
        }

        // 업로드된 파일명들을 저장
        setUploadedFileNames(files.map((f) => f.name));
      }

      // uploadedFiles가 비어있지 않은 경우에만 onUploadSuccess 호출
      if (uploadedFiles.length > 0) {
        onUploadSuccess?.(uploadedFiles);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "파일 업로드에 실패했습니다.";
      onUploadError?.(errorMessage);
    } finally {
      setIsUploading(false);
    }
  };

  const renderFileName = () => {
    // 업로드 완료된 파일명이 있으면 그것을 우선 표시
    if (uploadedFileNames.length > 0) {
      return uploadedFileNames.length > 1 ? uploadedFileNames.join(", ") : uploadedFileNames[0];
    }

    if (!value) {
      return defaultFiles || placeholder;
    }

    // 파일이 선택되었지만 아직 업로드되지 않은 경우 파일명 표시
    if (fileType === "image" || fileType === "all") {
      // image와 all은 항상 배열
      const files = Array.isArray(value) ? value : [value];
      if (files.length === 0) {
        return placeholder;
      }
      return files.length > 1 ? files.map((file) => file.name).join(", ") : files[0].name;
    }

    if (fileType === "video") {
      // video는 단일 파일
      const file = Array.isArray(value) ? value[0] : value;
      return file ? file.name : placeholder;
    }

    return placeholder;
  };

  const getAcceptType = () => {
    switch (fileType) {
      case "image":
        return "image/*";
      case "video":
        return "video/*";
      case "all":
        return "*/*";
      default:
        return "image/*";
    }
  };

  const getMaxFiles = () => {
    switch (fileType) {
      case "image":
        return 2;
      case "video":
        return 1;
      case "all":
        return undefined; // 무제한
      default:
        return 2;
    }
  };

  return (
    <div className="flex flex-1">
      <input
        ref={fileInputRef}
        type="file"
        multiple={fileType !== "video"}
        accept={getAcceptType()}
        className="hidden"
        onChange={(e) => {
          const fileList = e.target.files;
          if (fileList && fileList.length > 0) {
            const files = Array.from(fileList);
            const maxFiles = getMaxFiles();

            // 파일 개수 제한 체크
            if (maxFiles && files.length > maxFiles) {
              if (fileType === "image") {
                toast.error("이미지는 최대 2개까지 업로드 가능합니다.");
              } else if (fileType === "video") {
                toast.error("비디오는 1개만 업로드 가능합니다.");
              }
              return;
            }

            // 비디오는 단일 파일만
            if (fileType === "video") {
              onChange(files[0]);
            } else {
              // 이미지와 all은 배열
              onChange(files);
            }
          } else {
            onChange(null);
          }
        }}
      />
      <div
        onClick={() => !isUploading && fileInputRef.current?.click()}
        className={`flex items-center w-full h-[40px] px-[14px] border border-[#DBDCDF] rounded-[8px] bg-white cursor-pointer hover:bg-gray-50 ${
          isUploading ? "opacity-50 cursor-not-allowed" : ""
        }`}>
        <span className="label2-regular text-semantic-label-assistive">{renderFileName()}</span>
        {isUploading && (
          <div className="ml-2">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-[#0066FF] border-t-transparent"></div>
          </div>
        )}
      </div>
    </div>
  );
});
