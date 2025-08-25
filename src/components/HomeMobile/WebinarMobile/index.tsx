"use client";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { apiWebinar } from "@/api/webinar/api";
import { useQuery } from "@tanstack/react-query";
import WebinarCard from "@/app/webinar/WebinarCard";
import { useRouter } from "next/navigation";

const WebinarMobile = () => {
  const router = useRouter();
  const [emblaRef] = useEmblaCarousel({ loop: false });

  const { data: webinars } = useQuery({
    queryKey: ["webinars", 1, 8, "ALL", "UPCOMING"],
    queryFn: () => apiWebinar.getAll({ page: 1, limit: 8, webinarType: "ALL", webinarDateType: "UPCOMING" }),
  });

  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center cursor-pointer" onClick={() => router.push("/webinar")}>
          <Image
            src="/webinar_home.svg"
            alt="webinar_home"
            width={22}
            height={22}
            className="w-[22px] h-[22px]"
            draggable={false}
          />
          <div className="ml-[8px] heading1-bold">
            <span>Webinars</span>
          </div>
        </div>
        <div className="flex items-center gap-[6px] text-[#0626A9] font-pretendard text-[14px] font-medium leading-[157.1%] tracking-[0.203px] underline cursor-pointer">
          <Image src="/arrow_right_blue.svg" alt="arrow_right" width={24} height={24} draggable={false} onClick={() => router.push("/webinar")} className="cursor-pointer" />
        </div>
      </div>
      {
        webinars?.items.length === 0 ? (
          <div className="flex items-center justify-center h-[100px]">
            <span className="text-[#989BA2] text-[16px] font-medium leading-[162.5%] tracking-[0.091px]">
              등록된 웨비나가 없습니다.
            </span>
          </div>
        ) : (
          <div className="flex gap-[16px]">
            <div className="overflow-hidden mt-[20px]" ref={emblaRef}>
              <div className="flex gap-[16px]">
                {webinars?.items.map((item, idx) => (
                  <WebinarCard key={idx} webinarData={item} />
                ))}
              </div>
            </div>
          </div>
        )
      }
      <div className="mt-[20px]" />
    </div>
  );
};

export default WebinarMobile;
