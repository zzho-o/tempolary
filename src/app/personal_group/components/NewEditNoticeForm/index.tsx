"use client";

import { CreatePersonalGroupNoticeDto, PersonalGroupNoticeDetailDto } from "@/api/personal_group/dto/personal_group.dto";
import { FileAttachIcon } from "@/common/icons";
import ActionButton from "@/components/ActionButton/ActionButton";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import LxpEditor from "@/components/editor/editor";
import { PageLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { FormItem } from "@/components/form";
import FileUploadInput from "@/components/customUi/input/FileUploadInput";
import { useRouter } from "next/navigation";
import { use, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { personalGroupAPI } from "@/api/personal_group/api";
import { toast } from "sonner";

/**
 * 퍼스널 그룹 공지사항 생성 요청 Zod 스키마
 */
const createPersonalGroupNoticeSchema = z.object({
  title: z.string().min(1, "제목을 입력해주세요").max(100, "제목은 100자 이하여야 합니다"),
  content: z.string().min(1, "내용을 입력해주세요"),
  allowComment: z.boolean(),
  pinned: z.boolean(),
  fileKeys: z.array(z.string()),
});

const breadcrumbItems = [{ label: "공지사항 등록", isCurrentPage: true }];

interface NewEditNoticeFormProps {
  params: Promise<{
    personalGroupId: string;
    noticeId?: string;
  }>;
  personalGroupNoticeDetail?: PersonalGroupNoticeDetailDto;
}

export default function NewEditNoticeForm({ params, personalGroupNoticeDetail }: NewEditNoticeFormProps) {
  const router = useRouter();
  const { personalGroupId, noticeId } = use(params);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<CreatePersonalGroupNoticeDto>({
    resolver: zodResolver(createPersonalGroupNoticeSchema),
    defaultValues: {
      title: "",
      content: "",
      allowComment: true,
      pinned: false,
      fileKeys: [],
    },
  });

  // personalGroupNoticeDetail이 변경될 때 폼 리셋
  useEffect(() => {
    if (personalGroupNoticeDetail) {
      reset({
        title: personalGroupNoticeDetail.title,
        content: personalGroupNoticeDetail.content,
        allowComment: personalGroupNoticeDetail.allowComment,
        pinned: personalGroupNoticeDetail.pinned,
        fileKeys: personalGroupNoticeDetail.files?.map((file) => file.fileKey) || [],
      });
      // LxpEditor의 content 설정
      setValue("content", personalGroupNoticeDetail.content);
    }
  }, [personalGroupNoticeDetail, reset, setValue]);

  const watchedAllowComment = watch("allowComment");
  const watchedPinned = watch("pinned");

  // 폼 상태 변경 감지를 위한 useEffect 추가
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "pinned" || name === "allowComment") {
        // pinned나 allowComment가 변경될 때 로그 출력 (디버깅용)
      }
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  // Personal Group 공지사항 생성 mutation
  const { mutate: createPersonalGroupNotice, isPending: isCreatePending } = useMutation({
    mutationFn: (data: CreatePersonalGroupNoticeDto) => personalGroupAPI.createPersonalGroupNotice(Number(personalGroupId), data),
    onSuccess: () => {
      toast.success("공지사항이 성공적으로 생성되었습니다.");
      // 성공 후 목록 페이지로 이동
      router.push(`/personal_group/${personalGroupId}`);
      queryClient.invalidateQueries({ queryKey: ["personalGroup", personalGroupId] });
    },
    onError: (error) => {
      console.error("공지사항 생성 실패:", error);
      toast.error("공지사항 생성에 실패했습니다.");
    },
  });

  // Personal Group 공지사항 수정 mutation
  const { mutate: updatePersonalGroupNotice, isPending: isUpdatePending } = useMutation({
    mutationFn: (data: CreatePersonalGroupNoticeDto) => personalGroupAPI.updatePersonalGroupNotice(Number(personalGroupId), Number(noticeId), data),
    onSuccess: () => {
      toast.success("공지사항이 성공적으로 수정되었습니다.");
      // 성공 후 목록 페이지로 이동
      router.push(`/personal_group/${personalGroupId}`);
      // 쿼리 인밸리데이션 후 강제 리페치
      queryClient.invalidateQueries({ queryKey: ["personalGroup", personalGroupId] });
      queryClient.refetchQueries({ queryKey: ["personalGroup", personalGroupId] });
    },
    onError: (error) => {
      console.error("공지사항 수정 실패:", error);
      toast.error("공지사항 수정에 실패했습니다.");
    },
  });

  const onSubmit = async (data: CreatePersonalGroupNoticeDto) => {
    if (noticeId) {
      // 수정 페이지인 경우
      updatePersonalGroupNotice(data);
    } else {
      // 생성 페이지인 경우
      createPersonalGroupNotice(data);
    }
  };

  const handleCancel = () => {
    router.push(`/personal_group/${personalGroupId}`);
  };

  return (
    <PageLayout>
      {/* BreadCrumb */}
      <CommonBreadcrumb items={breadcrumbItems} className="mb-5 lg:mb-9" />

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* 제목 입력 */}
        <FormItem label="제목" error={errors.title?.message} className="mb-7">
          <Input
            {...register("title")}
            placeholder="제목을 입력해주세요"
            className="h-10 border border-semantic-line-non-opaque-primary rounded-[8px] placeholder:label2-regular placeholder:text-semantic-label-assistive"
          />
        </FormItem>

        {/* 내용 작성 */}
        <section className="flex flex-col gap-5 pb-7 mb-10 border-b border-semantic-static-gray">
          {/* 텍스트 에디터 */}
          <FormItem label="내용 작성" error={errors.content?.message}>
            <LxpEditor
              key={personalGroupNoticeDetail?.id || "new"}
              content={personalGroupNoticeDetail?.content || ""}
              onChange={(content) => setValue("content", content)}
            />
          </FormItem>

          {/* 설정 컨트롤 영역 */}
          <section className="flex items-center gap-8">
            <span className="label1-reading-bold text-semantic-label-regular">파일</span>
            <div className="flex items-center gap-2 flex-1">
              <FileUploadInput
                value={selectedFiles}
                onChange={(files: File[] | File | null) => {
                  if (files) {
                    const fileArray = Array.isArray(files) ? files : [files];
                    setSelectedFiles(fileArray);
                  } else {
                    setSelectedFiles([]);
                  }
                }}
                placeholder="파일을 첨부해주세요"
                fileType="all"
                pageType="personal-group"
                autoUpload={true}
                onUploadSuccess={(uploadedFiles) => {
                  // 실제 fileKeys로 업데이트
                  const realFileKeys = uploadedFiles.map((file) => file.key);
                  setValue("fileKeys", realFileKeys);
                }}
                onUploadError={(error) => {
                  console.error("파일 업로드 실패:", error);
                }}
              />
              <ActionButton>
                <FileAttachIcon />
              </ActionButton>
            </div>
          </section>

          <div className="flex items-center gap-7">
            <span className="label1-reading-bold text-semantic-label-regular">설정</span>
            <div className="label1-normal-medium text-semantic-label-neutral flex flex-col gap-2 items-center lg:flex-row lg:gap-3">
              <span>댓글 허용</span>
              <Switch checked={watchedAllowComment} onCheckedChange={(checked) => setValue("allowComment", checked)} />
            </div>
            <div className="label1-normal-medium text-semantic-label-neutral flex flex-col gap-2 items-center lg:flex-row lg:gap-3">
              <span>상단 고정</span>
              <Switch
                checked={watchedPinned}
                onCheckedChange={(checked) => {
                  setValue("pinned", checked);
                }}
              />
            </div>
          </div>
        </section>

        {/* 버튼 영역 */}
        <div className="flex flex-col gap-[8px] justify-center mb-[91px] *:flex-1 lg:flex-row lg:*:flex-none lg:*:w-[200px]">
          <Button type="button" size="medium" variant="solid_grey" onClick={handleCancel} disabled={isCreatePending || isUpdatePending}>
            취소
          </Button>
          <Button type="submit" size="medium" variant="solid" disabled={isCreatePending || isUpdatePending}>
            {noticeId ? "저장" : "생성"}
          </Button>
        </div>
      </form>
    </PageLayout>
  );
}
