import { CommonModal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useModalStore } from "@/stores/useStore";
import { useRef, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { FormItem } from "@/components/form";
import { LxpDateTimePicker, LxpSelect } from "@/components";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CreateWebinarDto, WebinarType } from "@/api/webinar/dto";
import { z } from "zod";
import { apiWebinar } from "@/api/webinar/api";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";


const WebinarCreateModal = () => {
  const [thumbnailEnabled, setThumbnailEnabled] = useState(false);
  const { modalType, closeModal } = useModalStore();
  const isOpen = modalType === "createWebinar";

  const [imageName, setImageName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const queryClient = useQueryClient();

  const { mutate: createWebinar, isPending } = useMutation({
    mutationFn: apiWebinar.create,
  });

  const handleUploadClick = () => {
    console.log(fileInputRef.current);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageName(file.name);
    }
  };

  const schema = z.object({
    title: z.string().min(1, { message: "제목을 입력해주세요." }),
    content: z.string().min(1, { message: "내용을 입력해주세요." }),
    participants: z.string().optional(),
    startDate: z.date(),
    endDate: z.date(),
    webinarType: z.enum(["VOD", "LIVE"]),
    isImageFileUsed: z.boolean(),
    fileKey: z.string().optional(),
    panoptoUrl: z.string().optional(),
    isZoomPasswordUsed: z.boolean().optional(),
    zoomPassword: z.string().optional(),
    isZoomApproved: z.boolean().optional(),
    isZoomLogin: z.boolean().optional(),
  });
  const { register, formState: { errors }, watch, setValue, getValues, handleSubmit } = useForm<CreateWebinarDto>({
    resolver: zodResolver(schema),
    defaultValues: {
      webinarType: "VOD",
      startDate: new Date(),
      endDate: new Date(),
      isImageFileUsed: false,
      isZoomPasswordUsed: false,
      isZoomApproved: false,
      isZoomLogin: false,
      zoomPassword: undefined,
    },
  });

  const CheckboxItem = ({ label, checked, onChange, id }: { label: string, checked: boolean, onChange: (checked: boolean) => void, id: string }) => {
    return (
      <div className="flex items-center gap-[8px] h-[30px]">
        <Checkbox
          checked={checked}
          onCheckedChange={onChange}
          id={id}
        />
        <Label htmlFor={id}>{label}</Label>
      </div>
    )
  }

  const AdditionalInfo = () => {
    switch (watch("webinarType")) {
      case "LIVE":
        return (
          <FormItem label="Meeting Security" error={errors.isZoomPasswordUsed?.message || errors.isZoomApproved?.message || errors.isZoomLogin?.message}>
            <div className="flex flex-col w-full gap-[16px] ">
              <CheckboxItem
                label="Passcode"
                checked={watch("isZoomPasswordUsed") ?? false}
                onChange={(checked) => {
                  setValue("isZoomPasswordUsed", checked === true);
                }} id="passcode" />
              <Input
                {...register("zoomPassword")}
                disabled={!watch("isZoomPasswordUsed")}
                variant={"outline_gray"}
              />
            </div>
            <CheckboxItem
              label="Waiting room"
              checked={watch("isZoomApproved") ?? false}
              onChange={(checked) => {
                setValue("isZoomApproved", checked === true);
              }}
              id="waiting-room" />
            <CheckboxItem
              label="Only authenticated users can join : Sign in to Zoom"
              checked={watch("isZoomLogin") ?? false}
              onChange={(checked) => {
                setValue("isZoomLogin", checked === true);
              }}
              id="auth-only" />
          </FormItem >
        )
      case "VOD":
        return (
          <FormItem label="URL" error={errors.panoptoUrl?.message}>
            <Input variant="outline_gray" placeholder="URL을 입력하세요" {...register("panoptoUrl")} />
          </FormItem>
        )
      default:
        return null;
    }
  }

  const onSubmit = (data: CreateWebinarDto) => {
    if (data.webinarType === "VOD" && !data.panoptoUrl) {
      toast.error("VOD 웨비나의 경우 URL이 필요합니다.");
      return;
    }
    console.log(data);
    createWebinar(data, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["webinars"] });
        toast.success("웨비나 생성에 성공했습니다.");
        closeModal();
      },
      onError: (err) => {
        toast.error("웨비나 생성에 실패했습니다.");
        console.error(err);
      }
    });
  }

  return (
    <CommonModal
      title={"Webinar 생성"}
      open={isOpen}
      onOpenChange={closeModal}
      action={
        <Button variant="solid" size="medium" className="w-full" onClick={handleSubmit(onSubmit)}
          disabled={isPending}
        >
          생성
        </Button>
      }
    >
      <div className="flex flex-col mt-[20px] gap-[10px]">
        <FormItem label={<div className="flex items-center gap-[8px]">썸네일 이미지 <Switch checked={thumbnailEnabled} onCheckedChange={setThumbnailEnabled} /></div>}>
          <div className="flex gap-[8px] items-center">
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
            <Input variant="outline_gray" disabled={!thumbnailEnabled} placeholder="이미지를 업로드하세요" value={imageName} readOnly />
            <Button variant="solid_secondary" disabled={!thumbnailEnabled} onClick={handleUploadClick}>업로드</Button>
          </div>
        </FormItem>
        <FormItem label="제목" error={errors.title?.message}>
          <Input variant="outline_gray" placeholder="제목을 입력하세요" {...register("title")} aria-invalid={!!errors.title} />
        </FormItem>
        <FormItem label="구분">
          <LxpSelect
            placeholder="구분을 선택하세요"
            options={[{ label: "VOD", value: "VOD" }, { label: "LIVE", value: "LIVE" }]}
            zIndex={1000}
            value={watch("webinarType")}
            onChange={(value) => {
              setValue("webinarType", value as WebinarType);
            }}
            error={errors.webinarType?.message}
          />
        </FormItem>
        <FormItem label="일자 및 시간" error={errors.startDate?.message || errors.endDate?.message}>
          <div className="flex flex-col gap-[15px] items-center">
            <LxpDateTimePicker
              setDate={(action) => {
                const current = getValues("startDate");
                const next = typeof action === "function" ? action(current) : action;
                setValue("startDate", next);
              }}
              error={errors.startDate?.message}
              date={watch("startDate")}
            />
            <div className="h-[2px] bg-black w-[15px]" />
            <LxpDateTimePicker
              setDate={(action) => {
                const current = getValues("endDate");
                const next = typeof action === "function" ? action(current) : action;
                setValue("endDate", next);
              }}
              error={errors.endDate?.message}
              date={watch("endDate")}
            />
          </div>
        </FormItem>
        <FormItem label="Attendance" error={errors.participants?.message}>
          <Input variant="outline_gray" placeholder="대상을 입력하세요" {...register("participants")} aria-invalid={!!errors.participants} />
        </FormItem>
        <FormItem label="내용" error={errors.content?.message}>
          <Textarea placeholder="내용을 입력하세요" {...register("content")} aria-invalid={!!errors.content} />
        </FormItem>
        <AdditionalInfo />
      </div>
    </CommonModal>
  );
};

export default WebinarCreateModal;
