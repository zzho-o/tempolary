"use client";
import Image from "next/image";
import NoticeContentMobile from "../NoticeContentMobile";
import useEmblaCarousel from "embla-carousel-react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { noticeAPI } from "@/api/notice";

const NoticeMobile = () => {
  const { data: notices } = useQuery({
    queryKey: ["notices-mobile", 1, 9],
    queryFn: () => noticeAPI.getNotice(9, 1),
  });
  
  const [emblaRef, embla] = useEmblaCarousel({ loop: false });
  const router = useRouter();

  return (
    <div className="flex flex-col gap-[20px]">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-[8px] cursor-pointer" onClick={() => router.push("/notice")}>
          <Image
            src="/notice_icon.svg"
            alt="notice_icon"
            width={22}
            height={22}
            className="w-[22px] h-[22px]"
            draggable={false}
          />
          <div className="heading1-bold mr-[8px]">
            <span>공지사항</span>
          </div>
        <div className="flex gap-[8px]">
          <div
            onClick={() => embla && embla.scrollPrev()}
            className="flex cursor-pointer w-[32px] h-[32px] justify-center items-center border border-line-non-opaque-primary"
          >
            <Image
              src="/arrow_left.svg"
              alt="arrow_left"
              width={10}
              height={20}
              className="w-[10px] h-[20px]"
              draggable={false}
            />
          </div>
          <div
            onClick={() => embla && embla.scrollNext()}
            className="flex cursor-pointer w-[32px] h-[32px] justify-center items-center border border-line-non-opaque-primary"
          >
            <Image
              src="/arrow_right.svg"
              alt="arrow_right"
              width={10}
              height={20}
              className="w-[10px] h-[20px]"
              draggable={false}
            />
          </div>
          </div>
        </div>
        <div className="flex gap-[8px]">
        <Image src="/arrow_right_blue.svg" alt="arrow_right" width={24} height={24} draggable={false} onClick={() => router.push("/notice")} className="cursor-pointer" />
        </div>

      </div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-[8px] pr-[24px]">
          {notices?.items && notices.items.length > 0 ? (
            Array.from({ length: Math.ceil(notices.items.length / 3) }, (_, idx) => idx)
              .map((item, idx) => (
                <div
                  key={idx}
                  className="min-w-full flex flex-col gap-[8px]"
                >
                    {notices.items.slice(idx * 3, idx * 3 + 3).map((notice, i) => (
                     <NoticeContentMobile
                       id={notice.id}
                       key={i}
                       title={notice.title}
                       tag={notice.categoryName}
                       author={notice.createdBy}
                       roleName={notice.roleName}
                       date={notice.createdAt}
                       view={notice.viewCount}
                     />
                   ))}
                </div>
              ))
          ) : (
            <div className="min-w-full flex justify-center items-center py-[20px]">
              <span className="text-[#0F0F10] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px]">
                공지사항이 없습니다.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoticeMobile;
