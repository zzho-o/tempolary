"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { tokenManager } from "@/lib/tokenManager";
import { apiRole } from "@/api/auth/roleApi";
import { PermissionResource, PermissionAction } from "@/api/auth/dto/role";
import { toast } from "sonner";
import { menuList } from "@/common/const/menu";

export interface PermissionGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  requiredAction?: PermissionAction;
  redirectTo?: string;
}

export const PermissionGuard: React.FC<PermissionGuardProps> = ({ 
  children, 
  fallback, 
  requiredAction = PermissionAction.READ,
  redirectTo = "/"
}) => {
  const router = useRouter();
  const pathname = usePathname();

  const requiredResource = menuList.find(menu => menu.path !== "/" && pathname.startsWith(menu.path || "-1"));
  const [isChecking, setIsChecking] = useState(true);
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    const checkPermission = async () => {
      try {
        if (!requiredResource?.resource) {
          setHasPermission(true);
          return;
        }

        // 토큰 매니저로 인증 상태 확인
        const hasValidToken = tokenManager.isAuthenticated();
        
        if (!hasValidToken) {
          // 토큰이 없거나 만료된 경우 로그인 페이지로 리다이렉트
          router.push("/auth/signin");
          return;
        }

        // role 정보 가져오기
        const role = tokenManager.getRole();
        if (!role) {
          console.error("Role 정보를 찾을 수 없습니다.");
          router.push(redirectTo);
          return;
        }

        // 권한 정보 가져오기
        const rolePermissions = await apiRole.getRolePermissionsByRoleId(role);
        
        // 필요한 권한이 있는지 확인
        const permission = rolePermissions.permissionList[requiredResource?.resource as PermissionResource];
        const hasAccess = permission && permission[requiredAction];
        
        if (!hasAccess) {
          toast.error(`권한이 없습니다.`);
          router.push(redirectTo);
          return;
        }

        setHasPermission(true);
      } catch {
        router.push(redirectTo);
      } finally {
        setIsChecking(false);
      }
    };

    checkPermission();
  }, [router, requiredResource, requiredAction, redirectTo]);

  // 로딩 중일 때 표시할 컴포넌트
  if (isChecking) {
    return fallback || (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="text-gray-600">권한 확인 중...</p>
        </div>
      </div>
    );
  }

  // 권한이 없는 경우 null 반환 (리다이렉트가 실행됨)
  if (!hasPermission) {
    return null;
  }

  // 권한이 있는 경우 자식 컴포넌트 렌더링
  return <>{children}</>;
};

export default PermissionGuard;
