"use client";
import { useMutation } from "@tanstack/react-query";
import { personalGroupAPI } from "@/api/personal_group/api";
import NoSSR from "@/components/NoSSR";

interface FileDownloadButtonProps {
  fileId: number;
  fileName: string;
}

const FileDownloadButtonContent = ({ fileId, fileName }: FileDownloadButtonProps) => {
  const downloadFileMutation = useMutation({
    mutationFn: ({ fileId, fileName }: { fileId: number; fileName: string }) => personalGroupAPI.downloadPersonalGroupFile(fileId, fileName),
    onSuccess: (data) => {
      // Blob을 파일로 다운로드
      const url = window.URL.createObjectURL(data.blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = data.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    },
    onError: (error) => {
      console.error("파일 다운로드 실패:", error);
      alert("파일 다운로드에 실패했습니다.");
    },
  });

  const handleFileDownload = () => {
    downloadFileMutation.mutate({ fileId, fileName });
  };

  return (
    <article
      className="bg-hy-blue-gray border border-hy-blue text-hy-blue px-4 py-2 rounded-[8px] body1-reading-medium lg:w-fit cursor-pointer"
      onClick={handleFileDownload}>
      {fileName}
    </article>
  );
};

const FileDownloadButton = ({ fileId, fileName }: FileDownloadButtonProps) => {
  return (
    <NoSSR>
      <FileDownloadButtonContent fileId={fileId} fileName={fileName} />
    </NoSSR>
  );
};

export default FileDownloadButton;
