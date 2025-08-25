import { apiRole } from "@/api/auth/roleApi";
import { AddUserReqDto, userApi } from "@/api/user";
import { LxpSelect } from "@/components";
import { CommonModal } from "@/components/modal";
import { FormItem } from "@/components/form/formItem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface AddUserModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const AddUserModal = ({
  isOpen,
  setIsOpen,
}: AddUserModalProps) => {
  const queryClient = useQueryClient();
  // role data
  const { data: roleData } = useQuery({
    queryKey: ['roles'],
    queryFn: () => apiRole.getRole(),
    select: (data) => data.map((role) => ({ label: role.name, value: role.id })),
  });

  const { mutate: addUser, isPending } = useMutation({
    mutationFn: (data: AddUserReqDto) => userApi.addUser(data),
    onSuccess: (res) => {
      console.log(res)
      if( res.success ){
        toast.success("사용자 추가 성공");
        reset();
        queryClient.invalidateQueries({ queryKey: ['user'] });
        setIsOpen(false);
      } else {
        console.log(res)
        toast.error(res.message);
      }
    },
    // 디바운스로 더블 클릭 방지
    onError: (error) => {
      console.log(error)
      toast.error("사용자 추가 실패");
    }
  });

  const schema = z.object({
    userId: z.string().min(1, { message: "아이디를 입력해주세요" }),
    password: z.string().min(1, { message: "비밀번호를 입력해주세요" }),
    userName: z.string().min(1, { message: "이름을 입력해주세요" }),
    userEname: z.string().min(1, { message: "영문이름을 입력해주세요" }),
    email: z.string().email({ message: "올바른 이메일 형식이 아닙니다" }),
    userRole: z.string().min(1, { message: "역할을 선택해주세요" }),
    organizationName: z.string().min(1, { message: "조직명을 입력해주세요" }),
    departmentName: z.string().min(1, { message: "부서명을 입력해주세요" }),
  });

  const { register, handleSubmit, formState: { errors }, setValue, reset, setError } = useForm<AddUserReqDto>(
    {
      resolver: zodResolver(schema),
      defaultValues: {
        userId: "",
        password: "",
        userName: "",
        userEname: "",
        email: "",
        userRole: "",
        organizationName: "",
        departmentName: "",
      },
    });

  const onSubmit = (data: AddUserReqDto) => {
    addUser(data);
  };

  const closeModal = (isOpen: boolean) => {
    reset();
    setIsOpen(isOpen);
  }

  return (
    <CommonModal
      title="일반 회원 추가"
      open={isOpen}
      onOpenChange={closeModal}
      action={
        <Button variant="solid" type="submit" className="w-full" onClick={handleSubmit(onSubmit)} disabled={isPending}>
          저장
        </Button>
      }
    >
      <form className="w-full space-y-[4px]">
        <FormItem
          id="userId"
          label="아이디"
          error={errors.userId?.message}
          required
        >
          <Input
            id="userId"
            {...register("userId")}
            placeholder="아이디를 입력해주세요"
            aria-invalid={!!errors.password}
          />
        </FormItem>

        <FormItem
          id="password"
          label="비밀번호"
          error={errors.password?.message}
          required
        >
          <Input
            id="password"
            type="password"
            {...register("password")}
            placeholder="비밀번호를 입력해주세요"
            aria-invalid={!!errors.password}
          />
        </FormItem>

        <FormItem
          id="userName"
          label="이름"
          error={errors.userName?.message}
          required
        >
          <Input
            id="userName"
            {...register("userName")}
            placeholder="이름을 입력해주세요"
            aria-invalid={!!errors.userName}
          />
        </FormItem>

        <FormItem
          id="userEname"
          label="영문이름"
          error={errors.userEname?.message}
          required
        >
          <Input
            id="userEname"
            {...register("userEname")}
            placeholder="영문이름을 입력해주세요"
            aria-invalid={!!errors.userEname}
          />
        </FormItem>

        <FormItem
          id="email"
          label="이메일"
          error={errors.email?.message}
          required
        >
          <Input
            id="email"
            type="email"
            {...register("email", {
              required: "이메일을 입력해주세요",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "올바른 이메일 형식이 아닙니다"
              }
            })}
            placeholder="이메일을 입력해주세요"
            aria-invalid={!!errors.email}
          />
        </FormItem>

        <FormItem
          id="userRole"
          label="역할"
          error={errors.userRole?.message}
          required
        >
          <LxpSelect
            options={roleData}
            placeholder="역할을 선택해주세요"
            zIndex={100} // modal에서 사용할 때는 넣어줘야함.
            onChange={(value) => {
              setValue("userRole", value);
              setError("userRole", { message: "" });
            }}
            error={errors.userRole?.message}
          />
        </FormItem>

        <FormItem
          id="organizationName"
          label="조직명"
          error={errors.organizationName?.message}
          required
        >
          <Input
            id="organizationName"
            {...register("organizationName")}
            placeholder="조직명을 입력해주세요"
            aria-invalid={!!errors.organizationName}
          />
        </FormItem>

        <FormItem
          id="departmentName"
          label="부서명"
          error={errors.departmentName?.message}
          required
        >
          <Input
            id="departmentName"
            {...register("departmentName")}
            placeholder="부서명을 입력해주세요"
            aria-invalid={!!errors.departmentName}
          />
        </FormItem>
      </form>
    </CommonModal>
  );
};
