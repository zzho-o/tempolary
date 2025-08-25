import { apiRole } from "@/api/auth/roleApi";
import { AddUserReqDto, userApi, UserResDto } from "@/api/user";
import { LxpSelect } from "@/components";
import { CommonModal } from "@/components/modal";
import { FormItem } from "@/components/form/formItem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { toast } from "sonner";

interface EditUserModalProps {
  userId: string;
  userData: UserResDto;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const EditUserModal = ({
  userId,
  userData, // 초기 데이터
  isOpen,
  setIsOpen,
}: EditUserModalProps) => {
  const queryClient = useQueryClient();
  // role data
  const { data: roleData } = useQuery({
    queryKey: ['roles'],
    queryFn: () => apiRole.getRole(),
    select: (data) => data.map((role) => ({ label: role.name, value: role.id })),
  });

  const { mutate: editUser } = useMutation({
    mutationFn: (data: AddUserReqDto) => userApi.updateUser(userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      setIsOpen(false);
    },
  });

  const { mutate: deleteUser } = useMutation({
    mutationFn: () => userApi.deleteUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      setIsOpen(false);
      toast.success("삭제되었습니다.");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  const schema = z.object({
    userId: z.string().min(1, { message: "아이디를 입력해주세요" }),
    password: z.string(),
    passwordCheck: z.string(),
    userName: z.string().min(1, { message: "이름을 입력해주세요" }),
    userEname: z.string().min(1, { message: "영문이름을 입력해주세요" }),
    email: z.string().email({ message: "올바른 이메일 형식이 아닙니다" }),
    userRole: z.string().min(1, { message: "역할을 선택해주세요" }),
    organizationName: z.string().min(1, { message: "조직명을 입력해주세요" }),
    departmentName: z.string().min(1, { message: "부서명을 입력해주세요" }),
  });

  const { register, handleSubmit, formState: { errors }, setValue, setError, getValues, watch } = useForm<AddUserReqDto & { passwordCheck: string }>(
    {
      resolver: zodResolver(schema),
      defaultValues: {
        userId: userData.userId,
        password: "",
        passwordCheck: "",
        userName: userData.userName,
        userEname: userData.userEname,
        email: userData.email,
        userRole: userData.role,
        organizationName: userData.organizationName,
        departmentName: userData.department,
      },
    });

  useEffect(() => {
    if (userData.id !== '') {
      setValue("userId", userData.userId);
      setValue("userName", userData.userName);
      setValue("userEname", userData.userEname);
      setValue("email", userData.email);
      setValue("userRole", roleData?.find((role) => role.label === userData.role)?.value || '');
      setValue("organizationName", userData.organizationName);
      setValue("departmentName", userData.department);
    }
  }, [userData, setValue, roleData]);



  const onSubmit = (data: AddUserReqDto) => {
    if (data.password !== getValues("passwordCheck")) {
      setError("passwordCheck", { message: "비밀번호가 일치하지 않습니다" });
      return;
    }

    editUser(data);
  };

  const closeModal = (isOpen: boolean) => {
    setIsOpen(isOpen);
  }

  const handleDelete = () => {
    if (window.confirm("정말 삭제하시겠습니까?")) {
      deleteUser();
    }
  };

  return (
    <CommonModal
      title="일반 회원 수정"
      open={isOpen}
      onOpenChange={closeModal}
      action={
        <div className="flex w-full gap-2">
          <Button variant="outline" type="button" className="flex-1" onClick={handleDelete}>
            삭제
          </Button>
          <Button variant="solid" type="submit" className="flex-1" onClick={handleSubmit(onSubmit)}>
            수정
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-[4px]">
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
          id="passwordCheck"
          label="비밀번호 확인"
          error={errors.passwordCheck?.message}
        >
          <Input
            id="passwordCheck"
            type="password"
            {...register("passwordCheck")}
            placeholder="비밀번호를 입력해주세요"
            aria-invalid={!!errors.passwordCheck}
          />
        </FormItem>

        <FormItem
          id="userName"
          label="이름"
          error={errors.userName?.message}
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
        >
          <LxpSelect
            options={roleData}
            placeholder="역할을 선택해주세요"
            zIndex={100} // modal에서 사용할 때는 넣어줘야함.
            onChange={(value) => {
              setValue("userRole", value);
              setError("userRole", { message: "" });
            }}
            value={watch("userRole")}
            error={errors.userRole?.message}
          />
        </FormItem>

        <FormItem
          id="organizationName"
          label="조직명"
          error={errors.organizationName?.message}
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
