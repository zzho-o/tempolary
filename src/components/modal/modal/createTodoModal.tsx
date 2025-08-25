
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormItem } from "@/components/form";
import { Input } from "@/components/ui/input";
import { TimePicker } from "@/components";
import { DatePicker } from "@/components/customUi/datePicker/datePicker";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CreateTodoReqDto } from "@/api/todo/dto/todo.dto";
import { todoApi } from "@/api/todo/todoApi";
import { CommonModal } from "../commonModal";

interface CreateTodoModalProps {
  setIsOpen: (isOpen: boolean) => void;
  open: boolean;
  needDate?: boolean;
}

export const CreateTodoModal = ({ setIsOpen, open, needDate = true }: CreateTodoModalProps) => {
  const queryClient = useQueryClient();
  const { mutate: createTodo } = useMutation({
    mutationFn: todoApi.createTodo,
    onSuccess: (data) => {
      if (data.success) {
        reset();
        queryClient.invalidateQueries({ queryKey: ["todoList"] });
        setIsOpen(false);
        toast.success("일정이 생성되었습니다.");
      } else {
        toast.error(data.message);
      }
    },
    onError: () => {
      toast.error("일정 생성에 실패했습니다.");
    },
  });

  const schema = z.object({
    title: z.string().min(1, { message: "제목을 입력해주세요" }),
    description: z.string(),
    dueDate: z.date({ message: "시작 시간을 입력해주세요" }).optional(),
    isAllDay: z.boolean(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
    watch,
    reset,
  } = useForm<CreateTodoReqDto>(
    {
      resolver: zodResolver(schema),
      defaultValues: {
        title: "",
        description: "",
        dueDate: needDate ? new Date() : undefined,
        isAllDay: false,
      },
    });

  const onSubmit = (data: CreateTodoReqDto) => {
    console.log(data);
    createTodo({
      ...data,
      dueDate: needDate ? data.isAllDay ? new Date(data.dueDate?.setHours(0, 0, 0, 0) ?? new Date()) : new Date(data.dueDate ?? new Date()) : undefined,
    });
  }

  const isAllDay = watch("isAllDay");
  return (
    <CommonModal
      open={open}
      onOpenChange={() => {
        reset();
        setIsOpen(false);
      }}
      title="Todo 생성"
      action={
        <Button onClick={handleSubmit(onSubmit)} variant="solid" className="w-full">
          <span>
            생성
          </span>
        </Button>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[8px]">
        <FormItem
          label="제목"
          required
          error={errors.title?.message}
        >
          <Input {...register("title")} aria-invalid={errors.title ? "true" : "false"} />
        </FormItem>
        {needDate && <FormItem
          label="일자 및 시간"
          labelPostContent={
            <div className="flex flex-row items-center gap-[8px]"

            >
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
          error={errors.dueDate?.message}
        >
          <div className="flex flex-col items-center gap-[18px]">
            <div className="flex flex-row gap-[8px] w-full">
              <DatePicker
                onSelect={(date) => setValue("dueDate", date ?? new Date())}
                className="flex-1"
                error={errors.dueDate?.message}
                defaultDate={getValues("dueDate")}
              />
              {
                !isAllDay && (
                  <TimePicker className="w-[142px]"
                    onChange={(time) => {
                      const date = new Date(watch("dueDate") ?? new Date());
                      date.setHours(Number(time.split(":")[0]));
                      date.setMinutes(Number(time.split(":")[1]));
                      setValue("dueDate", date);
                    }}
                  />
                )
              }
            </div>
          </div>
        </FormItem>}
        <FormItem
          label="설명"
          error={errors.description?.message}
        >
          <Textarea
            {...register("description")}
            aria-invalid={errors.description ? "true" : "false"}
          />
        </FormItem>
      </form>
    </CommonModal>
  )
}