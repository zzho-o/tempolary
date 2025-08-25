"use client";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { noticeAPI } from "@/api/notice";
import NoticeContent from "./NoticeContent";
import { NoticeIcon } from "@/common/icons";

const NoticeCard   = () => {
  const router = useRouter();
  const { data: notices } = useQuery({
    queryKey: ["notices", 1, 10],
    queryFn: () => noticeAPI.getNotice(10, 1),
  });
  console.log(notices);
  return (
    <div className="relative desktop:h-[360px] lg:h-[306px] flex flex-col py-[28px] flex-shrink-0 rounded-[8px] border border-[#EEEFF0] bg-white shadow-[4px_6px_18px_rgba(0,0,0,0.06)] overflow-hidden">
      <div className="pointer-events-none absolute bottom-[24px] left-0 w-full h-[50px] bg-gradient-to-t from-white to-transparent z-10" />
      <div className="flex justify-between items-center flex-shrink-0  px-[24px]">
        <div className="flex items-center gap-[8px] cursor-pointer" onClick={() => {
          router.push('/notice');
        }}>
          <NoticeIcon width={22} height={22} fill="#171719" />
          <div className="heading1-bold">
            <span>공지사항</span>
          </div>
        </div>
        <div
          className="flex items-center gap-[6px] text-[#0626A9] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] underline cursor-pointer"
          onClick={() => {
            router.push('/notice');
          }}
        >
          <span>GO TO</span>
        </div>
      </div>
      <div className="relative mt-[24px] flex-1 overflow-y-auto min-h-0">
        {notices?.items.length === 0 ? (
          <div className="flex justify-center items-center h-full">
            <span className="text-[#0F0F10] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px]">
              공지사항이 없습니다.
            </span>
          </div>
        ) : (
          notices?.items.map((item) => (
            <NoticeContent key={item.id} {...item} />
          )))}
        <div className="mt-[50px]" />
      </div>
    </div>
  );
};

export default NoticeCard;