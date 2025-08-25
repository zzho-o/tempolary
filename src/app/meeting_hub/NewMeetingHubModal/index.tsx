import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useModalStore } from "@/stores/useStore";
import { Textarea } from "@/components/ui/textarea";
import OnlineTypeSelector from "./OnlineTypeSelector";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { CommonModal } from "@/components/modal";
import { CreateMeetingHubDto, MeetingHubType } from "@/api/meeting_hub/dto/meeting_hub.dto";
import { meetingHubAPI } from "@/api/meeting_hub/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormItem } from "@/components/form";
import {  LxpDateTimePicker } from "@/components";
import { InviteesInput } from "@/components/inviteesInput/inviteesInput";
import { toast } from "sonner";

const NewMeetingHubModal = () => {
  const { modalType, closeModal } = useModalStore();
  const isOpen = modalType === "createMeeting";
  const queryClient = useQueryClient();


  const schema = zodResolver(z.object({
    type: z.enum(["ONLINE", "OFFLINE"]),
    title: z.string().min(1, "제목을 입력해주세요"),
    content: z.string().min(1, "내용을 입력해주세요"),
    place: z.string().optional(),
    startDate: z.date().refine((date) => date > new Date(), "시작 일자는 오늘 이후여야 합니다."),
    endDate: z.date().refine((date) => date > new Date(), "종료 일자는 오늘 이후여야 합니다."),
    zoomPassword: z.string().optional(),
    isZoomApproved: z.boolean(),
    isZoomLogin: z.boolean(),
    isZoomPasswordUsed: z.boolean(),
    participantIds: z.array(z.string()).optional(),
  }));

  const { register, handleSubmit, setValue, getValues, watch, formState: { errors }, reset, setError, setFocus } = useForm<CreateMeetingHubDto>({
    resolver: schema,
    defaultValues: {
      type: "ONLINE",
      title: "",
      content: "",
      place: undefined,
      startDate: new Date(),
      endDate: new Date(),
      zoomPassword: undefined,
      isZoomApproved: false,
      isZoomLogin: false,
      isZoomPasswordUsed: false,
      participantIds: [],
    }
  });

  const { mutate: createMeetingHub, isPending } = useMutation({
    mutationFn: (meetingHub: CreateMeetingHubDto) => meetingHubAPI.createMeetingHub(meetingHub),
    onSuccess: (data) => {
      if (data.success) {
        queryClient.invalidateQueries({ queryKey: ["meetingHubs"] });
        toast.success("Meeting 생성 완료");
        reset();
        closeModal();
      }
      else {
        toast.error("Meeting 생성 실패");
      }
    },
    onError: (error) => {
      toast.error("Meeting 생성 실패: " + error.message);
    }
  });

  const onSubmit = (data: CreateMeetingHubDto) => {
    if (data.startDate > data.endDate) {
      setError("endDate", { message: "종료 일자는 시작 일자보다 이후여야 합니다." });
      setFocus("endDate");
      return;
    }
    createMeetingHub(data);
  };

  return (
    <CommonModal title={"Meeting 생성"} open={isOpen} onOpenChange={(open) => {
      if (!open) {
        reset();
        closeModal();
      }
    }}
      action={
        <Button
          variant="solid"
          size="medium"
          className="w-full"
          disabled={isPending}
          onClick={handleSubmit(onSubmit, (errors) => {
            console.log(errors);
          })}
        >
          생성
        </Button>
      }
    >
      <div
        className="
            mt-[16px] flex flex-col gap-4
        "
      >
        <FormItem label="제목" error={errors.title?.message}>
          <Input
            {...register("title")}
            placeholder="제목을 입력해주세요"
            aria-invalid={!!errors.title}
            autoFocus={false}
          />
        </FormItem>
        <FormItem label="구분" error={errors.type?.message}>
          <OnlineTypeSelector
            setIsOnline={(val) => {
              setValue("type", val as MeetingHubType);
            }}
          />
        </FormItem>
        <FormItem label="일자 및 시간" error={errors.startDate?.message || errors.endDate?.message}>
          <div className="flex flex-col gap-[15px] items-center">
            <div className="flex flex-row gap-[8px] w-full">
              <LxpDateTimePicker
                date={watch("startDate")}
                setDate={(action) => {
                  const current = getValues("startDate");
                  const next = typeof action === "function" ? action(current) : action;
                  setValue("startDate", next);
                }}
                {...register("startDate")}
                error={errors.startDate?.message}
              />
            </div>
            <div className="h-[2px] bg-black w-[15px]" />
            <div className="flex flex-row gap-[8px] w-full">
              <LxpDateTimePicker
                date={watch("endDate")}
                setDate={(action) => {
                  const current = getValues("endDate");
                  const next = typeof action === "function" ? action(current) : action;
                  setValue("endDate", next);
                }}
                {...register("endDate")}
                error={errors.endDate?.message}
              />
            </div>
          </div>
        </FormItem>
        <FormItem label="Attendance" error={errors.participantIds?.message}>
          <InviteesInput onChange={(invitees) => {
            setValue("participantIds", invitees.map((invitee) => invitee.id));
          }} />
        </FormItem>
        {
          watch("type") === "OFFLINE" && (
            <FormItem label="장소" error={errors.place?.message}>
              <Input
                {...register("place")}
                placeholder="장소를 입력해주세요"
                aria-invalid={!!errors.place}
              />
            </FormItem>
          )
        }
        <FormItem label="내용" error={errors.content?.message}>
          <Textarea
            className="flex resize-none px-[14px] min-h-[160px] py-[12px] justify-between items-center self-stretch rounded-[8px] border border-[#DBDCDF] bg-white"
            {...register("content")}
            placeholder="내용을 입력해주세요"
            aria-invalid={!!errors.content}
          />
        </FormItem>
        {
          watch("type") === "ONLINE" && (
            <FormItem label="Meeting Security" error={errors.isZoomPasswordUsed?.message || errors.isZoomApproved?.message || errors.isZoomLogin?.message}>
              <div className="flex flex-col w-full gap-[16px] ">
                <div className="flex items-center gap-[8px] h-[40px]">
                  <Checkbox
                    checked={watch("isZoomPasswordUsed")}
                    {...register("isZoomPasswordUsed")}
                    onCheckedChange={(checked) => {
                      setValue("isZoomPasswordUsed", checked === true);
                    }}
                    id="passcode"
                  />
                  <Label htmlFor="passcode" className="w-[100px]">
                    Passcode
                  </Label>
                  <Input
                    {...register("zoomPassword")}
                    disabled={!watch("isZoomPasswordUsed")}
                  />
                </div>
                <div className="flex items-center gap-[8px] h-[40px]">
                  <Checkbox
                    checked={watch("isZoomApproved")}
                    onCheckedChange={(checked) => {
                      setValue("isZoomApproved", checked === true);
                    }}
                    id="waiting-room"
                  />
                  <Label htmlFor="waiting-room">Waiting room</Label>
                </div>
                <div className="flex items-center gap-[8px] h-[40px]">
                  <Checkbox
                    checked={watch("isZoomLogin")}
                    onCheckedChange={(checked) => {
                      setValue("isZoomLogin", checked === true);
                    }}
                    id="auth-only"
                  />
                  <Label htmlFor="auth-only">
                    Only authenticated users can join : Sign in to Zoom
                  </Label>
                </div>
              </div>
            </FormItem>
          )
        }
      </div>
    </CommonModal>
  );
};

export default NewMeetingHubModal;
