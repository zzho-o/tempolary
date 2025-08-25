"use client";
import { UserMeDto } from "@/api/users/dto";
import { apiWebinar } from "@/api/webinar/api";
import { WebinarDto } from "@/api/webinar/dto";
import { PageLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useModalStore } from "@/stores/useStore";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";
// import { useCookies } from "react-cookie";
import VODWebinar from "./VODWebinar";
import WebinarCard from "./WebinarCard";
import WebinarCreateModal from "./WebinarCreateModal";

// const TARGET = "https://lxp-be.linus.kr/api/v1/saml/panopto/redirect";
// const PANOPTHO_REDIRECTG_URL = "https://apac-3.ap.panopto.com/Panopto/Pages/Home.aspx";
// const PANOPTO_USER_TOKEN_COOKIE = "b42cbb7c8fcadebb52b87f86d1629ffbab9208f7";
// const PANOPTO_REDIRECT_URL_COOKIE = "613c6661c18706c5531037c4e39df981ed480b53";

const Webinar = () => {
  // const [cookies, setCookie] = useCookies<string>();
  // const [log, setLog] = useState<string[]>([]);
  // const push = (m: string) => setLog((l) => [`${new Date().toLocaleTimeString()}  ${String(m)}`, ...l]);
  // console.log(cookies);
  // const setCookies = () => {
  //   // const onLinus = location.hostname.endsWith("linus.kr");
  //   // const isHttps = location.protocol === "https:";
  //   // if (!onLinus) push("⚠️ 현재 호스트가 linus.kr이 아님 → Domain=.linus.kr 쿠키 설정 불가");
  //   // if (!isHttps) push("⚠️ HTTPS가 아님 → Secure 쿠키 저장 불가");

  //   const accessToken = sessionStorage.getItem("access_token");
  //   setCookie(PANOPTO_USER_TOKEN_COOKIE, accessToken, {
  //     path: "/",
  //     domain: ".linus.kr", // ★ 중요
  //     sameSite: "none", // 크로스-오리진 XHR에 필요
  //     secure: true, // HTTPS 필수
  //   });
  //   setCookie(PANOPTO_REDIRECT_URL_COOKIE, PANOPTHO_REDIRECTG_URL, {
  //     path: "/",
  //     domain: ".linus.kr",
  //     sameSite: "none",
  //     secure: true,
  //   });
  // };
  // const callAxios = async () => {
  //   try {
  //     // 숨겨진 iframe을 사용하여 백그라운드에서 요청
  //     const iframe = document.createElement('iframe');
  //     iframe.style.display = 'none';
  //     iframe.style.position = 'absolute';
  //     iframe.style.left = '-9999px';
  //     iframe.style.top = '-9999px';
  //     iframe.src = TARGET;
      
  //     // iframe 로드 완료 후 제거
  //     iframe.onload = () => {
  //       push(`✅ iframe 로드 완료: ${TARGET}`);
  //       setTimeout(() => {
  //         document.body.removeChild(iframe);
  //       }, 1000);
  //     };
      
  //     iframe.onerror = () => {
  //       push(`❌ iframe 로드 실패: ${TARGET}`);
  //       document.body.removeChild(iframe);
  //     };
      
  //     document.body.appendChild(iframe);
  //     push(`🔄 숨겨진 iframe으로 요청 시작: ${TARGET}`);
  //   } catch (e) {
  //     if (e) {
  //       push(`❌ HTTP ${e}`);
  //       push(String(e || ""));
  //     } else {
  //       push(`❌ 네트워크/CORS 에러: ${e}`);
  //     }
  //   }
  // };

  // const openNewTab = () => {
  //   // 탑레벨 네비게이션은 3rd-party 쿠키 제약을 덜 받음
  //   window.open(TARGET, "_blank");
  // };

  const { openModal } = useModalStore();
  const [webinarType, setWebinarType] = useState<"ALL" | "VOD" | "LIVE">("ALL");
  const [webinarDateType, setWebinarDateType] = useState<"UPCOMING" | "PAST">("UPCOMING");

  const [user, setUser] = useState<UserMeDto | null>(null);
  const [page, setPage] = useState<number>(1);
  const [data, setData] = useState<WebinarDto[]>([]);
  // api
  const { data: webinars } = useQuery({
    queryKey: ["webinars", page, 8, webinarType, webinarDateType],
    queryFn: () => apiWebinar.getAll({ page, limit: 8, webinarType, webinarDateType }),
    placeholderData: (prev) => prev,
  });

  useEffect(() => {
    setData([]);
  }, []);

  useEffect(() => {
    if (webinars) {
      setData((prev) => [...prev, ...webinars.items]);
    }
  }, [webinars, webinars?.items]);

  useEffect(() => {
    setData(webinars?.items ?? []);
    setPage(1);
  }, [webinarType, webinarDateType, webinars?.items]);

  const handleVideoType = (type: "ALL" | "VOD" | "LIVE") => {
    setWebinarType(type);
  };
  const handleEventTiming = (type: "UPCOMING" | "PAST") => {
    setWebinarDateType(type);
  };
  const handleCreateWebinar = () => {
    openModal("createWebinar");
  };

  useEffect(() => {
    const fetchUser = async () => {
      setUser(null);
      // try {
      //   const userData = await apiUsers.getMe();
      //   setUser(userData);
      //   console.log("로그인한 사용자:", userData);
      // } catch (e) {
      //   console.error("유저 정보 불러오기 실패", e);
      // }
    };
    fetchUser(); // 유저 정보 불러오기
  }, []);

  const hasNextPage = webinars?.meta.totalPages ? webinars.meta.totalPages > page : false;

  return (
    <PageLayout>
      {/* <div style={{ padding: 16, fontFamily: "system-ui" }}>
        <h2>Panopto Redirect 테스트</h2>
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <button onClick={setCookies}>1) 테스트 쿠키 설정</button>
          <button onClick={callAxios}>2) axios로 호출(withCredentials)</button>
          <button onClick={openNewTab}>3) 새 탭으로 열기(window.open)</button>
        </div>
        <pre style={{ background: "#111", color: "#0f0", padding: 12, borderRadius: 8, maxHeight: 280, overflow: "auto" }}>{log.join("\n")}</pre>
      </div> */}
      {/* webinar 생성 모달 */}
      <WebinarCreateModal />
      {/* webinar 카드 클릭 모달 */}
      <VODWebinar user={user} />
      {/* webinar 카드 수정 모달 */}
      <div className="title2-medium">
        <span>Webinar</span>
      </div>
      <div className="mt-[28px]" />
      {/* video tag */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex gap-[10px]">
            <div
              onClick={() => handleVideoType("ALL")}
              className={cn(
                "inline-flex h-[40px] px-[16px] py-[5px] items-center gap-[8px] flex-shrink-0 rounded-[8px] font-pretendard text-[16px] font-medium tracking-[0.091px] cursor-pointer",
                webinarType === "ALL"
                  ? "border border-[#0626A9] text-[#0626A9] leading-[162.5%]"
                  : "border border-[rgba(6,38,169,0.10)] text-[#989BA2] leading-[150%]",
              )}>
              <span>ALL</span>
              {
                <Image
                  src={`/check_${webinarType === "ALL" ? "active" : "inactive"}.svg`}
                  alt="check_active"
                  width={16}
                  height={16}
                  className="w-[16px] h-[16px] "
                  draggable={false}
                />
              }
            </div>
            <div
              onClick={() => handleVideoType("LIVE")}
              className={cn(
                "inline-flex h-[40px] px-[16px] py-[5px] items-center gap-[8px] flex-shrink-0 rounded-[8px] font-pretendard text-[16px] font-medium tracking-[0.091px] cursor-pointer",
                webinarType === "LIVE"
                  ? "border border-[#0626A9] text-[#0626A9] leading-[162.5%]"
                  : "border border-[rgba(6,38,169,0.10)] text-[#989BA2] leading-[150%]",
              )}>
              <span>Live</span>
              {
                <Image
                  src={`/check_${webinarType === "LIVE" ? "active" : "inactive"}.svg`}
                  alt="check_active"
                  width={16}
                  height={16}
                  className="w-[16px] h-[16px] "
                  draggable={false}
                />
              }
            </div>
            <div
              onClick={() => handleVideoType("VOD")}
              className={cn(
                "inline-flex h-[40px] px-[16px] py-[5px] items-center gap-[8px] flex-shrink-0 rounded-[8px] font-pretendard text-[16px] font-medium tracking-[0.091px] cursor-pointer",
                webinarType === "VOD"
                  ? "border border-[#0626A9] text-[#0626A9] leading-[162.5%]"
                  : "border border-[rgba(6,38,169,0.10)] text-[#989BA2] leading-[150%]",
              )}>
              <span>VOD </span>
              <Image
                src={`/check_${webinarType === "VOD" ? "active" : "inactive"}.svg`}
                alt="check_active"
                width={16}
                height={16}
                className="w-[16px] h-[16px] "
                draggable={false}
              />
            </div>
          </div>
          <div className="ml-[48px]" />
          <div className="flex gap-[10px]">
            <div
              onClick={() => handleEventTiming("UPCOMING")}
              className={cn(
                "inline-flex h-[40px] px-[16px] py-[5px] items-center gap-[8px] flex-shrink-0 rounded-[8px] font-pretendard text-[16px] font-medium tracking-[0.091px] cursor-pointer",
                webinarDateType === "UPCOMING"
                  ? "border border-[#0626A9] text-[#0626A9] leading-[162.5%]"
                  : "border border-[rgba(6,38,169,0.10)] text-[#989BA2] leading-[150%]",
              )}>
              <span>Upcoming</span>
              <Image
                src={`/check_${webinarDateType === "UPCOMING" ? "active" : "inactive"}.svg`}
                alt="check_active"
                width={16}
                height={16}
                className="w-[16px] h-[16px] "
                draggable={false}
              />
            </div>
            <div
              onClick={() => handleEventTiming("PAST")}
              className={cn(
                "inline-flex h-[40px] px-[16px] py-[5px] items-center gap-[8px] flex-shrink-0 rounded-[8px] font-pretendard text-[16px] font-medium tracking-[0.091px] cursor-pointer",
                webinarDateType === "PAST"
                  ? "border border-[#0626A9] text-[#0626A9] leading-[162.5%]"
                  : "border border-[rgba(6,38,169,0.10)] text-[#989BA2] leading-[150%]",
              )}>
              <span>Past</span>
              <Image
                src={`/check_${webinarDateType === "PAST" ? "active" : "inactive"}.svg`}
                alt="check_active"
                width={16}
                height={16}
                className="w-[16px] h-[16px] "
                draggable={false}
              />
            </div>
          </div>
        </div>
        <div>
          <Button onClick={handleCreateWebinar} variant="solid_secondary">
            Create
          </Button>
        </div>
      </div>
      {/* webinar 카드 그리드 */}
      <div className="flex gap-[16px] mt-[16px] w-full">
        {data.length === 0 ? (
          <div className="w-full h-[100px] flex items-center justify-center">
            <span className="text-[#989BA2] text-[16px] font-medium leading-[162.5%] tracking-[0.091px]">등록된 웨비나가 없습니다.</span>
          </div>
        ) : (
          <div className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[20px] w-full">
              {data.length > 0 && data.map((item) => <WebinarCard key={item.id} webinarData={item} />)}
            </div>
            {hasNextPage && (
              <div
                className="flex items-center mt-[36px] justify-center gap-[8px] cursor-pointer text-black font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px]"
                onClick={() => {
                  setPage((prev) => prev + 1);
                }}>
                <span>Load more</span>
                <Image src="/arrow_down.svg" alt="arrow_down" width={12} height={6} className="w-[12px] h-[6px]" draggable={false} />
              </div>
            )}
          </div>
        )}
      </div>
    </PageLayout>
  );
};
export default Webinar;
