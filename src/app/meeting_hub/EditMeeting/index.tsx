import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useModalStore } from "@/stores/useStore";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { CommonModal } from "@/components/modal";
import { CreateMeetingHubDto, MeetingHubDetailDto, MeetingHubType } from "@/api/meeting_hub/dto/meeting_hub.dto";
import { meetingHubAPI } from "@/api/meeting_hub/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Resolver, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormItem } from "@/components/form";
import {  LxpDateTimePicker } from "@/components";
import { InviteesInput } from "@/components/inviteesInput/inviteesInput";
import { toast } from "sonner";
import OnlineTypeSelector from "../NewMeetingHubModal/OnlineTypeSelector";
import { useEffect } from "react";

const EditMeetingModal = () => {
  const { modalType, closeModal, modalData, openModal } = useModalStore();
  const meetingHubDetail = modalData as MeetingHubDetailDto;
  const isOpen = modalType === "editMeeting" && !!meetingHubDetail;
  const queryClient = useQueryClient();
  const schema = zodResolver(z.object({
    type: z.enum(["ONLINE", "OFFLINE"]),
    title: z.string().min(1, "제목을 입력해주세요"),
    content: z.string().min(1, "내용을 입력해주세요"),
    place: z.string().optional(),
    startDate: z.date().refine((date) => date >= new Date(), "시작 일자는 오늘 이후여야 합니다."),
    endDate: z.date().refine((date) => date >= new Date(), "종료 일자는 오늘 이후여야 합니다."),
    zoomPassword: z.string().optional(),
    isZoomApproved: z.boolean(),
    isZoomLogin: z.boolean(),
    isZoomPasswordUsed: z.boolean().default(true),
    participantIds: z.array(z.string()).optional(),
  }));

  const { register, handleSubmit, setValue, getValues, watch, formState: { errors }, reset, setError, setFocus } = useForm<CreateMeetingHubDto>({
    resolver: schema as Resolver<CreateMeetingHubDto>,
    defaultValues: {
      type: meetingHubDetail?.type,
      title: meetingHubDetail?.title,
      content: meetingHubDetail?.content,
      place: undefined,
      startDate: new Date(meetingHubDetail?.startDate),
      endDate: new Date(meetingHubDetail?.endDate),
      zoomPassword: undefined,
      isZoomApproved: meetingHubDetail?.isZoomApproved,
      isZoomLogin: meetingHubDetail?.isZoomLogin,
      isZoomPasswordUsed: meetingHubDetail?.zoomPassword ? true : false,
      participantIds: meetingHubDetail?.invitedParticipants?.map((participant) => participant.id),
    }
  });

  useEffect(() => {
    if (meetingHubDetail) {
      reset({
        ...meetingHubDetail,
        place: meetingHubDetail?.place === null ? undefined : meetingHubDetail?.place,
        startDate: new Date(meetingHubDetail?.startDate),
        endDate: new Date(meetingHubDetail?.endDate),
        isZoomPasswordUsed: meetingHubDetail?.zoomPassword ? true : false,
      });
    }
  }, [meetingHubDetail, reset]);

  const { mutate: updateMeetingHub, isPending } = useMutation({
    mutationKey: ["updateMeetingHub", meetingHubDetail?.id],
    mutationFn: (meetingHub: CreateMeetingHubDto) => meetingHubAPI.updateMeetingHub(meetingHubDetail?.id, meetingHub),
    onSuccess: (data) => {
      if (data.success) {
        queryClient.invalidateQueries({ queryKey: ["meetingHubs"] });
        toast.success("Meeting 수정 완료");
        reset();
        closeModal();
      }
      else {
        toast.error("Meeting 수정 실패");
      }
    },
    onError: (error) => {
      toast.error("Meeting 수정 실패: " + error.message);
    }
  });

  const onSubmit = (data: CreateMeetingHubDto) => {
    if (data.startDate > data.endDate) {
      setError("endDate", { message: "종료 일자는 시작 일자보다 이후여야 합니다." });
      setFocus("endDate");
      return;
    }
    updateMeetingHub({
      ...data,
      participantIds: [...(data.participantIds || []),
      ...(meetingHubDetail?.invitedParticipants?.map((participant) => participant.id) || [])].filter((id) => id !== undefined),
    });
  };

  return (
    <CommonModal title={"Meeting 수정"} open={isOpen} onOpenChange={(open) => {
      if (!open) {
        reset();
        closeModal();
      }
    }}
      action={
        <div className="flex flex-row gap-[8px] w-full">
          <Button
            className="flex-1"
            variant="solid_grey"
            size="medium"
            onClick={() => {
              openModal("deleteMeeting", meetingHubDetail);
            }}
          >
            삭제
          </Button>
          <Button
            className="flex-1"
            variant="solid"
            size="medium"
            disabled={isPending}
            onClick={handleSubmit(onSubmit, (errors) => {
              console.log(errors);
            })}
          >
            수정
          </Button>
        </div>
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
            variant={"outline_gray"}
            autoFocus={false}
          />
        </FormItem>
        <FormItem label="구분" error={errors.type?.message}>
          <OnlineTypeSelector
            setIsOnline={(val) => {
              setValue("type", val as MeetingHubType);
            }}
            disable
          />
        </FormItem>
        <FormItem label="일자 및 시간" error={errors.startDate?.message || errors.endDate?.message}>
          <div className="flex flex-col gap-[15px] items-center">
            <LxpDateTimePicker
              date={watch("startDate")}
              setDate={(action) => {
                const current = getValues("startDate");
                const next = typeof action === "function" ? action(current) : action;
                setValue("startDate", next);
              }}
            />
            <div className="h-[2px] bg-black w-[15px]" />
            <LxpDateTimePicker
              date={watch("endDate")}
              setDate={(action) => {
                const current = getValues("endDate");
                const next = typeof action === "function" ? action(current) : action;
                setValue("endDate", next);
              }}
            />
          </div>
        </FormItem>
        <FormItem label="Attendance" error={errors.participantIds?.message}>
          <InviteesInput
            onChange={(invitees) => {
              setValue("participantIds", invitees.map((invitee) => invitee.id));
            }}
            prevInvitees={meetingHubDetail?.invitedParticipants}
          />
        </FormItem>
        {
          watch("type") === "OFFLINE" && (
            <FormItem label="장소" error={errors.place?.message} >
              <Input
                {...register("place")}
                placeholder="장소를 입력해주세요"
                variant={"outline_gray"}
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
                <div className="flex items-center gap-[8px] h-[30px]">
                  <Checkbox
                    checked={watch("isZoomPasswordUsed")}
                    disabled
                    id="passcode"
                  />
                  <Label htmlFor="passcode" className="w-[100px]">
                    Passcode
                  </Label>
                  <span>{watch("zoomPassword")}</span>
                </div>
                <div className="flex items-center gap-[8px] h-[30px]">
                  <Checkbox
                    checked={watch("isZoomApproved")}
                    onCheckedChange={(checked) => {
                      setValue("isZoomApproved", checked === true);
                    }}
                    id="waiting-room"
                    disabled
                  />
                  <Label htmlFor="waiting-room">Waiting room</Label>
                </div>
                <div className="flex items-center gap-[8px] h-[30px]">
                  <Checkbox
                    checked={watch("isZoomLogin")}
                    onCheckedChange={(checked) => {
                      setValue("isZoomLogin", checked === true);
                    }}
                    id="auth-only"
                    disabled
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

export default EditMeetingModal;
