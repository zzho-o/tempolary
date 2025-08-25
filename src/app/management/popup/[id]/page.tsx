'use client';

import CommonBreadcrumb from "@/components/CommonBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useEffect, useRef, useState } from "react";
import { CheckboxGroup } from "../components/checkboxGroup";
import { DateRangePicker } from "@/components/customUi/datePicker/dateRangePicker";
import LxpEditor from "@/components/editor/editor";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { popupApi, PopupCloseType, PopupCreateReqDto, PopupOpenType, PopupType } from "@/api/popup";
import axios from "axios";
import { DateRange } from "react-day-picker";
import { useParams } from "next/navigation";
import { DeleteIcon } from "@/common/icons";
import { toast } from "sonner";
import { CommonModal } from "@/components/modal";
import { PageLayout } from "@/components/layout";

const UpdatePopupPage = () => {
  const { id } = useParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<PopupCreateReqDto>({
    title: "",
    content: undefined,
    openType: PopupOpenType.ALWAYS,
    closeType: PopupCloseType.ONE_DAY,
    type: PopupType.IMAGE,
  });
  const [imageFiles, setImageFiles] = useState<string | undefined>(undefined);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  // api
  const queryClient = useQueryClient();
  const { data: popupDetail } = useQuery({
    queryKey: ['popupDetail', id],
    queryFn: () => popupApi.getPopupDetail(id as string),
  });
  // 수정
  const { mutateAsync: updatePopup } = useMutation({
    mutationFn: (props: PopupCreateReqDto) => popupApi.updatePopup(id as string, props),
    onSuccess: (data) => {
      if (data.id) {
        queryClient.invalidateQueries({ queryKey: ['popupDetail', id] });
        history.back();
      }
    }
  });

  // 삭제
  const { mutateAsync: deletePopup } = useMutation({
    mutationFn: () => popupApi.deletePopup(id as string),
  });

  useEffect(() => {
    if (popupDetail) {
      setForm(prev => ({ ...prev, ...popupDetail, fileKey: popupDetail.file?.fileKey }));
      setImageFiles(popupDetail.file?.fileUrl);
    }
  }, [popupDetail]);

  const { mutateAsync: getPreSignedUrl } = useMutation({
    mutationFn: (props: { filename: string, contentType: string }) => popupApi.getPreSignedUrl(props.filename, props.contentType),
  });

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, title: e.target.value }));
  };

  const handlePublicationTypeChange = (value: string) => {
    setForm(prev => ({ ...prev, openType: value as PopupOpenType }));
  };

  const handleCloseTypeChange = (value: string) => {
    setForm(prev => ({ ...prev, closeType: value as PopupCloseType }));
  };

  const handleContentTypeChange = (value: string) => {
    setForm(prev => ({ ...prev, type: value as PopupType }));
  };

  const handleSubmit = () => {
    updatePopup(form);
  };

  const handleDelete = async () => {
    const res = await deletePopup();
    if (res.success) {
      toast.success("삭제 완료");
      history.back();
    } else {
      toast.error("삭제 실패");
    }
  };

  const handleImageUploadToS3 = async (file: File) => {
    const res = await getPreSignedUrl({ filename: file.name, contentType: file.type })
    const url = decodeURIComponent(res.preSignedUrl)
    if (res.preSignedUrl) {
      const response = await axios.put<{ status: number }>(url, file, {
        headers: {
          "Content-Type": file.type,
          "x-amz-acl": "public-read"
        },
      })

      if (response.status === 200) {
        return res
      }
      else {
        toast.error("이미지 업로드 실패");
        return Promise.reject()
      }
    }
    return Promise.reject()
  }

  const handleEditorChange = (content: string) => {
    setForm(prev => ({ ...prev, content: content }));
  }

  const handleDateRangeChange = (date: DateRange | undefined) => {
    setForm(prev => ({ ...prev, startDate: date?.from, endDate: date?.to }));
  }

  const handleImageUploadClick = () => {
    fileInputRef.current?.click();
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files?.[0];
    let fileKeys: string = "";
    let fileUrls: string = "";
    if (files) {
      const res = await handleImageUploadToS3(files);
      if (res) {
        fileKeys = res.key
        fileUrls = res.url
      }
    }
    setForm(prev => ({
      ...prev,
      fileKey: fileKeys
    }));
    setImageFiles(fileUrls);
  }

  const handleImageDelete = () => {
    setForm(prev => ({
      ...prev,
      fileKeys: undefined
    }));
    setImageFiles(undefined);
  }
  const breadcrumbItems = [
    { label: '관리', href: '/management' },
    { label: '팝업관리', href: '/management/popup' },
    { label: '팝업수정', isCurrentPage: true },
  ];

  const publicationTypeOptions = [
    {
      label: "기간 설정", value: PopupOpenType.PERIOD,
      children: <DateRangePicker
        onSelect={handleDateRangeChange}
        defaultDate={form.startDate && form.endDate ? { from: new Date(form.startDate), to: new Date(form.endDate) } : undefined}
      />
    },
    { label: "상시 게시", value: PopupOpenType.ALWAYS },
    { label: "비공개", value: PopupOpenType.NEVER },
  ];

  const closeTypeOptions = [
    { label: "오늘 하루 보지 않기", value: PopupCloseType.ONE_DAY },
    { label: "다시 열지 않음", value: PopupCloseType.FOREVER },
    { label: "설정 안함", value: PopupCloseType.NONE },
  ];

  const contentTypeOptions = [
    { label: "텍스트 에디터", value: PopupType.EDITOR },
    { label: "이미지 첨부", value: PopupType.IMAGE },
  ];

  if (!popupDetail) {
    return;
  }

  return (
    <PageLayout>
      {/* 헤더 */}
      <div className="flex w-full items-center gap-3 mb-[20px] lg:mb-12">
        <CommonBreadcrumb items={breadcrumbItems} />
      </div>

      <div className="w-full">
        {/* 제목 입력 */}
        <div>
          <label className="text-[#171719] text-sm font-semibold block mb-[8px]">제목</label>
          <Input
            placeholder="제목을 입력해주세요"
            value={form.title}
            onChange={handleTitleChange}
          />
        </div>

        {/* 구분선 */}
        <Separator className="my-[24px]" />

        {/* 팝업 설정 */}
        <div className="flex flex-col gap-[12px]">
          <CheckboxGroup
            label="팝업 공개 설정"
            checked={form.openType}
            options={publicationTypeOptions}
            onChange={handlePublicationTypeChange}
          />
          <CheckboxGroup
            label="팝업 닫기 설정"
            checked={form.closeType}
            options={closeTypeOptions}
            onChange={handleCloseTypeChange}
          />
          <CheckboxGroup
            label="팝업 작성 방식"
            checked={form.type}
            options={contentTypeOptions}
            onChange={handleContentTypeChange}
          />
        </div>

        {/* 텍스트 에디터 */}
        {form.type === PopupType.EDITOR && (
          <div className="mb-12">
            <label className="text-[#171719] text-sm font-semibold mb-2 block">텍스트 에디터</label>
            <LxpEditor
              onImageUpload={handleImageUploadToS3}
              onChange={handleEditorChange}
              content={form.content || ""}
            />
          </div>
        )}

        {/* 이미지 첨부 */}
        {form.type === PopupType.IMAGE && (
          <div className="mb-12">
            <label className="text-[#171719] text-sm font-semibold mb-2 block">이미지 첨부</label>
            <div className="border border-[#DBDCDF] rounded-lg min-h-[400px] p-3 flex items-center justify-center relative">
              {imageFiles && <DeleteIcon className="absolute top-2 right-2 w-4 h-4 cursor-pointer" onClick={handleImageDelete} />}
              <div className="text-center">
                <div className="flex flex-wrap gap-2">
                  {
                    imageFiles ? (
                      <div className="flex flex-wrap gap-2">
                        <div key={imageFiles}>
                          <img src={imageFiles} alt="image" />
                        </div>
                      </div>
                    )
                      :
                      (
                        <div className="flex flex-col items-center justify-center">
                          <p className="text-[#46474C] text-sm mb-2">이미지를 드래그하여 업로드하거나</p>
                          <Button variant="outline" className="h-9" onClick={handleImageUploadClick}>
                            파일 선택
                          </Button>
                        </div>
                      )
                  }
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 버튼 */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-2">
          <Button
            variant="outline"
            className="w-full lg:w-[200px] h-10 text-[#46474CAD] bg-[#F1F1F3] border-0"
            onClick={() => setIsDeleteModalOpen(true)}
          >
            삭제
          </Button>
          <Button
            className="w-full lg:w-[200px] h-10 bg-[#0626A9]"
            onClick={handleSubmit}
          >
            수정
          </Button>
        </div>
      </div>

      {/* 파일 업로드 */}
      <input type="file" accept="image/*" hidden ref={fileInputRef} onChange={handleImageUpload} />
      <CommonModal
        title={"삭제 하시겠습니까?"}
        action={<Button variant="outline" className="h-10 text-[#46474CAD] bg-[#F1F1F3] border-0" onClick={handleDelete}>삭제</Button>}
        open={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
      >
        <></>
      </CommonModal>
    </PageLayout>
  );
};

export default UpdatePopupPage;