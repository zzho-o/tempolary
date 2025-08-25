"use client";

import { apiWebinar } from "@/api/webinar/api";
import { WebinarDto } from "@/api/webinar/dto";
import WebinarCard from "@/app/webinar/WebinarCard";
import { useQuery } from "@tanstack/react-query"; 
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const Webinars = () => {
  const router = useRouter();
  const [ dynamicData, setDynamicData ] = useState<WebinarDto[]>([]);
  const [page, setPage] = useState(1);

  const { data: webinars } = useQuery({
    queryKey: ["webinars-dashboard", page, 4, "ALL", "UPCOMING"],
    queryFn: () => apiWebinar.getAll({ page, limit: 4, webinarType: "ALL", webinarDateType: "UPCOMING" }),
    placeholderData: (prev) => prev,
  });

  useEffect(() => {
    setDynamicData([]);
  }, []);

  useEffect(() => {
    if (webinars) {
      setDynamicData(prev => [...prev, ...webinars.items]);
    }
  }, [webinars]);
  
  const hasMoreCards = webinars?.meta.totalPages && webinars.meta.totalPages > page;
  
  const handleLoadMore = () => {
    setPage(prev => prev + 1);
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center heading1-bold cursor-pointer" onClick={() => router.push("/webinar")}>
          <Image
            src="/webinar_home.svg"
            alt="webinar_home"
            width={22}
            height={22}
            className="w-[22px] h-[22px]"
            draggable={false}
          />
          <div className="ml-[8px]" />
          <span>Webinars</span>
        </div>
        <div className="flex items-center gap-[6px] text-hy-blue label1-reading-medium underline cursor-pointer" onClick={() => router.push("/webinar")}>
          <span>GO TO</span>
        </div>
      </div>
      <div className="mt-[20px]" />
      <div className="grid grid-cols-2 desktop:grid-cols-4 gap-[16px]">
        {dynamicData.map((item, idx) => (
          <WebinarCard key={idx} webinarData={item} />
        ))}
      </div>
      {hasMoreCards && (
        <div className="flex justify-center mt-5">
          <div 
            onClick={handleLoadMore}
            className="px-[16px] cursor-pointer label1-reading-medium flex items-center gap-[8px]"
          >
            Load more
            <Image src="/arrow_down.svg" alt="arrow_down" width={12} height={6} draggable={false} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Webinars;
