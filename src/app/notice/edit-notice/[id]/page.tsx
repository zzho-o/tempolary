"use client";
import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import Margin from "@/components/Margin";
import { Input } from "@/components/ui/input";
import CategorySelect from "../../components/CategorySelect";
import LxpEditor from "@/components/editor/editor";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import CategoryDeleteModal from "../../components/CategoryDeleteModal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CreateNoticeReqDto, noticeAPI } from "@/api/notice";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";
import { uploadImageToS3 } from "@/lib/utils";
import { PageLayout } from "@/components/layout";

const NewNotice = () => {
  const breadcrumbItems = [
    { label: "공지사항", isCurrentPage: false, href: "/notice" },
    { label: "공지사항 수정", isCurrentPage: true }
  ];
  const { id } = useParams();
  const [attachedFiles, setAttachedFiles] = useState<Array<{ name: string; key: string }>>([]);
  const router = useRouter();
  const queryClient = useQueryClient();
  // api
  const { data: noticeData } = useQuery({
    queryKey: ["notice", id],
    queryFn: () => noticeAPI.getNoticeDetail(Number(id)),
    enabled: !!id,
  });
  const { mutate: updateNotice } = useMutation({
    mutationFn: (notice: CreateNoticeReqDto) => noticeAPI.updateNotice(Number(id), notice),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notice", id] });
      toast.success("공지사항 수정 완료");
      router.push("/notice");
    },
    onError: () => {
      toast.error("공지사항 수정 실패");
    },
  });

  const { mutate: deleteNotice } = useMutation({
    mutationFn: () => noticeAPI.deleteNotice(Number(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notice", id] });
      toast.success("공지사항 삭제 완료");
      router.push("/notice");
    },
    onError: () => {
      toast.error("공지사항 삭제 실패");
    },
  });

  const schema = z.object({
    title: z.string().min(1, { message: "제목을 입력해주세요" }),
    content: z.string().min(1, { message: "내용을 입력해주세요" }).optional(),
    categoryId: z.number().min(1, { message: "구분을 선택해주세요" }),
    pinned: z.boolean(),
    allowComment: z.boolean(),
    fileKeys: z.array(z.string()),
  });

  const {
    register,
    setValue,
    watch,
    handleSubmit: handleSubmitForm,
    setError,
    formState: { errors },
  } = useForm<CreateNoticeReqDto>(
    {
      resolver: zodResolver(schema),
      defaultValues: {
        title: noticeData?.title || "",
        content: noticeData?.content || "",
        categoryId: noticeData?.categoryId || 0,
        pinned: noticeData?.pinned || false,
        allowComment: noticeData?.allowComment || false,
        fileKeys: noticeData?.files.map((file) => file.fileKey) || [],
      },
    });

  useEffect(() => {
    if (noticeData) {
      setValue("title", noticeData.title);
      setValue("content", noticeData.content);
      setValue("categoryId", noticeData.categoryId);
      setValue("pinned", noticeData.pinned);
      setValue("allowComment", noticeData.allowComment);
      setValue("fileKeys", noticeData.files.map((file) => file.fileKey) || []);
      // 기존 파일들을 attachedFiles 상태에 설정
      setAttachedFiles(noticeData.files.map((file) => ({ 
        name: file.fileName, 
        key: file.fileKey 
      })) || []);
    }
  }, [noticeData, setValue]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageUploadToS3 = async (file: File) => {
    return uploadImageToS3(file, noticeAPI.getPreSignedUrl);
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const res = await handleImageUploadToS3(file);
        if (res) {
          setAttachedFiles(prev => [...prev, { name: file.name, key: res.key }]);
          setValue("fileKeys", [...attachedFiles.map(f => f.key), res.key]);
        }
      }
    }
    // 파일 입력 초기화
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveFile = (index: number) => {
    setAttachedFiles(prev => {
      const newFiles = prev.filter((_, i) => i !== index);
      setValue("fileKeys", newFiles.map(f => f.key));
      return newFiles;
    });
  };

  const handleSubmit = (data: CreateNoticeReqDto) => {
    updateNotice(data);
  };

  if (!noticeData) {
    return;
  }

  return (
    <PageLayout>
      <CategoryDeleteModal />
      <CommonBreadcrumb items={breadcrumbItems} />
      <Margin H={36} />
        <div className="flex flex-col lg:flex-row gap-[20px]">
        <div className="flex-1">
          <div className="label1-reading-bold mb-2">
            <span>제목</span>
          </div>
          <Input placeholder="제목을 입력해주세요" className="h-[40px]" {...register("title")} aria-invalid={!!errors.title} />
        </div>
          <div className="flex-1 lg:max-w-[270px]">
          <div className="label1-reading-bold mb-2">
            <span>구분</span>
          </div>
          {/* todo: 구분 추가 */}
          <CategorySelect
            onSelect={(category) => {
              setValue("categoryId", +category.id);
              setError("categoryId", { message: undefined });
            }}
            error={!!errors.categoryId?.message}
            defaultCategory={noticeData?.categoryName}
          />
        </div>
      </div>
      <Margin H={26} />
      <div className="label1-reading-bold mb-2">
        <span>내용 작성</span>
      </div>
      {
        noticeData?.content ? (
          <LxpEditor
            onChange={(content) => {
              setValue("content", content);
            }}
            onImageUpload={handleImageUploadToS3}
            content={noticeData?.content}
          />
        )
          :
          (
            <LxpEditor
              onChange={(content) => {
                setValue("content", content);
              }}
              onImageUpload={handleImageUploadToS3}
              content={""}
            />
          )
      }
      <Margin H={24} />
      <div className="flex items-center">
        <div className="label1-reading-bold w-[34px]">
          <span>파일</span>
        </div>
        <Margin W={24} />
        <div className="w-full">
          <div
            className="flex items-center w-full cursor-pointer gap-2"
            onClick={handleUploadClick}
          >
            <div className="relative flex-1">
              <Input
                placeholder={attachedFiles.length > 0 ? "" : "파일을 첨부해주세요"}
                className={`w-full pr-2 transition-all duration-200 h-[40px]`}
                readOnly
                disabled
                value=""
              />
              {attachedFiles.length > 0 && (
                <div className="absolute inset-0 flex items-center px-1 overflow-x-auto no-scrollbar">
                  <div className="flex gap-2 min-w-0">
                    {attachedFiles.map((file, index) => (
                      <div key={index} className="flex items-center gap-1 border border-semantic-label-alternative bg-semantic-fill-strong rounded-[6px] p-2 pr-[6px] flex-shrink-0">
                        <span className="caption1-medium text-semantic-label-alternative truncate max-w-[300px]">{file.name}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveFile(index);
                          }}
                          className="cursor-pointer flex-shrink-0"
                        >
                          <Image
                            src="/circle_close.svg"
                            alt="close"
                            width={10}
                            height={10}
                            className="w-[16px] h-[16px]"
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <input type="file" ref={fileInputRef} accept="*/*" multiple onChange={handleImageUpload} className="hidden" />
            <Margin W={8} />
            <div className="w-[40px] h-[40px] flex items-center justify-center bg-semantic-fill-normal rounded-[8px] cursor-pointer">
              <Image
                src="/file_icon.svg"
                alt="file"
                width={14}
                height={18}
                className="w-[14px] h-[18px]"
              />
            </div>
          </div>
        </div>
      </div>
      <Margin H={28} />
      <div className="flex items-center">
        <div className="label1-reading-bold w-[26px]">
          <span>설정</span>
        </div>
        <Margin W={32} />
        <div className="label1-reading-medium text-[#636468]">
          <span>댓글 허용</span>
        </div>
        <Margin W={12} />
        <Switch {...register("allowComment")} onCheckedChange={(checked) => setValue("allowComment", checked)} checked={watch("allowComment")} />
        <Margin W={28} />
        <div className="label1-reading-medium text-[#636468]">
          <span>상단 고정</span>
        </div>
        <Margin W={12} />
        <Switch {...register("pinned")} onCheckedChange={(checked) => setValue("pinned", checked)} checked={watch("pinned")} />
      </div>
      <Margin H={28} />
      <div className="w-full h-[1px] bg-[#ecedee]" />
      <Margin H={40} />
      <div className="w-full flex flex-col lg:flex-row items-center gap-[8px] justify-center">
        <Button className="w-full lg:w-[200px]" size="medium" variant="solid_grey" onClick={() => deleteNotice()}>
          삭제
        </Button>
        <Button className="w-full lg:w-[200px]" size="medium" variant="solid" onClick={handleSubmitForm(handleSubmit)}>
          수정
        </Button>
      </div>
      <div className="lg:hidden mb-[130px]" />
    </PageLayout>
  );
};

export default NewNotice;
