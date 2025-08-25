"use client";

import { FileAttachIcon } from "@/common/icons";
import ActionButton from "@/components/ActionButton/ActionButton";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import LxpEditor from "@/components/editor/editor";
import { PageLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useRef, useState } from "react";

const breadcrumbItems = [{ label: "공지사항 등록", isCurrentPage: true }];

export default function NewNoticePage() {
  const [imageName, setImageName] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageName(file.name);
    }
  };

  return (
    <PageLayout>
      {/* BreadCrumb */}
      <CommonBreadcrumb items={breadcrumbItems} className="mb-5 lg:mb-9" />

      {/* 제목 입력 */}
      <div className="flex flex-col gap-2 mb-7">
        <span className="label1-reading-bold text-semantic-label-regular">제목</span>
        <Input
          placeholder="제목을 입력해주세요"
          className="h-10 border border-semantic-line-non-opaque-primary rounded-[8px] placeholder:label2-regular placeholder:text-semantic-label-assistive"
        />
      </div>

      {/* 내용 작성 */}
      <section className="flex flex-col gap-5 pb-7 mb-10 border-b border-semantic-static-gray">
        {/* 텍스트 에디터 */}
        <div className="flex flex-col gap-2">
          <span className="label1-reading-bold text-semantic-label-regular">내용 작성</span>
          <LxpEditor />
        </div>

        {/* 설정 컨트롤 영역 */}
        <section className="flex items-center gap-8">
          <span className="label1-reading-bold text-semantic-label-regular">파일</span>
          <div className="flex items-center gap-2 flex-1 cursor-pointer" onClick={handleUploadClick}>
            <Input value={imageName} placeholder="파일을 첨부해주세요" className="h-[40px] w-full" readOnly disabled />
            <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} />
            <ActionButton>
              <FileAttachIcon />
            </ActionButton>
          </div>
        </section>
        <div className="flex items-center gap-7">
          <span className="label1-reading-bold text-semantic-label-regular">설정</span>
          <div className="label1-normal-medium text-semantic-label-neutral flex flex-col gap-2 items-center lg:flex-row lg:gap-3">
            <span>댓글 허용</span>
            <Switch />
          </div>
          <div className="label1-normal-medium text-semantic-label-neutral flex flex-col gap-2 items-center lg:flex-row lg:gap-3">
            <span>상단 고정</span>
            <Switch />
          </div>
        </div>
      </section>

      {/* 버튼 영역 */}
      <div className="flex flex-col gap-[8px] justify-center mb-[91px] *:flex-1 lg:flex-row lg:*:flex-none lg:*:w-[200px]">
        <Button size="medium" variant="solid_grey">
          취소
        </Button>
        <Button size="medium" variant="solid">
          생성
        </Button>
      </div>
    </PageLayout>
  );
}
