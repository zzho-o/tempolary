"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const router = useRouter();

  const handleGoHome = () => {
    router.push("/");
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 숫자 */}
        <div className="relative mb-8">
          <div className="text-[12rem] lg:text-[16rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 leading-none select-none">
            404
          </div>
          <div className="absolute inset-0 text-[12rem] lg:text-[16rem] font-bold text-blue-100 -z-10 translate-x-2 translate-y-2 leading-none">
            404
          </div>
        </div>

        {/* 메인 메시지 */}
        <div className="mb-8 space-y-4">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 font-pretendard">
            페이지를 찾을 수 없습니다
          </h1>
          <p className="text-lg text-gray-600 font-pretendard leading-relaxed max-w-md mx-auto">
            요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
          </p>
        </div>

        {/* 일러스트레이션 */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 lg:w-40 lg:h-40 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center shadow-lg">
              <svg
                className="w-16 h-16 lg:w-20 lg:h-20 text-blue-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-3-6h.01M12 2L2 7l10 5 10-5-10-5z"
                />
              </svg>
            </div>
            {/* 떠다니는 점들 */}
            <div className="absolute -top-4 -right-4 w-3 h-3 bg-blue-400 rounded-full animate-bounce"></div>
            <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-300"></div>
            <div className="absolute top-8 -left-6 w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-700"></div>
          </div>
        </div>

        {/* 버튼들 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            onClick={handleGoHome}
            className="
              flex items-center justify-center gap-2
              px-8 py-3
              bg-gradient-to-r from-blue-600 to-blue-700
              hover:from-blue-700 hover:to-blue-800
              text-white font-semibold
              rounded-xl
              shadow-lg hover:shadow-xl
              transform hover:scale-105
              transition-all duration-200
              font-pretendard
              text-base
            "
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            홈으로 돌아가기
          </Button>

          <Button
            onClick={handleGoBack}
            variant="outline"
            className="
              flex items-center justify-center gap-2
              px-8 py-3
              border-2 border-gray-300
              hover:border-blue-500 hover:bg-blue-50
              text-gray-700 hover:text-blue-700
              font-semibold
              rounded-xl
              shadow-md hover:shadow-lg
              transform hover:scale-105
              transition-all duration-200
              font-pretendard
              text-base
            "
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            이전 페이지로
          </Button>
        </div>

        {/* 추가 정보 */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 font-pretendard">
            문제가 지속된다면{" "}
            <a
              href="mailto:support@example.com"
              className="text-blue-600 hover:text-blue-800 underline transition-colors"
            >
              고객지원팀
            </a>
            에 문의해 주세요.
          </p>
        </div>
      </div>

      {/* 배경 효과 */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-32 -left-40 w-96 h-96 bg-purple-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-indigo-200 rounded-full opacity-10 animate-pulse delay-500"></div>
      </div>
    </div>
  );
} 