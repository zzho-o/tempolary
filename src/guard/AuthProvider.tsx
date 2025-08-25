"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { tokenManager } from "@/lib/tokenManager";

interface AuthContextType {
  isAuthenticated: boolean;
  isInitializing: boolean;
  checkAuth: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

// 인증이 필요하지 않은 경로들
const PUBLIC_ROUTES = [
  "/auth/signin",
  "/auth",
  "/auth/oauth",
];

// 경로가 공개 경로인지 확인
const isPublicRoute = (pathname: string): boolean => {
  return PUBLIC_ROUTES.some(route => {
    return pathname === route || pathname.startsWith(`${route}/`);
  });
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // 클라이언트에서만 마운트 상태 설정
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const checkAuth = () => {
    const hasValidToken = tokenManager.isAuthenticated();
    setIsAuthenticated(hasValidToken);
    return hasValidToken;
  };

  useEffect(() => {
    // 클라이언트에서만 초기 인증 상태 확인
    if (!isMounted) return;

    const isPublic = isPublicRoute(pathname);
    
    if (isPublic) {
      // 공개 경로는 인증 체크 불필요
      setIsInitializing(false);
      return;
    }

    // 비공개 경로는 인증 체크
    const hasValidToken = checkAuth();
    if (!hasValidToken) {
      tokenManager.clearTokens();
      router.push("/auth/signin");
    } else {
      setIsAuthenticated(true);
    }
    
    setIsInitializing(false);
  }, [pathname, router, isMounted]);

  // 마운트되지 않았거나 공개 경로이거나 이미 초기화가 완료된 경우
  if (!isMounted || isPublicRoute(pathname) || (!isInitializing && isAuthenticated)) {
    return (
      <AuthContext.Provider value={{ isAuthenticated, isInitializing, checkAuth }}>
        {children}
      </AuthContext.Provider>
    );
  }

  // 초기화 중이거나 인증되지 않은 경우
  if (isInitializing) {
    return (
      <AuthContext.Provider value={{ isAuthenticated, isInitializing, checkAuth }}>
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
        </div>
      </AuthContext.Provider>
    );
  }

  // 인증되지 않은 경우 (리다이렉트 중)
  return (
    <AuthContext.Provider value={{ isAuthenticated, isInitializing, checkAuth }}>
      <div className="flex items-center justify-center min-h-screen">
        <p>로그인 페이지로 이동 중...</p>
      </div>
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthProvider; 