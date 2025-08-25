"use client";

import { apiAuth, OauthRoleResDto } from "@/api/auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { SelectRoleModal } from "./selectRoleModal";
import { useAuthStore } from "@/stores/useStore";

const OAuthPage = () => {
  const searchParams = useSearchParams();
  const code = searchParams.get("code");
  const router = useRouter();
  const hasProcessed = useRef(false);
  const [open, setOpen] = useState(false);
  const { loginOAuth } = useAuthStore();
  const [roleData, setRoleData] = useState<OauthRoleResDto[]>([]);

  const { mutate: postAuthOAuth } = useMutation({
    mutationFn: ({ code, roleId }: { code: string; roleId: string }) =>
      apiAuth.postAuthOAuth(code, roleId),
    onSuccess: (data) => {
      console.log(data);
      loginOAuth(data);
      router.push("/");
    },
    onError: (error) => {
      toast.error(error.message);
      router.push("/auth/signin");
    },
    retry: false,
  });

  const { mutate: getOauthRole } = useMutation({
    mutationFn: (code: string) => apiAuth.getOauthRole(code),
    onSuccess: (data) => {
      if (data.length === 0) {
        toast.error("권한이 없습니다.");
        router.push("/auth/signin");
      } else if (data.length === 1 && code) {
        postAuthOAuth({ code, roleId: data[0].roleId });
      } else {
        console.log(data);
        setRoleData(data);
        setOpen(true);
      }
      hasProcessed.current = false;
      return data;
    },
    onError: (error) => {
      toast.error(error.message);
      router.push("/auth/signin");
    },
  });

  useEffect(() => {
    console.log(code);
    if (code && code !== "" && code !== null && !hasProcessed.current) {
      hasProcessed.current = true;
      getOauthRole(code);
    }
  }, [code]);

  const handleSelectRole = (role: OauthRoleResDto) => {
    if (code) {
      postAuthOAuth({ code, roleId: role.roleId });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full mx-4">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <h2 className="text-xl font-semibold text-gray-800">인증 확인 중</h2>
          <p className="text-gray-600 text-center">
            로그인 상태를 확인하고 있습니다...
          </p>
        </div>
      </div>
      <SelectRoleModal
        open={open}
        onOpenChange={setOpen}
        roles={roleData || []}
        onSelectRole={handleSelectRole}
      />
    </div>
  );
};

export default OAuthPage;
