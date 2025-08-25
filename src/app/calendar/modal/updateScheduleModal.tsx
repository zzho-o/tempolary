import { CommonModal } from "@/components/modal";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarResDto,
  CreateScheduleReqDto,
  ScheduleType,
} from "@/api/calendar";
import { FormItem } from "@/components/form";
import { Input } from "@/components/ui/input";
import { LxpDateTimePicker, LxpSelect } from "@/components";
import { DatePicker } from "@/components/customUi/datePicker/datePicker";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { calendarApi } from "@/api/calendar";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useEffect } from "react";

const selectOptions = [
  { label: "Individual", value: ScheduleType.INDIVIDUAL },
];

interface UpdateScheduleModalProps {
  setIsOpen: (isOpen: boolean) => void;
  open: boolean;
  event: CalendarResDto;
}

const UpdateScheduleModal = ({
  setIsOpen,
  open,
  event,
}: UpdateScheduleModalProps) => {
  const queryClient = useQueryClient();
  const { mutate: updateSchedule } = useMutation({
    mutationFn: (data: CreateScheduleReqDto) =>
      calendarApi.updateSchedule(event?.id ?? "", data),
    onSuccess: (data) => {
      if (data.success) {
        reset();
        queryClient.invalidateQueries({ queryKey: ["calendar"] });
        setIsOpen(false);
        toast.success("일정이 수정되었습니다.");
      } else {
        toast.error(data.message);
      }
    },
    onError: () => {
      toast.error("일정 수정에 실패했습니다.");
    },
  });

  // 일정 삭제
  const { mutate: deleteSchedule } = useMutation({
    mutationFn: (id: string) => calendarApi.deleteSchedule(id),
    onSuccess: (data) => {
      if (data.success) {
        toast.success("일정이 삭제되었습니다.");
        queryClient.invalidateQueries({ queryKey: ["calendar"] });
        setIsOpen(false);
      } else {
        toast.error(data.message);
      }
    },
    onError: () => {
      toast.error("일정 삭제에 실패했습니다.");
    },
  });

  const schema = z.object({
    title: z.string().min(1, { message: "제목을 입력해주세요" }),
    desc: z.string(),
    start: z.date({ message: "시작 시간을 입력해주세요" }),
    end: z.date({ message: "종료 시간을 입력해주세요" }),
    isAllDay: z.boolean(),
    scheduleType: z.enum(ScheduleType, { message: "구분을 선택해주세요" }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
    watch,
    reset,
  } = useForm<CreateScheduleReqDto>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: event?.title ?? "",
      desc: event?.desc ?? "",
      start: event?.start ?? new Date(),
      end: event?.end ?? new Date(),
      isAllDay: event?.isAllDay ?? false,
      scheduleType: event?.type ?? ScheduleType.INDIVIDUAL,
    },
  });

  useEffect(() => {
    if (event) {
      reset({
        title: event.title,
        desc: event.desc,
        start: event.start,
        end: event.end,
        isAllDay: event.isAllDay,
        scheduleType: event.type,
      });
    }
  }, [event, reset]);

  const onSubmit = (data: CreateScheduleReqDto) => {
    if (
      ((data.isAllDay && data.start > data.end) ||
        (!data.isAllDay && data.start >= data.end))
    ) {
      toast.error("시작 시간이 종료 시간보다 늦습니다.");
      return;
    }
    if (!event?.id) {
      toast.error("일정이 존재하지 않습니다.");
      return;
    }
    
    updateSchedule({
      ...data,
      start: data.isAllDay
        ? new Date(data.start.setHours(0, 0, 0, 0))
        : new Date(data.start),
      end: data.isAllDay
        ? new Date(data.end.setHours(23, 59, 59, 999))
        : new Date(data.end),
    });
  };

  const handleDelete = () => {
    if (!event?.id) {
      toast.error("일정이 존재하지 않습니다.");
      return;
    }
    if (event.type === ScheduleType.INDIVIDUAL) {
      deleteSchedule(event.id);
    } else {
      toast.warning("삭제 할 수 없는 일정입니다.");
    }
  };

  const isAllDay = watch("isAllDay");
  return (
    <CommonModal
      open={open}
      onOpenChange={() => {
        reset();
        setIsOpen(false);
      }}
      title="Calendar 수정"
      action={
        <div className="flex flex-row gap-[8px] w-full">
          <Button onClick={handleDelete} variant="outline" className="flex-1">
            삭제
          </Button>
          <Button
            onClick={handleSubmit(onSubmit)}
            variant="solid"
            className="flex-1"
          >
            수정
          </Button>
        </div>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-[8px]"
      >
        <FormItem label="제목" required error={errors.title?.message}>
          <Input
            {...register("title")}
            aria-invalid={errors.title ? "true" : "false"}
          />
        </FormItem>
        <FormItem label="구분" required error={errors.scheduleType?.message}>
          <LxpSelect
            options={selectOptions}
            onChange={(value) =>
              setValue("scheduleType", value as ScheduleType)
            }
            zIndex={100}
            error={errors.scheduleType?.message}
            value={watch("scheduleType")}
            disabled={true}
          />
        </FormItem>
        <FormItem
          label="일자 및 시간"
          labelPostContent={
            <div className="flex flex-row items-center gap-[8px]">
              <Checkbox
                checked={watch("isAllDay")}
                {...register("isAllDay")}
                onCheckedChange={(checked) => {
                  setValue("isAllDay", checked === true);
                }}
              />
              <span className="label2-medium">ALL DAY</span>
            </div>
          }
          required
          error={errors.start?.message || errors.end?.message}
        >
          <div className="flex flex-col items-center gap-[18px]">
            { !!!isAllDay ? (
              <LxpDateTimePicker
                date={watch("start")}
                setDate={(action) => {
                  const current = getValues("start");
                  const next =
                    typeof action === "function" ? action(current) : action;
                  setValue("start", next);
                }}
                error={errors.start?.message}
              />
            ) : (
              <DatePicker
                onSelect={(date) => setValue("start", date ?? new Date())}
                className="flex-1 w-full"
                error={errors.start?.message}
                defaultDate={getValues("start")}
                id="update-start-date-picker"
              />
            )}
            <div className="flex flex-row gap-[8px] w-full">
              {!!!isAllDay ? (
                <LxpDateTimePicker
                  date={watch("end")}
                  setDate={(action) => {
                    const current = getValues("end");
                    const next =
                      typeof action === "function" ? action(current) : action;
                    setValue("end", next);
                  }}
                  error={errors.end?.message}
                />
              ) : (
                <DatePicker
                  onSelect={(date) => setValue("end", date ?? new Date())}
                  className="flex-1 w-full"
                  error={errors.end?.message}
                  defaultDate={getValues("end")}
                  id="update-end-date-picker"
                />
              )}
            </div>
          </div>
        </FormItem>
        <FormItem label="설명" error={errors.desc?.message}>
          <Textarea
            {...register("desc")}
            aria-invalid={errors.desc ? "true" : "false"}
          />
        </FormItem>
      </form>
    </CommonModal>
  );
};

export default UpdateScheduleModal;
