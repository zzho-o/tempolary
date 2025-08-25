"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { tokenManager } from "@/lib/tokenManager";

export interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ children, fallback }) => {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // 토큰 매니저로 인증 상태 확인
        const hasValidToken = tokenManager.isAuthenticated();
        
        if (!hasValidToken) {
          // 토큰이 없거나 만료된 경우 로그인 페이지로 리다이렉트
          router.push("/auth/signin");
          return;
        }

        // 토큰이 유효한 경우 상태 업데이트
        setIsAuthenticated(true);
      } catch (error) {
        console.error("인증 확인 중 오류:", error);
        router.push("/auth/signin");
      } finally {
        setIsChecking(false);
      }
    };

    checkAuth();
  }, [router]);

  // 로딩 중일 때 표시할 컴포넌트
  if (isChecking) {
    return fallback || (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="text-gray-600">인증 확인 중...</p>
        </div>
      </div>
    );
  }

  // 인증되지 않은 경우 null 반환 (리다이렉트가 실행됨)
  if (!isAuthenticated) {
    return null;
  }

  // 인증된 경우 자식 컴포넌트 렌더링
  return <>{children}</>;
};

export default AuthGuard; 